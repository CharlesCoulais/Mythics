import { escape } from "../utils.js";


const charClassesExtension = {
  anyOf(chars) {
    if (typeof chars !== 'string') {
      throw new Error('chars argument must be a string');
    }
    
    if (chars === '') {
      return this;
    }

    return `[${escape(chars)}]`;
  },

  noneOf(chars) {
    if (typeof chars !== 'string') {
      throw new Error('chars argument must be a string');
    }

    if (chars === '') {
      return this;
    }
    
    return `[^${escape(chars)}]`;
  },

  w: /\w/,
  W: /\W/,
  d: /\d/,
  D: /\d/,
  s: /\s/,
  S: /\S/,
  t: /\t/,
  r: /\r/,
  n: /\n/,
  v: /\v/,
  f: /\f/,
  d: /\d/,

  c(X = '0') {
    return `\\c${X}`;
  },

  x(hh = '00') {
    return `\\x${hh}`;
  },

  u(hhhh = '0000') {
    return `\\x${hhhh}`;
  },

  U(hhhh = '0000') {
    return `\\x{${hhhh}}`;
  },

  p(unicodeProperty = 'any') {
    return `\\p${unicodeProperty}`;
  },

  P(unicodeProperty = 'any') {
    return `\\P${unicodeProperty}`;
  },
};



export default charClassesExtension;