class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        let leftIndex = 0;
        while (leftIndex < arr.length - 1) {            
            let swapIndex = 0;
            let currentMax = arr[leftIndex + 1];           
            for (let i = leftIndex + 1; i < arr.length; i++) {
                if (arr[i] >= currentMax) {
                    currentMax = arr[i];
                    swapIndex = i;
                }
            }
            console.log("current max: " +currentMax + " | swapIndex: " + swapIndex + " | leftIndex: " + leftIndex);
            for (let j = leftIndex; j < swapIndex; j++) {
                arr[j] = currentMax;
            }

            leftIndex = swapIndex;
        }

        arr[arr.length - 1] = -1;

        return arr;
    }
}
