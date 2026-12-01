class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        // Lets use a queue to track maxInt inddice as we traverse nums then record the maxInt at each window to a result array
        let res = []
        let queue = []

        // traverse nums
        for(let i=0;i<nums.length;i++){
            // check if the int at the front of the queue is still within the current window
            if((queue.length > 0) && (queue[0] <= (i-k))) queue.shift()
            // remove all indice of values lesser than nums[i] in the queue
            while((queue.length >= 0) && (nums[queue[queue.length-1]] < nums[i])) queue.pop()
            // push current index to queue
            queue.push(i)
            // if the current window is greater than or equal to k, we starting pushing max int to res array
            if(i >= k-1){
                res.push(nums[queue[0]])
            }
        }

        return res
    }
}
