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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let count = k
        let kth;
        function traverse(node){
            if(!node) return

            traverse(node.left)
            if(count === 0) return
            count--
            if(count === 0){
                kth = node
                return
            }
            traverse(node.right)
            return
        }

        traverse(root)
        return kth.val
    }
}
