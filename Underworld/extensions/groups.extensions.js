import { escape } from "../utils.js";

const groupsExtension = {
  // automatiquement recuperer les flags du pattern pour en faire des modifiers ?
  group(pattern, modifiers) {
    pattern = escape(pattern, true);
    
    if (!modifiers) {
      modifiers = '';
    }
    if (typeof modifiers !== 'string') {
      throw new Error('modifiers argument must be a valid string (pattern: ims-ims)');
    }

    return `(?${modifiers}:${pattern})`;
  },

  capture(pattern, captureName = '') {
    pattern = escape(pattern, true);

    if (typeof captureName !== 'string') {
      throw new Error('captureName argument must be a string');
    }

    if (!captureName.trim()) {
      return `(${pattern})`;
    }

    return `(?<${captureName.trim()}>${pattern})`;
  },

  backRef(indexOrName) {
    if (typeof indexOrName === 'number') {
      return `\\${indexOrName}`;
    }
    if (typeof indexOrName === 'string' && indexOrName !== '') {
      return `\\${indexOrName}`;
    }
    throw new Error('reference argument must a number or a string');
  },
};

export default groupsExtension;