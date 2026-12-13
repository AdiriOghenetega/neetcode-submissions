class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        
        const res = []
        function dfs(currentPath,open,close){
            
            if((open + close) === (2*n)){
                res.push([...currentPath].join(''))
                return
            }

            if(open < n){
                currentPath.push('(')
                dfs(currentPath,open+1,close)
                currentPath.pop()
            }

            if(close < open){
                currentPath.push(')')
                dfs(currentPath,open,close+1)
                currentPath.pop()
            }

        }

        dfs([],0,0)

        return res
    }
}
