import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class RateAlertResponse extends SuccessResponse {
  readonly data?: string;

  get plainRequest() {
    return instanceToPlain<RateAlertResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): RateAlertResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<RateAlertResponse, Record<string, any>>(RateAlertResponse, tempObject)
      : new RateAlertResponse();
  }
}
