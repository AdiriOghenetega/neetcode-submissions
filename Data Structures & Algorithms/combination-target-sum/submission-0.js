class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        const res = []

        function dfs(currentPath,index,count){
            
            if(count === 0){
                res.push([...currentPath])
                return
            }
            if(count < 0) return 

            for(let i=index;i<nums.length;i++){
                currentPath.push(nums[i])
                // explore
                dfs(currentPath,i,count-nums[i])
                // backtrack
                currentPath.pop()
            }
        }

        dfs([],0,target)

        return res
    }
}
