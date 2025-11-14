function splitArray(array, splitTestFn) {
  return array.reduce((split, item) => {
    if (splitTestFn(item)) {
      split.push([]);
    } else {
      split[split.length - 1].push(item);
    }
    return split;
  }, [[]]);
}

export default splitArray;