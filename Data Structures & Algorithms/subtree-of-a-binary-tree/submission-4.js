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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        // My intuition is to find a node in the parent that has the same value as the root of the subtree and run a same tree check
        // base case
       if(!root) return false
       // check if current root has the same val as subRoot
       if((root.val === subRoot.val) && this.isSameTree(root,subRoot)){
        return true
       }
       // traverse downwards
       return this.isSubtree(root.left,subRoot) || this.isSubtree(root.right,subRoot)
    }

    isSameTree(p,q){
        if(!p && !q) return true
        if(!p || !q) return false

        if(p.val !== q.val) return false

        return p.val === q.val && this.isSameTree(p.left,q.left) && this.isSameTree(p.right,q.right)
    }
}
