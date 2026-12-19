class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
       // The strategy is to first check for '0' cells along the boundaries and bfs traverse to all reachable '0' cells and make them uncapturable(by changing them to '#' temporarily).
       // Then we traverse the entire board, change all '0' left to 'X' and then the '#' back to '0'

       // assign length variables
       const rowLen = board.length
       const colLen = board[0].length

       // initialize bfs queue, and append all '0' cell positions at the boundaries
       const queue = []

       // mark position as uncapturable as soon as you enqueue it because the same unvisited "O" neighbor can be adjacent to multiple queued cells, it can get pushed into queue multiple times before it's popped—which can cause duplicate work

       for(let col=0;col<colLen;col++){
        if(board[0][col] === "O"){
            board[0][col] = "#"
            queue.push([0,col])
        }
        if(board[rowLen-1][col] === "O"){
            board[rowLen-1][col] = "#"
            queue.push([rowLen-1,col])
        }
       }

       for(let row=0;row<rowLen;row++){
        if(board[row][0] === "O"){
            board[row][0] = "#"
            queue.push([row,0])
        }
        if(board[row][colLen-1] === "O"){
            board[row][colLen-1] = "#"
            queue.push([row,colLen-1])
        }
       }

       // initialize head/index
       let index = 0

       // predefine directions
       const directions = [[-1,0],[1,0],[0,-1],[0,1]]

       while(index < queue.length){
            // current position
            let [row,col] = queue[index++]

            // traverse neighbors
            for(let [r,c] of directions){
                let nr = row + r
                let nc = col + c

                // check if neighbor can/should be added to queue
               if(nr < 0 || nr >= rowLen || nc < 0 || nc >= colLen || board[nr][nc] !== "O") continue

               queue.push([nr,nc])

               // mark current position as untouchable
               board[nr][nc] = "#"
            }
       }

       // Now lets traverse all cells in the board, change all "O" to "X", and change all "#" to "O"
       for(let row=0;row<rowLen;row++){
        for(let col = 0;col<colLen;col++){
            let val = board[row][col]

            if(val === "O"){
                board[row][col] = "X"
            }else if(val === "#"){
                board[row][col] = "O"
            }
        }
       }

    }
}