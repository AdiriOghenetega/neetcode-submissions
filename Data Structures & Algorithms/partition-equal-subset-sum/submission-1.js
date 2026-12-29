class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        // The logic is that, if the sum of all nums is even and we can find one subset that sums up to half of the totalSum, we can be sure that there is another valide subset for the other half.

        // First lets check if the total sum is odd(it is not possible to have equal subset sum if the totalsum is odd)
        const totalSum = nums.reduce((a,b)=>a+b)

        if((totalSum % 2) !== 0) return false

        let halfSum = totalSum/2

        // create dp array to cache subset possibility for all amounts ranging from 0 to halfSum
        const dp = new Array(halfSum+1).fill(false)
        dp[0] = true // base case, subset possibility for amount 0 is possible by default

        // Now for each num in nums, find the subset possibility for each amount from 1 to halfSum and update the dp cache
        for(const num of nums){
            for(let i=halfSum;i>=num;i--){ // We are starting from the back so the higher amounts can build on the results of the lower amounts starting from the base case, so we substract num to access the result of a lesser amount
                dp[i] = dp[i] || dp[i-num]
                // Exit early if possible
                if(dp[halfSum] === true) return true
            }
        }

        return dp[halfSum]
    }
}
