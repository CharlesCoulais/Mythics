import { YggRequester } from './Requester';
import { urlStringify } from './utils';
import { HermesInterceptorStack } from './InterceptorStack';
import { ApiDescriptor, ApiTypeDescriptor, EndpointDescriptor, HttpMethod, YggApi } from './types';

class Ygg {
  private interceptorStack: HermesInterceptorStack = new HermesInterceptorStack();

  constructor(private baseUrl: string) {}

  GET<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'GET'> {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<undefined, ResponseBody, 'GET'>('GET', url, this.interceptorStack);
  }
  DELETE<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'DELETE'>  {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<undefined, ResponseBody, 'DELETE'>('DELETE', url, this.interceptorStack);
  }
  HEAD<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'HEAD'>  {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<undefined, ResponseBody, 'HEAD'>('HEAD', url, this.interceptorStack);
  }
  OPTIONS<ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<undefined, ResponseBody, 'OPTIONS'>  {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<undefined, ResponseBody, 'OPTIONS'>('OPTIONS', url, this.interceptorStack);
  }
  POST<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'POST'> {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<RequestBody, ResponseBody, 'POST'>('POST', url, this.interceptorStack);
  }
  PUT<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'PUT'> {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<RequestBody, ResponseBody, 'PUT'>('PUT', url, this.interceptorStack);
  }
  PATCH<RequestBody = any, ResponseBody = any>(strings: TemplateStringsArray | string, ...values: any[]): YggRequester<RequestBody, ResponseBody, 'PATCH'> {
    const url = urlStringify(strings, values, this.baseUrl);
    return new YggRequester<RequestBody, ResponseBody, 'PATCH'>('PATCH', url, this.interceptorStack);
  }

  createAPI<T extends ApiTypeDescriptor = any, U>(apiDescriptor: U): YggApi<T,U> {
    return Object.entries(apiDescriptor)
      .reduce((api: YggApi<T, U>, [endpointName, { method, path}]: [string, EndpointDescriptor]) => {
        return {
          ...api,
          [endpointName]: this[method](path),
        };
      }, {});
  }

  createAPICaller<T, AD extends ApiDescriptor>(apiDescriptor: U) {
    return (endpointName: keyof AD) => {
      const { path, method }: { path: string, method: infer Method  } = apiDescriptor[endpointName];
      const call= new YggRequester<any, any, Method>(method, path, this.interceptorStack);
      return { call };
    };
  }
}

export default Ygg;

interface TestApiTypes {
  getTest: {
    method: 'GET',
    request: { id: string },
    response: { user: string },
  },
  postTest: {
    request: { id: string },
    response: { user: string },
  },
};

let api2 = new Ygg('http://example.com/api').createAPICaller({
  getTest: {},
});
api2(`getTest`).call.send();

const api: YggApi<any> = new Ygg('http://example.com/api').createAPI({
  getTest: {
    method: 'GET',
    path: 'example1',
  },
  postTest: {
    method: 'POST',
    path: 'example2',
  },
});


api.