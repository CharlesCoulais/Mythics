import $ from "../helpers/createElement";

class ElementDescriptor {
  #nodeName = 'span';
  #id;
  #classes = [];
  #attributes = {};
  #children = [];

  get nodeName() {
    return this.#nodeName;
  }

  get id() {
    return this.#id;
  }

  get classes() {
    return [ ...this.#classes ];
  }

  get attributes() {
    return { ...this.#attributes };
  }

  get children() {
    return [ ...this.#children ];
  }

  constructor(selectorStr) {
    const descriptionList = this.#parseSelectorString(selectorStr);

    descriptionList.reduce(itemStr => {
      if (itemStr[0] === '#') {
        this.#id = itemStr.substring(1);
      } else if (itemStr[0] === '.') {
        this.#classes.push(itemStr.substring(1));
      } else if (groups = itemStr.match(/^\[(?<attrName>[^=]+)(?:="(?<attrValue>[^"]+)")?\]$/)?.groups) {
        const { attrName, attrValue } = groups;
        this.#attributes[attrName] = attrValue || '';
      } else {
        this.#nodeName = itemStr;
      }
    });
  }

  addChild(elDescriptor) {
    this.#children.push(elDescriptor);
  }

  #parseSelectorString(selectorStr) {
    return [
      ...selectorStr.match(/((?:\[[^\]]+\])|(?:#|\.)[\w\-\d]+)|(?:[\w\-]+)/g)
    ];
  }

  fromNestedSelectorLine(nestedSelectorStr) {
    const selectorList = this.#nestedSelectorLineToList(nestedSelectorStr);
    const [rootDescriptor, ...descriptorList] = selectorList.map(selector => new ElementDescriptor(selector));
  
    let leafDescriptor = rootDescriptor;
    for (descriptor of descriptorList) {
      leafDescriptor.addChild(descriptor);
      leafDescriptor = descriptor;
    }
  
    return {
      depth,
      root: rootDescriptor,
      leaf: leafDescriptor,
    };
  }

  #nestedSelectorLineToList(nestedSelectorStr) {
    const depth = nestedSelectorStr.match(/^\s*/)[0].length;
  
    const rawSplit = nestedSelectorStr.trim()
      .split(/(\[[^\]=]+(?:="[^"]+")?\])|(\s+)/g)
      .filter((item, i, split) => !!item);
  
    return splitArray(rawSplit, item => /\s+/.test(item))
      .map(selectorArr => selectorArr.join(''));
  }

  formMultiLineSelector(multiLineSelectorStr) {
    const branchDescriptorList = multiLineSelectorStr.split(/\n(?:\n|\s)*/)
      .map(lineStr => this.fromNestedSelectorLine(lineStr));
  
    const descriptorTree = this.#buildDescriptorTree(branchDescriptorList);

    return descriptorTree;
  }

  #buildDescriptorTree(branchList) {
    const branchCursor = new Cursor(branchList);
    const tree = this.#attachBranchToTrunk(branchCursor);
    return tree;
  }
  
  #attachBranchToTrunk(branchCursor) {
    const trunk = branchCursor.value;
    branchCursor.next();
    let branch = branchCursor.value;
  
    while (!branchCursor.done && branch.depth > trunk.depth) {
      trunk.leaf.addChild(branch.root);
      branch = attachBranchToTrunk(branchCursor);
    }
  
    return branch;
  }

  toElement() {
    const el = $(this.#nodeName);

    if (!!this.#id) {
      el.setAttribute('id', this.#id);
    }

    this.#classes.forEach(className => el.classList.add(className));

    for (const attrName in this.#attributes) {
      const attrValue = attributes[attrName];
      el.setAttribute(attrName, attrValue);
    }

    for (const child of this.#children) {
      el.appendChild(child.toElement());
    }

    return el;
  }
}

export default ElementDescriptor;