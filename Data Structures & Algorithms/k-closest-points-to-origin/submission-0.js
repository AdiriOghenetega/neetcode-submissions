class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        const queue = new MaxPriorityQueue(val=>Math.sqrt((val[0] * val[0]) + (val[1] * val[1])))
        for(let point of points){
            queue.enqueue(point)
            if(queue.size() > k) queue.dequeue()
        }

        const res = []
        for(let i=0;i<k;i++){
            res.push(queue.dequeue())
        }

        return res
    }
}
