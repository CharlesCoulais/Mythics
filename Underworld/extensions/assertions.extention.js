import { escape } from "../utils.js";

const assertionsExtension = {
  b: /\b/,
  B: /\B/,
  start: /^/,
  end: /$/,

  startsWith(pattern) {
    pattern = escape(pattern, true);
    return `^${pattern}`;
  },

  endsWidth(pattern) {
    pattern = escape(pattern, true);
    return `${pattern}$`;
  },

  lookAhead(pattern, isMatching = true) {
    pattern = escape(pattern, true);

    return isMatching !== fals
      ? `(?=${pattern})`
      : `(?!${pattern})`;
  },

  lookBehind(pattern, isMatching = true) {
    pattern = escape(pattern, true);

    return isMatching !== fals
      ? `(?<=${pattern})`
      : `(?<!${pattern})`;
  },
};

export default assertionsExtension;