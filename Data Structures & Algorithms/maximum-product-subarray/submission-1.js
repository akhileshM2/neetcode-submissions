class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let curMax = 1, curMin = 1, res = nums[0]
        for (const n of nums) {
            let tempMax = n * curMax
            let tempMin = n * curMin
            curMax = Math.max(n, tempMax, tempMin)
            curMin = Math.min(n, tempMax, tempMin)
            res = Math.max(res, curMax)
        }
        return res
    }
}
