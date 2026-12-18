class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        // The strategy is to do a reverse bfs
        // Instead of traversing from a cell to the corresponding neighbors or oceans, lets traverse from the oceans(cells at boundary that flows to oceans by default) to the cells within
        // We will traverse in pacific set and atlantic set, then compare to find cordinates that are present in both

        // assign length variables
        let rowLen = heights.length
        let colLen = heights[0].length

        // initialize sets
        const atSet = new Map()
        const paSet = new Map()

        for(let col=0;col<colLen;col++){
            let keyPa = `0-${col}`
            let keyAt = `${rowLen-1}-${col}`
            paSet.set(keyPa,[0,col])
            atSet.set(keyAt,[rowLen-1,col])
        }
        for(let row=0;row<rowLen;row++){
            let keyPa = `${row}-0`
            let keyAt = `${row}-${colLen-1}`
            paSet.set(keyPa,[row,0])
            atSet.set(keyAt,[row,colLen-1])
        }
         
        // precompute directions
        const directions = [[-1,0],[1,0],[0,-1],[0,1]]
           
        for(let [row,col] of paSet.values()){
            let val = heights[row][col]
            // find neighbors that are greater than or equal to value
            for(let [r,c] of directions){
                let nr = row + r
                let nc = col + c
                let key = `${nr}-${nc}`

                if(nr < 0 || nr >= rowLen || nc < 0 || nc >= colLen || paSet.has(key) || val > heights[nr][nc]) continue
                paSet.set(key,[nr,nc])
            }
        }

        for(let [row,col] of atSet.values()){
            let val = heights[row][col]
            // find neighbors that are greater than or equal to value
            for(let [r,c] of directions){
                let nr = row + r
                let nc = col + c
                let key = `${nr}-${nc}`

                if(nr < 0 || nr >= rowLen || nc < 0 || nc >= colLen || atSet.has(key) || val > heights[nr][nc]) continue
                atSet.set(key,[nr,nc])
            }
        }
      
        // now lets check for cordinates that are present in both sets
        const res = []

        for(let key of atSet.keys()){
            if(paSet.has(key)) res.push(atSet.get(key))
        }

        return res
    }
}
