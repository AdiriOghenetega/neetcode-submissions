class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        // There are 2 approaches we can use to solve this problem. The first one is using a sorted array to track the subsequeunce, then the second option is a dynamic programming solution

        // Lets start with the array solution
        const tail = []

        for(let num of nums){
            // use binary search to find the possible postion of num in the tail array
            let left = 0
            let right = tail.length

            while(left < right){
                let mid = Math.floor((right+left)/2)

                if(num > tail[mid]){
                    left = mid + 1
                }else{
                    right = mid
                }
            }

            if(left > tail.length){
                tail.push(num)
            }else{
                tail[left] = num
            }
        }
         
        return tail.length
    }
}
