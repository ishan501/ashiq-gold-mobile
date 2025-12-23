import { instanceToPlain, plainToClass } from 'class-transformer';
import { cleanUndefOrNull } from '../utils';
import { SuccessResponse } from './SuccessResponse';

export class Product {
  readonly id?: number;
  readonly name?: string;
  readonly code?: string;
  readonly purity?: string;
  readonly net_weight?: string;
  readonly shape?: string;
  readonly brand?: string;
  readonly image?: string;
}

export class ProductsResponse extends SuccessResponse {
  readonly data?: Product[];

  get plainRequest() {
    return instanceToPlain<ProductsResponse>(this, { exposeUnsetFields: false });
  }

  static withInitPlainObject(object?: Record<string, any>): ProductsResponse {
    const tempObject = object ? cleanUndefOrNull(object) : object;
    return tempObject
      ? plainToClass<ProductsResponse, Record<string, any>>(ProductsResponse, tempObject)
      : new ProductsResponse();
  }
}
