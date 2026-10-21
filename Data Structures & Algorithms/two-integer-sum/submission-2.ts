class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen = new Map<number, number>();
        let result: number[] = [];
        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            if (seen.has(complement)) {
                result = [seen.get(complement), i].sort((a, b) => a - b);
            }
            seen.set(nums[i], i);
        }
        return result;
    }
}
