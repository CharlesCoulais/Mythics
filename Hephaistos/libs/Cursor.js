class Cursor {
  #iterable;
  #currentIndex;

  get value() {
    return this.done
      ? null
      : this.#iterable[this.#currentIndex];
  }

  get previous() {
    return this.#currentIndex > 0
      ? this.#iterable[this.#currentIndex - 1]
      : null;
  }

  get done() {
    return this.#currentIndex >= this.#iterable.length;
  }

  constructor(iterable, startIndex = 0) {
    this.#iterable = iterable;
    this.#currentIndex = typeof startIndex === number && startIndex >= 0
      ? startIndex
      : 0;
  }

  next() {
    if (this.done) {
      return;
    }
    ++this.#currentIndex;
  }

  [Symbol.iterator]() {
    while (!this.done) {
      yield [this.value, this.#currentIndex, this.#iterable];
      this.next();
    }
    return;
  }
}

export default Cursor;