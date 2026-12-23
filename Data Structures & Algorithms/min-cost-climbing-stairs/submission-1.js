class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const mem = new Array(cost.length).fill(-1)
        const dfs = (i) => {
            if (i >= cost.length) {
                return 0
            }
            if (mem[i] !== -1) {
                return mem[i]
            }
            mem[i] = cost[i] + Math.min(dfs(i + 1), dfs(i + 2))
            return mem[i]
        }
        return Math.min(dfs(0), dfs(1))
    }
}
