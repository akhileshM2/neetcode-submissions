class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let dp = Array.from({ length: nums.length + 1 }, () => new Array(nums.length + 1).fill(-1))
        const dfs = (i, prev) => {
            if (i === nums.length) {
                return 0
            }
            if (dp[i][prev + 1] !== -1) {
                return dp[i][prev + 1]
            }

            let take = 0
            let skip = dfs(i + 1, prev)
            if (prev === -1 || nums[i] > nums[prev]) {
                take = 1 + dfs(i + 1, i)
            }
            dp[i][prev + 1] = Math.max(skip, take)
            return dp[i][prev + 1]
        }
        return dfs(0, -1)
    }
}
