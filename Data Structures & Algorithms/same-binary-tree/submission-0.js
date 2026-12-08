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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        // The optimal approach is to use dfs. For each level compare nodes

        // first handle edge/base case
        if(!p && !q) return true
        if(!p || !q) return false
       
       return p.val === q.val && this.isSameTree(p.left,q.left) && this.isSameTree(p.right,q.right)
    }
}
