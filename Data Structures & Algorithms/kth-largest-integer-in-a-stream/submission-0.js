class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.queue = new MinPriorityQueue()
        this.capacity = k
        for(let num of nums){
            this.queue.enqueue(num)
            if(this.queue.size() > k) this.queue.dequeue()
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        this.queue.enqueue(val)
        if(this.queue.size() > this.capacity) this.queue.dequeue()
        return this.queue.front()
    }
}
