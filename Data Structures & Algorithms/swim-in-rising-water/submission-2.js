class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid) {
        // The strategy is to find a path with the mininum max elevation needed to traverse from origin(0,0) to end(n-1,n-1)
        // The max elevation along a path can be considered the minimum amount of time required to traverse the path because at time t === maxElevation all other elevattion levels along the path will be able to flow through the max elevation
        // We need to keep track of the max elevation so far as we traverse from origin , and to make sure we are traversing the path of minimum obstruction, we need to use a min priority queue
        // We also need to track visited nodes
        // To optimize traversals, we can track bestTime and only enqueue when a lesser time is found for a given position
        // When we arrive at the end positon, return max elevation

        // assign length variable
        const n = grid.length

        // build visited array
        const visited = Array.from({length:n},()=> new Array(n).fill(false))

        // build best time tracker to use for pruning/optimization
        const bestTime = Array.from({length:n},()=> new Array(n).fill(Infinity))

        // update best time at origin
        bestTime[0][0] = grid[0][0]

        // Initialize priority queue
        const queue = new MinPriorityQueue(val=>val[0])

        // enqueue origin(0,0) as the max elevation so far 
        queue.enqueue([grid[0][0],0,0])

        // predefine traversal directions
        const directions = [[-1,0],[1,0],[0,-1],[0,1]]

        // traverse
        while(!queue.isEmpty()){
            let [max,row,col] = queue.dequeue()

            // check if position has already been visited
            if(visited[row][col]) continue

            // mark as visited
            visited[row][col] = true

            // check if current position is end
            if((row === n-1) && (col === n-1)) return max

            // traverse neighbors
            for(let [r,c] of directions){
               let nr = row + r
               let nc = col + c

               if(nr < 0 || nr >= n || nc < 0 || nc >= n || visited[nr][nc]) continue

               // update max elevation so far
            let currMax = Math.max(max,grid[nr][nc])

            if(currMax < bestTime[nr][nc]){
                // update best time
                bestTime[nr][nc] = currMax
                // enqueue
               queue.enqueue([currMax,nr,nc])
            }
            }
        }
        return -1 
    }
}
