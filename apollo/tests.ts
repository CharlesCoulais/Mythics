import { Apollo, apollo } from "./Apollo";
import { CSI } from "./core/core";
import { cursor } from "./core/cursor";
import { RESET_MOD } from "./core/mods-manager";


/*
const position = await cursor.getPosition();
console.log(position);
*/

/*
apollo.gradient({ red: 255, green: 0, blue: 0 }, { red: 128, green: 128, blue: 0 })`TEST\n`.write();
apollo.gradient({ red: 255, green: 0, blue: 0 }, { red: 128, green: 128, blue: 0 })`TEST du degrade de ouf de la mort qui tue !`.write();
apollo.gradient({ red: 255, green: 0, blue: 0 }, { red: 128, green: 128, blue: 0 })`TEST du degrade de ouf de la mort qui tue !`.log();
apollo.red_`TEST`.blue_`TEST`.log();
*/

/*
apollo.trim._('     test test test     test   \n')._('\n').write();
apollo.lowerCase._('   test TEST TEST    test\n').write();
apollo.upperCase._('   test test test     test\n').write();
apollo.capitalize._('   test test test  jean-charles   test\n').write();
apollo.camelCase._('   camel    case \n')._('\n').write();
apollo.pascalCase._('   pascalCase    \n')._('\n').write();
apollo.snakeCase._('   snake-case\n')._('\n').write();
apollo.sSnakeCase._('   SCREAMING-snake Case\n')._('\n').write();
apollo.kebabCase._('   Kebab_Case\n')._('\n').write();
*/

/*
console.log(apollo.blue.bg.red._('TEST') + ' de ouf' + RESET_MOD);
console.log(apollo.blue.bg.yellow + 'TEST de ouf' + RESET_MOD);
*/

// apollo.blue.bg.green.suffix` !\n`._('TEST de ouf' + RESET_MOD).write();
// apollo.$(null, undefined, 'string', 42, true)._`\n`.write();
// apollo.$([null, undefined, 'string', 42, true, [null, undefined, 'string', 42, true, [null, undefined, 'string', 42, true], [null, undefined, 'string', 42, true, ], null, undefined, 'string', 42, true]]).write();
apollo.$({
  null: null,
  undefined: undefined,
  string: 'string',
  number: 42,
  boolean: false,
  array: [null, undefined, 'string', 42, true, { test: 'test reussi', message: 'ou peut etre pas' }],
  bigInt: 424242n,
  fn1: arg => arg,
  fn2: (arg = true) => { const x: number = 42; return true; },
  fn3: (arg1= 42, arg2=true, arg3=null) => {
    const x: number = arg1;
    return arg2 && arg3;
  },
  fn4: function() {
    const x: number = 42;
    return true;
  },
  fn5: function test() {
    const x: number = 42 + 666 - 13 % 1;
    let y: number = 1;
    --y;
    ++y;
    return true;
  },
  regexp: /^x\n\w\s\\(?:dsaFDS123\nfdsa\d)(?<test>dsaFDS123\nfdsa\d)$/gi,
}).write();




/* BUG visual code terminal

_write('\u001b[42mstart\n');
_write('\u001b[0mend\n');
 */

