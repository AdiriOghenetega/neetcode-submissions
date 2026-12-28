class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        // The strategy is to track the max sum while we traverse num and track a global max sum as well .  The main logic is that, while you are traversing, if you encounter a num greater than the running max plus itself, the num becomes the running max

    // Initialize trackers
    let max = nums[0]
    let globalMax = nums[0]

    // traverse nums
    for(let i=1;i<nums.length;i++){
        max = Math.max(nums[i],max+nums[i])
        globalMax = Math.max(max,globalMax)
    }

    return globalMax
    }
}
