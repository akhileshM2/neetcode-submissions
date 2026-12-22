class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const total = nums.reduce((a, b) => a + b, 0)
        if (total % 2 !== 0) return false
        const dp = new Array(total + 1).fill(false)
        dp[0] = true

        for (const n of nums) {
            for (let s = total; s >= n; s--) {
                dp[s] = dp[s] || dp[s - n]
            }
        }
        return dp[total / 2]
    }
}
