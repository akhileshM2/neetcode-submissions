class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let res = 0
        let resStr = ""

        for (let i = 0; i < s.length; i++) {
            let l = i, r = i
            while (l >= 0 && r < s.length && s[l] === s[r]) {
                if (res < r - l + 1) {
                    res = r - l + 1
                    resStr = s.slice(l, r + 1)
                }
                l--
                r++
            }
            
            l = i, r = i + 1
            while (l >= 0 && r < s.length && s[l] === s[r]) {
                if (res < r - l + 1) {
                    res = r - l + 1
                    resStr = s.slice(l, r + 1)
                }
                l--
                r++
            }
        }
        return resStr
    }
}
