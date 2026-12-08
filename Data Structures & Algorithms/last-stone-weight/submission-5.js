class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        let heap = new MaxPriorityQueue()
        for (const s of stones) {
            heap.enqueue(s)
        }
        
        while (heap.size() > 1) {
            let x = heap.dequeue()
            let y = heap.dequeue()
            if (x > y) {
                heap.enqueue(x - y)
            }
        }

        return heap.size() === 0 ? 0 : heap.front()
    }
}