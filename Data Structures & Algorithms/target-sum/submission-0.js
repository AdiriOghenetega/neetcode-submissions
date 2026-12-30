class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        // given that we are looking for arrangements where positive subset of nums(ps) - negative subset of nums(pn) equals target, and given that ps + pn = totalSum in nums for such arrangeents, we can derive a formula such that we only need to find the possible arrangements for the positive subset
        // ps-pn = target , ps+pn = sum => pn = sum - ps , ps - (sum-ps) = target => 2ps - sum = target => ps = (target + sum)/2
        // now lets use the formula to get the positive subset sum
        let sum = nums.reduce((a,b) => a+b)
        if((Math.abs(target) > sum) || (((target+sum) % 2) !== 0)) return 0

        const ps = (target+sum)/2

        const dp = new Array(ps+1).fill(0)

        dp[0] = 1

        for(let num of nums){
            for(let i=ps;i>=num;i--){
                dp[i] += dp[i-num]
            }
        }

        return dp[ps]
    }
}
