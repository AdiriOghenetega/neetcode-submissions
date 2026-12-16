class WordDictionary {
    constructor() {
        this.children = new Map()
        this.word = false
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let node = this

        for(let char of word){
            if(!node.children.has(char)) node.children.set(char,new WordDictionary())
            node = node.children.get(char)
        }

        node.word = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
       function dfs(node,index){
        // edge case
        if(!node) return false
        // base case
        if(index === word.length) return node.word

        // derive char and handle cases where char is '.'
        let char = word[index]

        if(char === '.'){
            // explore chosing all children of node
            for(const child of node.children.values()){
                if(dfs(child,index+1)) return true
            }
            return false
        }

        // for non empty chars, perform check regularly
        return node.children.has(char) ? dfs(node.children.get(char),index+1):false
       }

       return dfs(this,0)
    }
}
