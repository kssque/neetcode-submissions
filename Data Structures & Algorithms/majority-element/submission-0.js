class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        const countsByNum = new Map();
        for (let i = 0; i < nums.length; i++) {
            const count = countsByNum.get(nums[i]) ?? 0;
            countsByNum.set(nums[i], count + 1);
        }
        let bestCount = -Infinity;
        let bestNum = -Infinity;

        for (const [num, count] of [...countsByNum]) {
            if (bestCount < count && nums.length < count * 2) {
                bestNum = num;
                bestCount = count;
            }
        }

        return bestNum;
    }
}
