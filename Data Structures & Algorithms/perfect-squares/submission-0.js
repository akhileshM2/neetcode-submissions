class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n) {
        const dp = new Array(n + 1).fill(Infinity)
        dp[0] = 0

        for (let r = 1; r <= n; r++) {
            for (let i = 1; i * i <= r; i++) {
                dp[r] = Math.min(dp[r], 1 + dp[r - (i * i)])
            }
        }
        return dp[n]
    }
}
