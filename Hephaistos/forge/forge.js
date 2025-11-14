const forge = new Proxy(document.createDocumentFragment(), {
  get(docFrag, propKey, proxy) {
    const el = (propKey[0] === '#')
      ? chain(createEl('div')).setAttribute('id', propKey.substring(1))
      : createEl(propKey);
    return createElementAttributesProxy(el);
  }
});


export default forge;