const N = Symbol('regExpQuantifierN');


function quantify(min, max) {
  if (['?', '+', '*'].includes(min)) {
    return min;
  }
  if (typeof min !== 'number') {
    throw new Error('quantifier first argument must be a number');
  }
  if (['n', 'N'].includes(max)) {
    max = N;
  }
  if (max !== undefined && typeof max !== 'number' && max !== N) {
    console.log(max);
    throw new Error('quantifier second argument must be a number or N symbol');
  }

  if (max === undefined) {
    return `{${min}}`;
  }
  else if (min === 0 && max === 1) {
    return '?';
  }
  else if (min === 1 && max === N) {
    return '+';
  }
  else if (min === 0 && max === N) {
    return '*';
  }
  else {
    return `{${min},${max}}`;
  }
}


// TODO: non-greedy
const quantifiersGettersExtension = {
  ['?']: '?',
  ['*']: '*',
  ['+']: '+',

  quantify(min, max) {
    return quantify(min, max);
  },

  q(min, max) {
    return quantify(min, max);
  },
};

export { N , quantify };
export default quantifiersGettersExtension;