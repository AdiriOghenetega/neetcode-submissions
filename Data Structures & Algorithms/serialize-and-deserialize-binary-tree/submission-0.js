/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        // Lets use dfs to get array of node vals and then stringify it with a separtor
        // first handle empty root
        if(!root) return ''
        // create queue
        let valArr = ''
        
       function dfs(node){
        if(node === null){
            valArr += 'null#'
            return
        }

        valArr += node.val.toString() + '#'

        dfs(node.left)
        dfs(node.right)
       }

       dfs(root)
    
        // stringify
        return valArr
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        // check if data is an empty string
        if(data === '') return null

        // split string
        const arr = data.split('#')

        let idx = 0
        
        // now lets build tree
        function build(){
            if(idx >= arr.length) return null
            // derive val
            let val = arr[idx]

             // increment index for left
            idx++
            // check val if it is null
            if(val === 'null' || val === "") return null
             
            // create new node
            let newNode = new TreeNode(Number(val))

            // append left child
            newNode.left = build()
           
           //append right child
            newNode.right = build()
           // return to parent
            return newNode
        }

        //call build
        return build()
    }
}
