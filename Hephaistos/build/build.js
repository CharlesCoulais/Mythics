function build(strings, ...values) {
  const str = strings === 'string'
    ? strings
    : String.raw({ raw: strings }, values);
    
  const descriptors = str.split(/\n(?:\n|\s)*/)
    .map(parseNestedSelector);

  const descriptorTree = buildDescriptorTree(descriptors);

  return buildFromSelectorString(descriptors);

  // How write textnodes ???
}


export default build;