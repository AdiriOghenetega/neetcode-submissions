class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        // lets use binary search to solve this
        // assign pointers
        let start = 0
        let end = nums.length - 1
        while(start <= end){
            // calc mid
            let mid = Math.floor((end+start)/2)
            // the min element is the element that is lesser than its predecessor and lesser than its successor. Since there is a possibility of the predessor or sucessor being a boundary, lets compute them first
            let left = nums[mid - 1] === undefined ? Infinity:nums[mid-1]
            let right = nums[mid + 1] === undefined ? Infinity:nums[mid+1]
            
            if(nums[mid] < left && nums[mid] < right){
                return nums[mid]
            }else if(nums[mid] > nums[end]){
                start = mid + 1
            }else{
                end = mid - 1
            }
        }
    }
}
