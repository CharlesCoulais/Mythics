import { templateTagArgsToPattern } from "./utils.js";
import { N } from "./extensions/quantifiers.extension.js";
import UwRegExp from "./UwRegExp.js";


function isQuantifyArg(arg) {
  return typeof arg === 'number';
}

function extractQuantities(minArg, maxArg) {
  return {
    min: minArg,
    max: typeof maxArg === 'number' || maxArg === N ? maxArg : undefined
  };
}

function quantify(pattern, quantities = null) {
  if (!quantities) {
    return pattern;
  }
  const { min, max } = quantities;
  return pattern.quantify(min, max);
}

function getProxyGetterDefaultResponse(uwInstance, key, quantities = null) {
  if (['then', 'or'].includes(key)) {
    throw new Error('Cannot call operator just after another');
  }

  if (!(key in uwInstance)) {
    throw new Error(`Unkown character class '${key}'`);
  }

  if (typeof uwInstance[key] !== 'function') {
    const pattern = uwInstance[key];
    return quantify(pattern, quantities);
  }

  return (...args) => {
    const pattern = uwInstance[key](...args);
    return typeof key === 'symbol'
      ? pattern
      : quantify(pattern, quantities);
  };
}

function createThenProxy(uwInstance ) {
  const fn = (...args) => {
    if (isQuantifyArg(...args)) {
      const quantities = extractQuantities(...args);
      return createQuantifierProxy(uwInstance, quantities);
    }

    const pattern = templateTagArgsToPattern(...args);
    return uwInstance.concat(pattern);
  };

  return new Proxy(fn, {
    get(target, methodName) {
      return getProxyGetterDefaultResponse(uwInstance, methodName);
    }
  });
}


function createQuantifierProxy(uwInstance, quantities) {
  return new Proxy(uwInstance, {
    get(target, methodName) {
      if (methodName === 'of') {
        return createOfProxy(uwInstance, quantities);
      }

      return getProxyGetterDefaultResponse(uwInstance, methodName, quantities);
    }
  });
}

function createOfProxy(uwInstance, quantities) {
  const fn = (...args) => {
    const pattern = templateTagArgsToPattern(...args);
    return quantify(uwInstance.group(pattern), quantities);
  };

  return new Proxy(fn, {
    get(target, methodName) {
      return getProxyGetterDefaultResponse(uwInstance, methodName, quantities);
    }
  });
}


function createOrProxy(uwInstance) {
  return createThenProxy(uwInstance.concat('|'));
}


function createBuilderProxy() {
  return createThenProxy(UwRegExp.empty);
}



export { createOrProxy, createThenProxy, createBuilderProxy };