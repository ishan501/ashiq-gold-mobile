import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class BankDetailsResponse extends SuccessResponse {
  readonly data?: string;

  get plainRequest() {
    return instanceToPlain<BankDetailsResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): BankDetailsResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<BankDetailsResponse, Record<string, any>>(BankDetailsResponse, tempObject)
      : new BankDetailsResponse();
  }
}
