import { createAsyncThunk, type AsyncThunk } from '@reduxjs/toolkit';
import {
  CancelToken,
  CANCEL_ERROR,
  CLIENT_ERROR,
  CONNECTION_ERROR,
  create,
  NETWORK_ERROR,
  SERVER_ERROR,
  TIMEOUT_ERROR,
  type ApiErrorResponse,
  type ApiResponse,
  type ApisauceInstance,
  type ApiOkResponse
} from 'apisauce';
import axios, { type AxiosRequestConfig, type CancelTokenSource, type Method } from 'axios';
import { plainToClass, type ClassConstructor } from 'class-transformer';
import { isEmpty } from 'lodash';
import { Strings, AppConst } from '@constants';
import { ErrorResponse } from '@models';
import { formatString } from '@utils/CommonUtils';
import type {
  AsyncThunkFulfilledActionCreator,
  AsyncThunkRejectedActionCreator
} from '@reduxjs/toolkit/dist/createAsyncThunk';

type ResponseBound = {
  message?: string;
  data?: any;
  statusCode?: number;
};

type ApiConfig = {
  api: ApisauceInstance;
  method: Method;
  url: string;
  data?: any;
  params?: Record<string, any>;
  setting?: AxiosRequestConfig<any>;
  paths?: Record<string, any>;
};

export type ThunkArg =
  | Partial<{
      data: any;
      params: Record<string, any>;
      setting: AxiosRequestConfig<any>;
      paths: Record<string, any>;
    }>
  | undefined;

export type ThunkApiConfig = { rejectValue: ErrorResponse };

export type APIDispatch<Returned> = Promise<
  | ReturnType<AsyncThunkFulfilledActionCreator<Returned, ThunkArg>>
  | ReturnType<AsyncThunkRejectedActionCreator<ThunkArg, ThunkApiConfig>>
> & {
  abort: (reason?: string) => void;
  requestId: string;
  arg: ThunkArg;
  unwrap: () => Promise<Returned>;
};

function apiConfig(baseURL: string): ApisauceInstance {
  return create({
    baseURL,
    timeout: 120000,
    headers: { 'Cache-Control': 'no-cache', 'Content-Type': 'application/json' }
  });
}

export const authorizedAPI: ApisauceInstance = apiConfig(AppConst.apiUrl);
export const unauthorizedAPI: ApisauceInstance = apiConfig(AppConst.apiUrl);

export function setHeaders(headers: Record<string, any>): void {
  authorizedAPI.setHeaders(headers);
}

authorizedAPI.addAsyncRequestTransform(async (request) => {
  if (__DEV__) {
    console.log({ request });
  }
  // TODO : add token in header
  // const token = store.getState()?.auth?.token;
  // if (!isEmpty(token)) {
  //   request.headers.Authorization = `Bearer ${token}`;
  // }
});

function APIMonitor(response: ApiResponse<any>) {
  if (__DEV__) {
    console.log({ response });
  }
}
authorizedAPI.addMonitor(APIMonitor);
unauthorizedAPI.addMonitor(APIMonitor);

async function asyncResponseTransform(response: ApiResponse<any>) {
  if (__DEV__) {
    console.log({ response });
  }
  // TODO: Optional : Add global condition for token expired or internet issue like below
  // if (response.status === 401) {
  //   AsyncStorage.clear();
  //   reset({ index: 0, routes: [{ name: 'WelcomeScreen' }] });
  // } else if (['TIMEOUT_ERROR', 'CONNECTION_ERROR', 'CANCEL_ERROR'].includes(response.problem ?? '')) {
  //   showToast('Please check your internet connectivity.', 'error');
  // }
}
authorizedAPI.addAsyncResponseTransform(asyncResponseTransform);
unauthorizedAPI.addAsyncResponseTransform(asyncResponseTransform);

function apiWithCancelToken<Response>(
  { api, method, url, params, data, setting, paths }: ApiConfig,
  source: CancelTokenSource
): Promise<ApiResponse<Response>> {
  const httpMethod: string = method.toLowerCase();

  const hasData: boolean = ['post', 'put', 'patch'].indexOf(httpMethod) >= 0;
  const settings = setting || {};

  // @ts-ignore
  settings.cancelToken = source.token;

  let finalUrl = url;
  if (!isEmpty(paths)) {
    finalUrl = formatString(finalUrl, paths);
  }
  const request: Promise<ApiResponse<Response>> = hasData
    ? // @ts-ignore
      api[httpMethod](finalUrl, data, settings)
    : // @ts-ignore
      api[httpMethod](finalUrl, params, settings);

  return request;
}

function handleClientError<Response extends ResponseBound>(
  response: ApiErrorResponse<Response> | ApiOkResponse<Response>,
  defaultMessage: string
): ErrorResponse {
  const messages = response.data?.message ?? defaultMessage;
  return new ErrorResponse(messages);
}

function handleError<Response extends ResponseBound>(
  response: ApiErrorResponse<Response>
): ErrorResponse {
  switch (response.problem) {
    case CLIENT_ERROR:
      return handleClientError(response, Strings.APIError.clientError);
    case SERVER_ERROR:
      return handleClientError(response, Strings.APIError.serverError);
    case TIMEOUT_ERROR:
      return handleClientError(response, Strings.APIError.timeoutError);
    case CONNECTION_ERROR:
      return handleClientError(response, Strings.APIError.connectionError);
    case NETWORK_ERROR:
      return handleClientError(response, Strings.APIError.networkError);
    case CANCEL_ERROR:
      return handleClientError(response, Strings.APIError.cancelError);
    default:
      return handleClientError(response, Strings.APIError.somethingWentWrong);
  }
}

function handleCatchError(error: unknown): ErrorResponse {
  if (axios.isAxiosError(error)) {
    return new ErrorResponse(error.message);
  } else {
    return new ErrorResponse(Strings.APIError.unexpectedError);
  }
}

export function createAsyncThunkWithCancelToken<Response extends ResponseBound>(
  typePrefix: string,
  method: Method,
  url: string,
  responseModel: ClassConstructor<Response>,
  api: ApisauceInstance = authorizedAPI
): AsyncThunk<Response, ThunkArg, ThunkApiConfig> {
  return createAsyncThunk<Response, ThunkArg, ThunkApiConfig>(
    typePrefix,
    async (payload, thunkApi) => {
      const { data, params, setting, paths } = payload ?? {};
      const source = CancelToken.source();

      // @ts-ignore
      thunkApi.signal.addEventListener('abort', () => {
        source.cancel();
      });
      try {
        const response = await apiWithCancelToken<Response>(
          { api, method, url, data, params, setting, paths },
          source
        );
        if (response.ok) {
          if (response.data?.statusCode === 200) {
            const plainClass = plainToClass<Response, any>(responseModel, response.data);
            return plainClass;
          } else {
            return thunkApi.rejectWithValue(handleClientError<Response>(response, ''));
          }
        } else {
          return thunkApi.rejectWithValue(handleError<Response>(response));
        }
      } catch (error: unknown) {
        return thunkApi.rejectWithValue(handleCatchError(error));
      }
    }
  );
}
