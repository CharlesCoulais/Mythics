import { HermesInterceptorStack } from "./InterceptorStack";
import { HermesInitOptions, HttpMethod, HttpMethodWithoutBody } from './types';

export interface HermesResponse<T = any> extends Omit<Response, 'body'> {
  body: T;
};

export class YggRequester<RequestBodyType, ResponseBodyType, M extends HttpMethod> {
  constructor(
    readonly method: M,
    readonly url: string,
    private interceptorStack: HermesInterceptorStack,
  ) {}

  private isInitOptions(options?: RequestBodyType | HermesInitOptions): options is HermesInitOptions {
    return ['GET', 'DELETE'].includes(this.method);
  }

  private buildRequestInit();
  private buildRequestInit(options: HermesInitOptions);
  private buildRequestInit(body: RequestBodyType);
  private buildRequestInit(body: RequestBodyType, options: HermesInitOptions);
  private buildRequestInit(
    body?: RequestBodyType | HermesInitOptions,
    options: HermesInitOptions = {},
  ): Request {
    const init: RequestInit = this.isInitOptions(body)
      ? {
        method: this.method,
        ...body,
      }
      : {
        method: this.method,
        body: JSON.stringify(body),
        ...options,
      };

    return new Request(this.url, init);
  }

  private async fetchResponse<T>(request: Request): Promise<HermesResponse<T>> {
    // return {} as any as HermesResponse<T>;
    const response: Response = await fetch(request);

    return {
      ...response,
      body: await response.json(),
    };
  }

  send: M extends HttpMethodWithoutBody
    ? <T = ResponseBodyType>(options?: HermesInitOptions) => Promise<HermesResponse<T>>
    : <T = ResponseBodyType>(body?: RequestBodyType, options?: HermesInitOptions) => Promise<HermesResponse<T>>
    = async function <T = ResponseBodyType>
  (
    this: YggRequester<RequestBodyType, ResponseBodyType, M>,
    body?: RequestBodyType | HermesInitOptions,
    options?: HermesInitOptions
  ): Promise<HermesResponse<T>> {
    const rawRequest: Request = this.buildRequestInit(body, options);
    const finaleRequest: Request = await this.interceptorStack.resolveRequest(rawRequest);
    const rawResponse: HermesResponse<T> = await this.fetchResponse(finaleRequest);
    const finaleResponse: HermesResponse<T> = await this.interceptorStack.resolveResponse(rawResponse);

    return finaleResponse;
  }
}
