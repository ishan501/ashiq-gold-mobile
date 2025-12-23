import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class News {
  readonly id?: number;
  readonly time?: number;
  readonly subject?: string;
}

export class NewsResponse extends SuccessResponse {
  readonly data?: News[];

  get plainRequest() {
    return instanceToPlain<NewsResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): NewsResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<NewsResponse, Record<string, any>>(NewsResponse, tempObject)
      : new NewsResponse();
  }
}
