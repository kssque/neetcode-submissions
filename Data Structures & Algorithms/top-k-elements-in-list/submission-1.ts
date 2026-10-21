class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const counts = new Map<number, number>();
        nums.map((num) => counts.set(num, (counts.get(num) ?? 0) + 1));
        const row = [...counts.keys()].sort((k1, k2) => counts.get(k1) - counts.get(k2));
        return row.slice(row.length - k);
    }
}
