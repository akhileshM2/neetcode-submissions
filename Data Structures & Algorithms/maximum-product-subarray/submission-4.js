class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let leftMax = 1, leftMin = 1
        let res = -Infinity
        for (const n of nums) {
            let temp1 = n * leftMax
            let temp2 = n * leftMin
            leftMax = Math.max(n, temp1, temp2)
            leftMin = Math.min(n, temp1, temp2)
            res = Math.max(res, leftMax)
        }
        return res
    }
}
