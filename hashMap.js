class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    // تأكد إنك ما تطلعش عن حدود الـ buckets
    return Math.abs(hashCode) % this.capacity;
  }

  set(key, value) {
    if (typeof key !== "string") {
      throw new Error("HashMap only supports string keys.");
    }

    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.size++;

    if (this.size / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let [k, v] of bucket) {
      if (k === key) {
        return v;
      }
    }
    return null;
  }

  has(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let [k] of bucket) {
      if (k === key) return true;
    }
    return false;
  }

  remove(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  keys() {
    const keys = [];
    for (let bucket of this.buckets) {
      for (let [k] of bucket) {
        keys.push(k);
      }
    }
    return keys;
  }

  values() {
    const allValues = [];
    for (let bucket of this.buckets) {
      for (let [, v] of bucket) {
        allValues.push(v);
      }
    }
    return allValues;
  }

  entries() {
    const allEntries = [];
    for (let bucket of this.buckets) {
      for (let [k, v] of bucket) {
        allEntries.push([k, v]);
      }
    }
    return allEntries;
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (let bucket of oldBuckets) {
      for (let [k, v] of bucket) {
        this.set(k, v);
      }
    }
  }
}

export { HashMap };
