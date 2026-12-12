class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const res = []

        function dfs(index,currentPath){
           res.push([...currentPath])

          for(let i=index;i<nums.length;i++){
            currentPath.push(nums[i])
            //explore
            dfs(i+1,currentPath)
            // backtrack
            currentPath.pop()
          }
        }

        // call dfs
        dfs(0,[])

        return res
    }
}
