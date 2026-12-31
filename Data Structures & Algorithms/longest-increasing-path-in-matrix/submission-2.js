class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix) {
        // Lets solve this using dfs and memoization. the memo will serve as a 2d dp array that stores the longestIncreasingPath for each position. If a position has already been computed, return the computed length from that path, no need to compute again
        // lets assign length variables
        const rowLen = matrix.length
        const colLen = matrix[0].length

        // create memo
        const memo = Array.from({length:rowLen},()=> new Array(colLen).fill(0))

        // dfs helper to traverse matrix
        const dfs = (row,col,prevVal)=>{
            // base case
            if(row < 0 || row >= rowLen || col < 0 || col >= colLen || matrix[row][col] <= prevVal) return 0
            
            // Read cached result before recursing
            if (memo[row][col] !== 0) {
                return memo[row][col];
            }

            let currVal = matrix[row][col]
           
            let up = dfs(row-1,col,currVal)
            let down = dfs(row+1,col,currVal)
            let left = dfs(row,col-1,currVal)
            let right = dfs(row,col+1,currVal)

            return memo[row][col] = 1 + Math.max(up,down,left,right)
        }

        let res = -Infinity

        for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                res = Math.max(res,dfs(row,col,-Infinity))
            }
        }

        return res
    }
}