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
       const traverse = (node)=>{
        if(!node) return false

        // traverse downwards
        let left = traverse(node.left)
        let right = traverse(node.right)

        // check if a subtree has been found downwards
        if(left || right) return true

        // check if node is same as root of subtree
        if(node.val === subRoot.val){
            // check if it is a subtree
            return this.isSameTree(node,subRoot)
        }

        return false
       }
       return traverse(root)
    }

    isSameTree(p,q){
        if(!p && !q) return true
        if(!p || !q) return false

        return p.val === q.val && this.isSameTree(p.left,q.left) && this.isSameTree(p.right,q.right)
    }
}
