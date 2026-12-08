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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        // make sure p is smallest
        if(p.val > q.val) return this.lowestCommonAncestor(root,q,p)
        function traverse(node){
            if(node.val > p.val && node.val > q.val){
                return traverse(node.left)
            }else if(node.val < p.val && node.val < q.val){
               return traverse(node.right)
            }else{
                return node
            }
        }
        return traverse(root)
    }
}
