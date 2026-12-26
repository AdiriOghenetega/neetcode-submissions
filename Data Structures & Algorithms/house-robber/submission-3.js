class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const n = nums.length

        if(n === 1) return nums[0]
        
        let prev1 = nums[0]
        let prev2 = Math.max(prev1,nums[1])
         
        for(let i=2;i<n;i++){
            let curr = Math.max(nums[i]+prev1,prev2)
            
            prev1 = prev2
            prev2 = curr
            
        }

        return Math.max(prev2,prev1)
    }
}
