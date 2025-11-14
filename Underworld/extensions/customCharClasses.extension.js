const customCharClasses = {
  letter: /[a-z]/,
  LETTER: /[a-z]/,
  number: /[0-9]/,
  alphanum: /[a-z0-9]/,
  ALPHAnum: /[a-z0-9]/,

  range(min, max) {
    const minList = ('' + min).split('');
    const maxList = ('' + max).split('');
  },
};

export default customCharClasses;

/*

4

4-9          [4-9]
10-99        [0-9]{2}
100-999      [0-9]{3}
1000-9999    [0-9]{4}
10000-19999  1[0-9]{4}
20000-22999  2[0-2][0-9]{3}
23000-23599  23[0-5][0-9]{2}
23600-23649  236[0-4][0-9]
23650-23658  2365[0-8]

23658

*/