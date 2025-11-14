import { YggRequester } from './Requester';

export type HermesInitOptions = Omit<RequestInit, 'method' | 'body'>;
export type HttpMethodWithoutBody = 'GET' | 'DELETE' | 'HEAD' | 'OPTIONS';
export type HttpMethodWithBody = 'POST' | 'PUT' | 'PATCH';
export type HttpMethod = HttpMethodWithBody | HttpMethodWithoutBody;



type ApiEndPointWithBody = {
  method: HttpMethodWithBody;
  request: any;
  response: any;
};

interface ApiEndPointWithoutBody {
  method: HttpMethodWithoutBody;
  response: any;
};

type ApiEndpoint = ApiEndPointWithBody | ApiEndPointWithoutBody;


export interface ApiTypeDescriptor {
  [endpointName: string]: ApiEndpoint;
}

interface EndpointDescriptor {
  method: HttpMethod;
  path: string;
}

export type ApiDescriptor = {
  [endpointName in string]: EndpointDescriptor;
}

export type YggApi<T extends ApiTypeDescriptor, U extends ApiDescriptor> = {
  [endpointName in keyof U]: YggRequester<any, any, U[endpointName]['method']>
};
