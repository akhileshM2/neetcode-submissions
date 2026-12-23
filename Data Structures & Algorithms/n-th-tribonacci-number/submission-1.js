class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    tribonacci(n) {
        let mem = new Map()
        const dfs = (k) => {
            if (k <= 2) {
                return k !== 0 ? 1 : 0
            }
            if (mem.has(k)) {
                return mem.get(k)
            }
            mem.set(k, dfs(k - 1) + dfs(k - 2) + dfs(k - 3))
            return mem.get(k)
        }
        return dfs(n)
    }
}
