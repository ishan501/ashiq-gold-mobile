import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class Notification {
  readonly id?: number;
  readonly company_id?: number;
  readonly title?: string;
  readonly description?: string;
  readonly created_at?: string;
}

export class NotificationsResponse extends SuccessResponse {
  readonly data?: Notification[];

  get plainRequest() {
    return instanceToPlain<NotificationsResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): NotificationsResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<NotificationsResponse, Record<string, any>>(NotificationsResponse, tempObject)
      : new NotificationsResponse();
  }
}
