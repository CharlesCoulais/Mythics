function grab(strings, ...values) {
  const selector = strings === 'string'
    ? strings
    : String.raw({ raw: strings }, values);

  const el = document.querySelector(selector);
  return createElementAttributesProxy(el);
}


export default grab;