class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        let maxArea = 0

        let rowLen = grid.length
        let colLen = grid[0].length

        const dfs = (row,col) => {
             if(row < 0 || row>= rowLen || col < 0 || col >= colLen || grid[row][col] === 0) return 0

             grid[row][col] = 0

             let up = dfs(row-1,col)
             let down = dfs(row+1,col)
             let left = dfs(row,col-1)
             let right = dfs(row,col+1)

             return 1 + up + down + left + right
        }

        for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                if(grid[row][col] === 1){
                    maxArea = Math.max(maxArea,dfs(row,col))
                }
            }
        }

        return maxArea
    }
}
