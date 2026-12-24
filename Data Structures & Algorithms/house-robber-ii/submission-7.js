class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length === 1) return nums[0] === 0 ? 0 : nums[0]
        const houseRob = (arr) => {
            let rob1 = 0, rob2 = 0
            for (const n of arr) {
                let temp = Math.max(rob1 + n, rob2)
                rob1 = rob2
                rob2 = temp
            }
            return rob2
        }
        return Math.max(houseRob(nums.slice(0, nums.length - 1)), houseRob(nums.slice(1, nums.length)))
    }
}
