import { HermesInterceptorStack } from "./InterceptorStack";
import { YggRequester } from "./Requester";
import { urlStringify } from "./utils";
import Ygg from './Ygg';

namespace Yggdrasil {
    const interceptorStack: HermesInterceptorStack = new HermesInterceptorStack();
    
    export function GET<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'GET'> {
        const url = urlStringify(strings, values);
        return new YggRequester<undefined, ResponseBody, 'GET'>('GET', url, interceptorStack);
    }
    export function DELETE<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'DELETE'>  {
        const url = urlStringify(strings, values);
        return new YggRequester<undefined, ResponseBody, 'DELETE'>('DELETE', url, interceptorStack);
    }
    export function HEAD<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'HEAD'>  {
        const url = urlStringify(strings, values);
        return new YggRequester<undefined, ResponseBody, 'HEAD'>('HEAD', url, interceptorStack);
    }
    export function OPTIONS<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'OPTIONS'>  {
        const url = urlStringify(strings, values);
        return new YggRequester<undefined, ResponseBody, 'OPTIONS'>('OPTIONS', url, interceptorStack);
    }
    export function POST<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'POST'> {
        const url = urlStringify(strings, values);
        return new YggRequester<RequestBody, ResponseBody, 'POST'>('POST', url, interceptorStack);
    }
    export function PUT<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'PUT'> {
        const url = urlStringify(strings, values);
        return new YggRequester<RequestBody, ResponseBody, 'PUT'>('PUT', url, interceptorStack);
    }
    export function PATCH<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'PATCH'> {
        const url = urlStringify(strings, values);
        return new YggRequester<RequestBody, ResponseBody, 'PATCH'>('PATCH', url, interceptorStack);
    }

    export function createInstance(baseURL: string) {
        return new Ygg(baseURL);
    }
}

export default Yggdrasil;


Yggdrasil.GET`http://example.com?${42}`.send();
