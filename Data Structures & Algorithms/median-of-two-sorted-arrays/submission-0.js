class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        // The strategy is to use binary search to traverse the smallest out of both arrays, and find a positon where the largest to the left of one array is leser than the smallest to the left of the other. 
        // first lets assign length variables
        let m = nums1.length
        let n = nums2.length
        // Make sure nums1 is the smallest so we can be sure we are traversing the smallest
        if(m > n) return this.findMedianSortedArrays(nums2, nums1)
        // For each mid of nums1, we need to be able to find the corresponding mid in nums2. The way we can do this is compute a mid for a proposed merged nums1 and nums2 array, so we can easily subtract it from iterative mid of nums1 to get mid of nums2 dynamically
        let mergedLen = m+n
        let mergedMid = Math.floor((mergedLen+1)/2)
        
        // assign pointers to traverse nums1
        let start = 0
        let end = m
        // now lets traverse nums1
        while(start<=end){
            // calc mid 
            let mid1 = Math.floor((start+end)/2)
            let mid2 = mergedMid - mid1
            // lets derive num to the left and num to the right for both nums1 and nums2
            let nums1Left = mid1 === 0 ? -Infinity:nums1[mid1-1]
            let nums1Right = mid1 === m ? Infinity:nums1[mid1]
            let nums2Left = mid2 === 0 ? -Infinity:nums2[mid2-1]
            let nums2Right = mid2 === n ? Infinity:nums2[mid2]
            
            // check if we have arrived at the target mid of both nums1 and nums2
            if((nums1Left <= nums2Right) && (nums2Left <= nums1Right)){
               // check if mergedLen is even or odd
               if(mergedLen % 2 === 0){
                return (Math.max(nums1Left,nums2Left) + Math.min(nums1Right,nums2Right))/2
               }else{
                return Math.max(nums1Left,nums2Left)
               }
            }
            if(nums2Left > nums1Right){
                start = mid1 + 1
            }else{
                end = mid1 - 1
            }
        }
    }
}
