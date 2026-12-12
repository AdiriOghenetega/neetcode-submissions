class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        const res = []

        nums.sort((a,b) => a - b)

        function dfs(currentPath,index){
            res.push([...currentPath])

            for(let i=index;i<nums.length;i++){
                if((i > index) && (nums[i] === nums[i-1])) continue

                currentPath.push(nums[i])

                dfs(currentPath,i+1)

                currentPath.pop()
            }
        }

        dfs([],0)

        return res
    }
}
