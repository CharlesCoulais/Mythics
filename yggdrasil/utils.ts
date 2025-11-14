
function anyValueToString(value: any): string {
    if (typeof value === 'string') {
        return value;
    }
    if (value instanceof Array) {
        return value.join();
    }
    if (typeof value === 'object') {
        return JSON.stringify(value);
    }
    return String(value);
}

function objectToQueryString(objectValue: Record<string, any>): string {
    return Object.entries(objectValue)
      .map(([key, value]: [string, any]): string => {
          return `${key}=${anyValueToString(value)}`;
      })
      .join('&');
}

function queryStringify(strings: string[], values: any[]): string {
  const cleanStrings: string[] = strings.map((str: string, i: number): string => {
    if ((!!i || !!str) && !(/&$/.test(str)) && typeof values[i] === 'object') {
      return `${str}&`;
    }
    return str;
  });

  const stringValues: string[] = values.map((value: any): string => {
    return typeof value === 'object'
      ? objectToQueryString(value)
      : anyValueToString(value);
  });

  return String.raw({ raw: cleanStrings }, stringValues);
}

function pathStringify(strings: string[], values: any[]): string {
  const stringValues: string[] = values.map((value: any): string => {
    return anyValueToString(value);
  });

  return String.raw({ raw: strings }, stringValues);
}

export function urlStringify(strings: TemplateStringsArray | string, values: any[], baseUrl: string = ''): string {
  if (typeof strings === 'string') {
    return strings;
  }

  const index: number = strings.findIndex((str: string) => str.includes('?'));

  if (index === -1) {
    return pathStringify(Array.from(strings), values);
  }

  const [pathEnd, queryStart]: [string, string] = strings[index].split('?');
  const pathStrings: string[] = [...strings.slice(0, index), pathEnd];
  const queryStrings: string[] = [queryStart, ...strings.slice(index + 1)];
  const pathValues: any[] = values.slice(0, index);
  const queryValues: any[] = values.slice(index);
  const path: string = pathStringify(pathStrings, pathValues);
  const query: string = queryStringify(queryStrings, queryValues);

  return `${baseUrl}${path}?${query}`;
}