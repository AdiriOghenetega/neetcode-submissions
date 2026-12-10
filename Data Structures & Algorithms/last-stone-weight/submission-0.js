class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const queue = new MaxPriorityQueue()
        for(let stone of stones){
            queue.enqueue(stone)
        }
        while(queue.size() > 1){
            let stone1 = queue.dequeue()
            let stone2 = queue.dequeue()

            let remainder = Math.abs(stone1-stone2)

            if(remainder > 0) queue.enqueue(remainder)
        }

        return queue.size() > 0 ? queue.front():0
    }
}
