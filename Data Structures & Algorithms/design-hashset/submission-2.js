class MyHashSet {
    // P: 0 <= key <= 1_000_000
    // 1_000_000 / 32 = 31_250
    #buckets = new Uint32Array(31251);

    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        const idx = key >> 5;
        const bit = 1 << (key & 31);
        this.#buckets[idx] |= bit;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const idx = key >> 5;
        const bit = 1 << (key & 31);
        this.#buckets[idx] &= ~bit;
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        const idx = key >> 5;
        const bit = 1 << (key & 31);
        return (this.#buckets[idx] & bit) !== 0;
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
