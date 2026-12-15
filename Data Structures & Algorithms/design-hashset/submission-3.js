class MyHashSet {
    #SIZE = 1009;
    #buckets = Array.from({ length: this.#SIZE }, () => []);

    #hash(key) {
        return key % this.#SIZE;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        const bucket = this.#buckets[this.#hash(key)];
        if (!bucket.includes(key)) {
            bucket.push(key);
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const idx = this.#hash(key);
        this.#buckets[idx] = this.#buckets[idx].filter((c) => c !== key);
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        const bucket = this.#buckets[this.#hash(key)];
        return bucket.includes(key);
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
