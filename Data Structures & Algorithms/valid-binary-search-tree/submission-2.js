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
     * @return {boolean}
     */
    isValidBST(root) {
        // The strategy is that at each node check that its val is lesser than its smallest parent to the right and greater than its greatest parent to the left
        // create recursive function
        function traverse(node,min,max){
            // base case
            if(!node) return true
            // check validity
            if(node.val >= min || node.val <= max) return false
            // traverse downwards
            return traverse(node.left,node.val,max) && traverse(node.right,min,node.val)
        }

        return traverse(root,Infinity,-Infinity)
    }
}
