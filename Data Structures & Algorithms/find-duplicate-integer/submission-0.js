class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        // The strategy is to treat the nums array as a linkedList and find the origin of a cycle
        // The num attached to every index will be considered to reference the node the position/node is pointing to
        // phase 1 : Find cycle
        let slow = nums[0]
        let fast = nums[0]
        while(nums[fast] && nums[nums[fast]]){
            // progress slow by one step
            slow = nums[slow]
            // progress fast by 2 steps
            fast = nums[nums[fast]]
            // check if we have found a cycle
            if(slow === fast) break
        }
         
        // Phase : Find origin of cycle(duplicate num)
        fast = nums[0]
        while(slow !== fast){
           // progress both slow and fast by one step
           slow = nums[slow]
           fast = nums[fast]
        }

        return slow
    }
}
