class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let totalOranges = 0

        let rowLen = grid.length
        let colLen = grid[0].length

        const queue = []

        for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                let val = grid[row][col]
                if(val !== 0) totalOranges++
                if(val === 2) queue.push([row,col])
            }
        }

        if(totalOranges === 0) return 0
        if(totalOranges > 0 && queue.length === 0) return -1

        let index = 0
        let time = 0
        const directions = [[-1,0],[1,0],[0,-1],[0,1]]

        while(index < queue.length){
            let size = queue.length
            let rotted = false

            for(let i=index;i<size;i++){
                let [row,col] = queue[index++]

                for(let [r,c] of directions){
                    let newRow = row + r
                    let newCol = col + c

                    if(newRow < 0 || newRow >= rowLen || newCol < 0 || newCol >= colLen || grid[newRow][newCol] !== 1) continue

                    grid[newRow][newCol] = 2
                    rotted = true

                    queue.push([newRow,newCol])
                }
            }
            if(rotted) time++
        }

        return queue.length === totalOranges ? time : -1
    }
}
