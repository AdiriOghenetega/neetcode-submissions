class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let rowLen = grid.length
        let colLen = grid[0].length

        function dfs(row,col){
            if(row < 0 || row >= rowLen || col < 0 || col >= colLen || grid[row][col] === "0") return

            grid[row][col] = "0"

            dfs(row-1,col)
            dfs(row+1,col)
            dfs(row,col-1)
            dfs(row,col+1)

            return
        }

        let count = 0

        for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                let val = grid[row][col]
                if(val === "1"){
                    count++
                    dfs(row,col)
                }
            }
        }

        return count
    }
}
