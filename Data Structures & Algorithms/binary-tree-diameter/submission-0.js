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
    diameterOfBinaryTree(root) {
        let diameter = 0
        function traverse(node){
            // base case
            if(!node) return 0
            
            // calc diameter at this root
            let left = traverse(node.left)
            let right = traverse(node.right)
            let dm = 1 + left + right
            // compare with global diameter
            diameter = Math.max(diameter,dm)

           // return max of its children added to itself to the parent
           return 1 + Math.max(left,right)
        }
        // call helper function
        traverse(root)
        return diameter - 1
    }
}
