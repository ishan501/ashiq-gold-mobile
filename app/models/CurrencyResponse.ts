import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class CurrencyItem {
  readonly name?: string;
  readonly symbol?: string;
  readonly is_default?: boolean;
}

export class CurrencyResponse extends SuccessResponse {
  readonly data?: CurrencyItem[];

  get plainRequest() {
    return instanceToPlain<CurrencyResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): CurrencyResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<CurrencyResponse, Record<string, any>>(CurrencyResponse, tempObject)
      : new CurrencyResponse();
  }
}
