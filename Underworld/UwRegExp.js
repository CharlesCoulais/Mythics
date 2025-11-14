import { concat, FLAGS_MERGE_METHOD, toSourceString } from "./utils.js";
import { createOrProxy, createThenProxy } from "./proxies.js";
import { uwExtensions } from "./extensions/index.js";


class UwRegExp extends RegExp {

  get source() {
    return toSourceString(this);
  }

  get then() {
    return createThenProxy(this);
  }

  get or() {
    return createOrProxy(this);
  }

  concat(...patternList) {
    const regExp = concat(
      [this, ...patternList],
      UwRegExp.#config.flagsMergeMethod
    );
    return new UwRegExp(regExp);
  }

  setFlags(flags) {
    return new RegExp(this, flags);
  }

  static #config = {
    flagsMergeMethod: FLAGS_MERGE_METHOD.LAST
  };

  static setConfig(configObj) {
    if ('flagsMergeMethod' in configObj) {
      const { flagsMergeMethod } = configObj;

      if (!Object.entries(FLAGS_MERGE_METHOD).includes(flagsMergeMethod)) {
        throw new Error('Invalid merge method for flags');
      }

      this.#config.flagsMergeMethod = flagsMergeMethod;
    }
  }

  static get empty() {
    return new UwRegExp('');
  }

  static extend(extension) {
    for (const key in extension) {
      const value = extension[key];

      this.defineCustom(key, value);
    }
  }

  static defineCustom(key, value) {
    if (typeof value === 'function') {
      const fn = value;
      Object.defineProperty(this.prototype, key, {
        value: function(...args) {
          const pattern = fn.apply(this, args);
          return this.concat(pattern);
        }
      });
    } else {
      Object.defineProperty(this.prototype, key, {
        get() {
          return this.concat(value);
        }
      });
    }
  }
}


uwExtensions.forEach(extension => UwRegExp.extend(extension));

export default UwRegExp;