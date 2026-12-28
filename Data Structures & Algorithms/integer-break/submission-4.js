class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    integerBreak(n) {
        const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(-1))
        const dfs = (num, sum) => {
            if (num === n) {
                if (sum === n) {
                    return 1
                }
                return 0
            }
            if (sum > n) {
                return 0
            }
            if(dp[num][sum] !== -1) {
                return dp[num][sum]
            }

            let take = num * dfs(num, sum + num)
            let skip = dfs(num  + 1, sum)
            dp[num][sum] = Math.max(take, skip)
            return dp[num][sum]
        }
        return dfs(1, 0)
    }
}
