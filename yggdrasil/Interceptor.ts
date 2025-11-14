import { PendingPromise } from "../styx";
import { HermesStackConnectable } from "./InterceptorStack";
import { HermesMessageHandler } from "./MessageHandler";
import { HermesResponse } from "./Requester";


export type HermesInterceptorFn = (request: Request, handler: HermesMessageHandler) => Promise<any>;

export class HermesInterceptor implements HermesStackConnectable {
  private _requestOut: PendingPromise<Request>  = new PendingPromise<Request>(true);
  private _responseOut: PendingPromise<HermesResponse<any>>  = new PendingPromise<HermesResponse<any>>(true);

  get requestOut(): Promise<Request> {
    return this._requestOut;
  };

  get responseOut(): Promise<HermesResponse<any>> {
    return this._responseOut;
  };

  constructor(
    private interceptorFn: HermesInterceptorFn,
  ) {}

  connect(interceptor: HermesStackConnectable): this {
    const { requestOut: requestIn, responseOut: responseIn } = interceptor;
    const msgHandler: HermesMessageHandler = new HermesMessageHandler(this._requestOut, responseIn);

    requestIn
      .then((request: Request) => this.interceptorFn(request, msgHandler))
      .then((response: HermesResponse<any>) => this._responseOut.resolve(response));

    return this;
  }
}