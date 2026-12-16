class PrefixTree {
    constructor() {
        this.children = new Map()
        this.word = false
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this

        for(let char of word){
            if(!node.children.has(char)) node.children.set(char,new PrefixTree())
            node = node.children.get(char)
        }

        node.word = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this

        for(let char of word){
            if(!node.children.has(char)) return false
            node = node.children.get(char)
        }

        return node.word
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this

        for(let char of prefix){
            if(!node.children.has(char)) return false
            node = node.children.get(char)
        }

        return true
    }
}
