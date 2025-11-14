import { N } from "./extensions/quantifiers.extension.js";
import { createBuilderProxy } from "./proxies.js";
import { FLAGS_MERGE_METHOD } from "./utils.js";
import UwRegExp from "./UwRegExp.js";


/*
Object.defineProperty(RegExp.prototype, 'then', {
  get() {
    const uw = new UwRegExp(this);
    return createThenProxy(uw);
  }
});


Object.defineProperty(RegExp.prototype, 'or', {
  get() {
    const uw = new UwRegExp(this);
    return createOrProxy(uw);
  }
});
*/


const uwBuilder = createBuilderProxy();


self['__'] = uwBuilder;
self['N'] = N;


export { UwRegExp, N, uwBuilder as __, FLAGS_MERGE_METHOD }; 
export default UwRegExp;
