import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class AppVersionResponse extends SuccessResponse {
  readonly forceUpdate?: boolean;

  get plainRequest() {
    return instanceToPlain<AppVersionResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): AppVersionResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<AppVersionResponse, Record<string, any>>(AppVersionResponse, tempObject)
      : new AppVersionResponse();
  }
}
