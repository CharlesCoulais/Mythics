function $(strings, ...values) {
  const elementName = strings === 'string'
    ? strings
    : String.raw({ raw: strings }, values);
  
  return document.createElement(elementName);
}

export default $;