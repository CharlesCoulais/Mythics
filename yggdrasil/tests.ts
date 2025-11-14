import Hermes from './Yggdrasil';
import { HermesMessageHandler } from './MessageHandler';
import { HermesResponse } from './Requester';

const endpoint = Hermes.createEndpoint('http://www.exemple.test/do-it');


endpoint.intercept((request: Request, handler: HermesMessageHandler) => {
    console.log('interceptor 1', request);
    return handler.next(13)
        .then(response => {
            console.log('response 1', response);
            return 1 as any as HermesResponse<any>;
        });
});

endpoint.intercept((request: Request, handler: HermesMessageHandler) => {
    console.log('interceptor 2', request);
    return handler.next(42)
        .then(response => {
            console.log('response 2', response);
            return 2 as any as HermesResponse<any>;
        });
});

endpoint.intercept((request: Request, handler: HermesMessageHandler) => {
    console.log('interceptor 3', request);
    return handler.next(666)
        .then(response => {
            console.log('response 3', response);
            return 3 as any as HermesResponse<any>;
        });
});

(async function () {
    const finaleReponse = await endpoint.post(0);
    console.log(finaleReponse);
    /*const finaleReponse2 = await endpoint.post(10);
    console.log(finaleReponse2);
    /*const finaleReponse3 = await endpoint.post(100);
    console.log(finaleReponse3);*/
})();