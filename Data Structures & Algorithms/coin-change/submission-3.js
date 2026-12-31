class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        let dp = Array.from({ length: coins.length }, () => new Array(amount + 1).fill(-1))

        const dfs = (i, sum) => {
            if (sum === amount) {
                return 0
            }
            if (i === coins.length || sum > amount) {
                return Infinity
            }
            if (dp[i][sum] !== -1) {
                return dp[i][sum]
            }

            const take = 1 + dfs(i, sum + coins[i])
            const skip = dfs(i + 1, sum)
            dp[i][sum] = Math.min(take, skip)
            return dp[i][sum]
        }

        const res = dfs(0, 0)
        return res === Infinity ? -1 : res
    }
}
