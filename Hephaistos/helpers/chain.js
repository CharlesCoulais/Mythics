function chain(object) {
  return new Proxy(object, {
    get(object, propKey, proxy) {
      if (typeof object[propKey] === 'function') {
        return (...args) => {
          object[propKey].apply(object, args);
          return object;
        }
      }
      return object[propKey];
    }
  })
}


export default chain;