class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const res = []

        candidates.sort((a,b)=>a-b)

        function dfs(currentPath,index,count){
        
            if(count === 0){
                res.push([...currentPath])
                return
            }
            if(count < 0) return

            for(let i=index;i<candidates.length;i++){
                // avoid duplicate
                if((i > index) && (candidates[i] === candidates[i-1])) continue
                // explore
                currentPath.push(candidates[i])
                dfs(currentPath,i+1,count-candidates[i])
                // backtrack
                currentPath.pop()
            }
        }

        // call
        dfs([],0,target)

        return res
    }
}
