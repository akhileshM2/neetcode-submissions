class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const dp = new Array(nums.length + 1).fill(-1)
        const dfs = (i) => {
            if (i >= nums.length) {
                return 0
            }
            if (dp[i] !== -1) {
                return dp[i]
            }

            let take = nums[i] + dfs(i + 2)
            let skip = dfs(i + 1)
            dp[i] = Math.max(take, skip)
            return dp[i]
        }
        return dfs(0, 0)
    }
}
