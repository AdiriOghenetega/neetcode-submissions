class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        // get maxInt for first window
        let maxInt = Math.max(...nums.slice(0,k))
        // push the maxInt to a res array
        let res = [maxInt]
        // assign pointers
        let slow = 0
        for(let fast=k;fast<nums.length;fast++){
            // check if num at slow is the maxInt, if yes, we have to recalculate maxInt for this new window, else we just shrink the window , check if the new num is greater than our current maxInt and update it accordingly
            if(nums[slow] === maxInt){
                maxInt = Math.max(...nums.slice(slow+1,fast+1))
            }else{
                maxInt = Math.max(maxInt,nums[fast])
            }
            // record maxInt
            res.push(maxInt)
            slow++
        }

        return res
    }
}
