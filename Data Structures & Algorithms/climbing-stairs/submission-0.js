class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        const mem = new Array(n).fill(-1)
        const dfs = (i) => {
            if (i >= n) {
                return i === n ? 1 : 0
            }
            if (mem[i] !== -1) {
                return mem[i]
            }
            return (mem[i] = dfs(i + 1) + dfs(i + 2))
        }
        return dfs(0)
    }
}
