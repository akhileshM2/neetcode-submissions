class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        let heap = new MinPriorityQueue((a) => a[0])
        let res = []
        for (const num of points) {
            heap.enqueue([num[0] ** 2 + num[1] ** 2, num[0], num[1]])
        }

        for (let i = 0; i < k; i++) {
            let vals = heap.dequeue()
            res.push([vals[1], vals[2]])
        }
        return res
    }
}
