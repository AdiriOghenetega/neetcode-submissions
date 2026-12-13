class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const rowLen = board.length
        const colLen = board[0].length

        function dfs(row,col,i){
            // base case
            if(row < 0 || row >= rowLen || col < 0 || col >= colLen || board[row][col] !== word[i] || board[row][col] === '#') return false

            if(i === word.length-1) return true

            let original = board[row][col]
            board[row][col] = '#'

            let up = dfs(row-1,col,i+1)
            let down = dfs(row+1,col,i+1)
            let left = dfs(row,col-1,i+1)
            let right = dfs(row,col+1,i+1)

            board[row][col] = original

            return up || down || left || right
        }

        for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                if(board[row][col] !== word[0])continue
                if(dfs(row,col,0)) return true
            }
        }

        return false
    }
}
