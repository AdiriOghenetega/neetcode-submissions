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
     * @return {number[]}
     */
    rightSideView(root) {
        //  The strategy is to use bfs and at each level return the last value in the queue
        // handle edge case
        if(!root) return []

        // initialize res array
        const res = []

        // initialize queue and queue index
        const queue = [root]
        let idx = 0

        // traverse levels
        while(idx < queue.length){
            // store size
            let size = queue.length

            // push node at end of level queue
            res.push(queue[size-1].val)

            // enqueue children
            for(let i=idx;i<size;i++){
                // current node
                let node = queue[idx++]

                if(node.left) queue.push(node.left)
                if(node.right) queue.push(node.right)
            }
        }

        return res
    }
}
