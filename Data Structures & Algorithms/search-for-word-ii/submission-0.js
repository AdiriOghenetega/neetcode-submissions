class Trie {
    constructor () {
        this.children = new Map()
        this.word = null
    }

    insert(word){
        let node = this
        for(let char of word){
            if(!node.children.has(char)) node.children.set(char,new Trie())
            node = node.children.get(char)
        }
        node.word = word
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
         // First lets create a Trie to store words
         const wordTrie = new Trie()

         for(let word of words){
            wordTrie.insert(word)
         }
         
         // initialize result array
         const res = []

         // assign length variables
         let rowLen = board.length
         let colLen = board[0].length

         // create dfs function to traverse choices
         const dfs = (row,col,node)=>{
            if(row < 0 || row >= rowLen || col < 0 || col >= colLen || board[row][col] === '#' || !node.children.has(board[row][col])) return


            // explore
            let nextNode = node.children.get(board[row][col])

            // check if we have found a word
            if(nextNode.word){
                res.push(nextNode.word)
                nextNode.word = null
            }

            let original = board[row][col]
            board[row][col] = '#'

            dfs(row-1,col,nextNode)
            dfs(row+1,col,nextNode)
            dfs(row,col-1,nextNode)
            dfs(row,col+1,nextNode)

            // bactrack
            board[row][col] = original

            // prune
            if(nextNode.children.size === 0) node.children.delete(board[row][col])

            return
         }

         for(let row=0;row<rowLen;row++){
            for(let col=0;col<colLen;col++){
                dfs(row,col,wordTrie)
            }
         }

         return res
    }
}
