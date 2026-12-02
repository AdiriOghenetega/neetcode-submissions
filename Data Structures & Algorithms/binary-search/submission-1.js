class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // Lets solve this using binary search

        let left = 0
        let right = nums.length

        while(left < right){
            let mid = Math.floor((right+left)/2)

            if(nums[mid] === target){
                return mid
            }else if(nums[mid] < target){
               left = mid + 1
            }else{
                right = mid
            }
        }

        return -1
    }
}
