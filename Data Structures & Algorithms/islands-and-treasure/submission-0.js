class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
       // The strategy is to bfs traverse from the treasure chests to the land cells while tracking distance

       // first lets find the position of the treasure chests and enqueue them for bfs traversal
       const queue = []

       let rowLen = grid.length
       let colLen = grid[0].length

       for(let row=0;row<rowLen;row++){
        for(let col=0;col<colLen;col++){
            if(grid[row][col] === 0) queue.push([row,col,0]) // distance startpoint
        }
       }
       
       // initialize directions
       const directions = [[-1,0],[1,0],[0,-1],[0,1]]
       
       // initialize queue index
       let index = 0
    
       // traverse bfs
       while(index < queue.length){
        // store size
        let size = queue.length

        for(let i=index;i<size;i++){
            let [row,col,dist] = queue[index++]
            
            // explore children
            for(let [r,c] of directions){
               let newRow = r + row
               let newCol = c + col

               // check if new position is valid
               if(newRow < 0 || newRow >= rowLen || newCol < 0 || newCol >= colLen || grid[newRow][newCol] !== 2147483647) continue

               // update value of land and enqueue
               grid[newRow][newCol] = dist + 1

               queue.push([newRow,newCol,dist+1])
            }
        }
       }
    }
}
