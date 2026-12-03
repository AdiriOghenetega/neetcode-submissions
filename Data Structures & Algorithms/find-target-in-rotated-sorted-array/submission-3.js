class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // Lets use binary search to solve this
        // first assign pointers
        let left = 0
        let right = nums.length-1
        // traverse nums
        while(left <= right){
            // calc mid
            let mid = Math.floor((right+left)/2)
            // find target
            if(nums[mid] === target){
                return mid
            }
            if(nums[mid] < nums[right]){
                 if(target <= nums[right] && target > nums[mid]){
                    left = mid + 1
                 }else{
                    right = mid - 1
                 }
            }else{
                if(target < nums[mid] && target >= nums[left]){
                    right = mid - 1
                }else{
                    left = mid + 1
                }
            }
        }
        return -1
    }
}
