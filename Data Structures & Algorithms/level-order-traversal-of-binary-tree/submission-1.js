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

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root) {
        // handle edge case
        if(!root) return []
        // initialize result array
        const res = []
        // initialize bfs queue
        const queue = [root]
        // initialize queue index
        let idx = 0
        // traverse levels
        while(idx < queue.length){
            // store size ref
            let size = queue.length
            // initialize level array
            let nodeList = []
            for(let i=idx;i<size;i++){
                // store current node ref
                let node = queue[idx++]
                // push to level list
                nodeList.push(node.val)
                // enqueue children
                if(node.left) queue.push(node.left)
                if(node.right) queue.push(node.right)
            }
                // push level list to global res list
                res.push(nodeList)
        }

        return res
    }
}
