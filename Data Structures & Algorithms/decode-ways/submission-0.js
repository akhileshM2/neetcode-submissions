class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const dp = new Map()
        dp.set(s.length, 1)
        let arr = ["0", "1", "2", "3", "4", "5", "6"]

        const dfs = (i) => {
            if (dp.has(i)) {
                return dp.get(i)
            }
            if (s[i] === "0") {
                return 0
            }

            let res = dfs(i + 1)
            if (i + 1 < s.length && (s[i] === "1" || s[i] === "2" && arr.includes(s[i + 1]))) {
                res += dfs(i + 2)
            }
            dp.set(i, res)
            return res
        }
        return dfs(0)
    }
}
