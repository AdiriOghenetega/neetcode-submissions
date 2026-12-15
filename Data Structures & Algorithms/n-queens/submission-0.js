class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        // initialize result array
        const res = []
        const currentPath = []
        
        // create board
        const board = Array.from({length:n},()=> new Array(n).fill('.'))
        
        // seen tracker
        const cols = new Set()
        const negDiag = new Set()
        const posDiag = new Set()

        function dfs(index){
            if(currentPath.length === n){
                
                res.push([...currentPath])
                return
            }

            for(let i=0;i<n;i++){
            
                if(cols.has(i) || negDiag.has(index-i) || posDiag.has(index+i)) continue

                // explore
                cols.add(i)
                negDiag.add(index-i)
                posDiag.add(index+i)

                board[index][i] = 'Q'

                currentPath.push([...board[index]].join(''))
                
                dfs(index+1)

                // backtrack
                cols.delete(i)
                negDiag.delete(index-i)
                posDiag.delete(index+i)
                currentPath.pop()
                board[index][i] = '.'
            }

        }

            dfs(0)

            return res
    }
}
