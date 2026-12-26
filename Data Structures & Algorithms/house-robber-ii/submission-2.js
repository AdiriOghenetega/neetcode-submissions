class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const n = nums.length
        if(n === 1) return nums[0]
        if(n === 2) return Math.max(nums[0],nums[1])
        
        return Math.max(this.traverse(nums,0,n-1),this.traverse(nums,1,n))
    }

    traverse(nums,start,end) {
        const n = start + end

        if(n === 1) return nums[start]
        
        let prev1 = nums[start]
        let prev2 = Math.max(prev1,nums[start+1])

        for(let i=start+2;i<end;i++){
            let curr = Math.max(nums[i]+prev1,prev2)

            prev1 = prev2
            prev2 = curr
        }

        return Math.max(prev1,prev2)
    }
}
