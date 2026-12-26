class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        let newArray = new Array<number>(nums.length * 2);
        for (let i = 0; i < nums.length; i++) {
            newArray[i] = nums[i];
            newArray[i + (nums.length)] = nums[i];
        }

        return newArray;
    }
}
