class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        // There are 2 approaches we can use to solve this problem. The first one is using a sorted array to track the subsequeunce, then the second option is a dynamic programming solution

        // Lets start with the array solution
        // const tail = []

        // for(let num of nums){
        //     // use binary search to find the possible postion of num in the tail array
        //     let left = 0
        //     let right = tail.length

        //     while(left < right){
        //         let mid = Math.floor((right+left)/2)

        //         if(num > tail[mid]){
        //             left = mid + 1
        //         }else{
        //             right = mid
        //         }
        //     }

        //     if(left > tail.length){
        //         tail.push(num)
        //     }else{
        //         tail[left] = num
        //     }
        // }
         
        // return tail.length

        // Now lets try the DP solution
        // The logic is to cache and update the LIS up to every given num and track the max Len globally
        const n = nums.length
        let maxLen = 1
        const dp = new Array(n).fill(1) // for every num, it's individual sequence length is 1

        // traverse nums
        for(let i=1;i<n;i++){
            // for each num, check all the other nums before it and find nums lesser than it
            for(let j=0;j<i;j++){
                if(nums[j] < nums[i]){
                    // update dp
                    dp[i] = Math.max(dp[i],dp[j]+1)
                    // update global max length
                    maxLen = Math.max(dp[i],maxLen)
                }
            }
        }

        return maxLen
    }
}
