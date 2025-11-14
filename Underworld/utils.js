function assertIsValidPattern(pattern) {
  if (pattern !== undefined && !(pattern instanceof RegExp) && (typeof pattern !== 'string' || pattern === '')) {
    throw new Error('RegExp argument must be a non-empty string or an instance of RegExp.');
  }
}

function toSourceString(pattern) {
  assertIsValidPattern(pattern);
  
  if (typeof pattern === 'string') {
    return pattern;
  }
  
  return new RegExp(pattern).source.replace(/\(\?:\)/g, '');
}

function extractFlags(pattern) {
  return typeof pattern === 'string'
    ? new Set()
    : new Set(pattern.flags.split(''));
}

const FLAGS_MERGE_METHOD = {
  AND: Symbol(),
  OR: Symbol(),
  XOR: Symbol(),
  FIRST: Symbol(),
  LAST: Symbol(),
  NONE: Symbol(),
};

function mergeFlags(currentFlags, newFlags, method = FLAGS_MERGE_METHOD.LAST) {
  switch(method) {
    case FLAGS_MERGE_METHOD.AND:
      return currentFlags.union(newFlags);
    case FLAGS_MERGE_METHOD.OR:
      return currentFlags.intersection(newFlags);
    case FLAGS_MERGE_METHOD.XOR:
      return currentFlags.symetricDifference(newFlags);
    case FLAGS_MERGE_METHOD.FIRST:
      return currentFlags.size ? currentFlags : newFlags;
    case FLAGS_MERGE_METHOD.LAST:
      return newFlags.size ? newFlags : currentFlags;
    default:
      return new Set();
  }
}

// Le concat efface les flags. est ce bien ?
function concat(patternList, mergeMethod) {
  let flags = new Set();

  const concatenation = patternList.reduce((concatenation, pattern) => {
    flags = mergeFlags(flags, extractFlags(pattern));
    return `${concatenation}${toSourceString(pattern)}`;
  }, '');

  return new RegExp(concatenation, [...flags].join(''));
}

function templateTagArgsToPattern(strings, ...values) {
  const pattern = Array.isArray(strings)
    ?  String.raw({ raw: strings }, ...values)
    : strings || '';

  return escape(pattern);
}

function escape(pattern, toSource = false) {
  if (pattern instanceof RegExp) {
    return toSource === true
      ? toSourceString(pattern)
      : pattern;
  }

  assertIsValidPattern(pattern);
  return pattern.replace(/([\[\]\{\}\(\)])/g, '\\$1');
}

export { toSourceString, concat, templateTagArgsToPattern, escape, FLAGS_MERGE_METHOD };