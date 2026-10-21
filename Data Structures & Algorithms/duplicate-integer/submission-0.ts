class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const seen = new Map();
        for (const n of nums) {
            if (seen.has(n)) {
                seen.set(n, seen.get(n) + 1);
            } else {
                seen.set(n, 1);
            }
        }
        return [...seen.values()].some((v) => v > 1);
    }
}
