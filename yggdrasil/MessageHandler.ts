import { PendingPromise } from "../styx/PendingPromise";
import { HermesResponse } from "./Requester";

export class HermesMessageHandler<T = any> {
    constructor(
        private requestPromise: PendingPromise<Request>,
        private responsePromise: Promise<HermesResponse<T>>,
    ) {}

    next(request: Request | any): Promise<any> {
        this.requestPromise.resolve(request);
        return this.responsePromise;
    }
}