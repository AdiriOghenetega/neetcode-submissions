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
    goodNodes(root) {
        // The strategy is to traverse the down thr root with dfs whilst tracking the max number so far and a count of good nodes
        //  The root node is good by default because it has no parents
        // At each node check if the node is a good node and update max so far
        
        // Initialize count
        let count = 1 // because the root is already a good node
        
        // create recursuve function
        function traverse(node,max){

        // check if node is a good node
        if(node.val >= max){
            // increment count
            count++
            // update max
            max = Math.max(max,node.val)
        }

        // traverse downwards
        if(node.left) traverse(node.left,max)
        if(node.right) traverse(node.right,max)
        }

        // call recursive funciton
        if(root.left) traverse(root.left,root.val)
        if(root.right) traverse(root.right,root.val)

        return count
    }
}
