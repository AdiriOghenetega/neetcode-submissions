class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        // The strategy is to track the max and min products as we traverse the nums array and when we encounter a negative value, we swap roles(the min becomes the max and the max becomes the min because + * - equals - and - * - equals +). The we track the max product globally

        // Initialize max,min and result tracker
        let min = nums[0]
        let max = nums[0]
        let res = nums[0]

        // traverse nums
        for(let i=1;i<nums.length;i++){
            let num = nums[i]

            // check if num is negative
            if(num < 0){
                // swap roles
                let temp = min
                min = max
                max = temp
            }

            // update min and max
            max = Math.max(nums[i],max*nums[i])
            min = Math.min(nums[i],min*nums[i])

            // update global max
            res = Math.max(res,max)
        }

        return res
    }
}
