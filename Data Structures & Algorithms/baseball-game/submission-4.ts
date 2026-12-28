class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        let nums = [];
        for (let i = 0; i < operations.length; i++) {
            if (Number(operations[i])) {
                nums.push(Number(operations[i]));
            } else if (operations[i] == "+") {
                let firstAdd = nums.pop();
                let secondAdd = nums.pop();

                let sum = (firstAdd ?? 0) + (secondAdd ?? 0);
                if (secondAdd) nums.push(secondAdd);
                if (firstAdd) nums.push(firstAdd);
                nums.push(sum);
            } else if (operations[i] == "C") {
                nums.pop();
            } else if (operations[i] == "D") {
                let d = nums.pop();
                if (d) {
                    nums.push(d);
                    nums.push(d * 2);
                }
            }

            console.log(nums);
        }

        let res = 0;
        for (let i = 0; i < nums.length; i++) {
            res += nums[i];
        }

        return res;
    }
}
