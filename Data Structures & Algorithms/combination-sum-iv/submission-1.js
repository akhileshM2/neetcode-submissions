class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    combinationSum4(nums, target) {
        const dp = new Array(target + 1).fill(0)
        dp[0] = 1

        for (let r = 0; r <= target; r++) {
            for (const n of nums) {
                if (r - n >= 0) {
                    dp[r] += dp[r - n]
                }
            }
        }
        return dp[target]
    }
}
