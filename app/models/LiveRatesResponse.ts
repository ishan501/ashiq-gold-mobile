import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class Item {
  readonly header?: string;
  readonly noun?: string;
  readonly measurement?: string;
  readonly currency?: string;
  readonly sell_rate?: number;
  readonly buy_rate?: number;
  readonly high?: number;
  readonly low?: number;
  readonly name_app?: string;
}

export type LiveRatesItem = {
  [key: string]: Item;
};

export class LiveRatesResponse extends SuccessResponse {
  readonly data?: LiveRatesItem;

  get plainRequest() {
    return instanceToPlain<LiveRatesResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): LiveRatesResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<LiveRatesResponse, Record<string, any>>(LiveRatesResponse, tempObject)
      : new LiveRatesResponse();
  }
}
