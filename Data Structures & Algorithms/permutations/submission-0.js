class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const res = []

        function dfs(currentPath){
            if(currentPath.size === nums.length){
                res.push([...currentPath])
                return
            }

            for(let i=0;i<nums.length;i++){
                if(currentPath.has(nums[i])) continue
                currentPath.add(nums[i])
                dfs(currentPath,i+1)
                currentPath.delete(nums[i])
            }
        }

        dfs(new Set())

        return res
    }
}
