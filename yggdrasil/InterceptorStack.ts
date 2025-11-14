import { PendingPromise } from "../styx/PendingPromise";
import { HermesInterceptor } from "./Interceptor";
import { HermesResponse } from "./Requester";


export interface HermesStackConnectable<
        T extends Promise<Request> = Promise<Request>,
        U extends Promise<HermesResponse> = Promise<any>
    > {
    requestOut: T;
    responseOut: U;
}

export class HermesInterceptorStack {
    private source: HermesStackConnectable<PendingPromise<Request>, PendingPromise<HermesResponse>> = {
        requestOut: new PendingPromise<Request>(true),
        responseOut: new PendingPromise<HermesResponse<any>>(true),
    }

    private lastInterceptor: HermesStackConnectable = this.source;

    constructor() {console.log('-> New InterceptorStack')}

    queue(interceptor: HermesInterceptor): void {
        interceptor.connect(this.lastInterceptor);
        this.lastInterceptor = interceptor;
    }

    resolveRequest(request: Request): Promise<Request> {
        this.source.requestOut.resolve(request);
        return this.lastInterceptor.requestOut;
    }

    resolveResponse(response: HermesResponse<any>): Promise<HermesResponse<any>> {
        this.source.responseOut.resolve(response);
        return this.lastInterceptor.responseOut;
    }
}