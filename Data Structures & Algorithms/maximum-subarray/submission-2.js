class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let max = nums[0]
        let res = nums[0]

        const n = nums.length

        for(let i=1;i<n;i++){
            max = Math.max(nums[i],nums[i]+max)
            res = Math.max(max,res)
        }

        return res
    }
}
