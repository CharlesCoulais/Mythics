import build from "./build/build.js";
import forge from "./forge/forge.js";
import grab from "./grab/grab.js";


const Hephaistos = {
  forge,
  build,
  grab,
  [Symbol.hasInstance](instance) {
    return instance[HephForgedSymbol] === true;
  }
};

export default Hephaistos;