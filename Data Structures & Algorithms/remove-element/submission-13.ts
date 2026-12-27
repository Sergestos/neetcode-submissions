class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let indexToSwap = -1;
        let swapCount = 0;
        let totalLeft = 0;
        for (let i = 0; i < nums.length; i++) {
            console.log('current[i=' + i +"]: " + nums[i]);
            ++totalLeft;
            if (nums[i] == val) {
                --totalLeft;
                if (indexToSwap == -1)
                    indexToSwap = i;

                ++swapCount;

                console.log('added swap: i=' + indexToSwap + " | count "  + swapCount)
            } else {
                if (swapCount == 0)
                    continue;

                let temp = nums[indexToSwap];
                nums[indexToSwap] = nums[i];
                nums[i] = temp;
                --swapCount;

                if (swapCount > 0)
                    ++indexToSwap;
                else {
                    i = indexToSwap;
                    indexToSwap = -1;
                }

                console.log('swaped: ' + nums[i]);
                console.log('after swap: i=' + indexToSwap + " | count " + swapCount);
            }

            console.log("-")
        }

        return totalLeft;
    }
}
