class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    combinationSum4(nums, target) {
        const dp = new Array(target + 1).fill(-1)
        const dfs = (remain) => {
            if (remain < 0) {
                return 0
            }
            if (remain === 0) {
                return 1
            }
            if (dp[remain] !== -1) {
                return dp[remain]
            }

            let count = 0
            for (const n of nums) {
                count += dfs(remain - n)
            }
            dp[remain] = count
            return dp[remain]
        }
        return dfs(target)
    }
}
