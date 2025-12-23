import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class AboutUsResponse extends SuccessResponse {
  readonly data?: string;

  get plainRequest() {
    return instanceToPlain<AboutUsResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): AboutUsResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<AboutUsResponse, Record<string, any>>(AboutUsResponse, tempObject)
      : new AboutUsResponse();
  }
}
