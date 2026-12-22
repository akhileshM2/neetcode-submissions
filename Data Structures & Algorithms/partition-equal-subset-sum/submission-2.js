class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const total = nums.reduce((a, b) => a + b, 0)
        const dp = Array.from({ length: nums.length + 1 }, () => new Array(total + 1).fill(-1))
        if (total % 2 !== 0) return false

        const dfs = (i, remain) => {
            if (remain === 0) {
                return true
            }
            if (i === nums.length || remain < 0) {
                return false
            }
            if (dp[i][remain] !== -1) {
                return dp[i][remain]
            }

            dp[i][remain] = dfs(i + 1, remain - nums[i]) || dfs(i + 1, remain)
            return dp[i][remain]
        }
        return dfs(0, total / 2)
    }
}
