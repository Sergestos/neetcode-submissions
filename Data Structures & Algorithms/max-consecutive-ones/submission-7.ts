class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let maxSeries = 0;
        let current = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] == 1) {
                ++current;

                if (current > maxSeries)
                    maxSeries = current;
            } else {
                current = 0;                
            }
        }

        return maxSeries;
    }
}
