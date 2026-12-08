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
     * @return {number}
     */
    maxDepth(root) {
        // handle edge case
        if(!root) return 0

        // lets use breath first search to traverse and count levels
        let levels = 0
        const queue = [root]
        let queueIdx = 0

        while(queueIdx < queue.length){
            let size = queue.length
            // increment levels count
            levels++
            // traverse queue for size
            for(let i=queueIdx;i<size;i++){
                let currNode = queue[queueIdx++]
                // check if currNode has children and add them to the queue for next level
                if(currNode.left) queue.push(currNode.left)
                if(currNode.right) queue.push(currNode.right)
            }
        }

        return levels
    }
}
