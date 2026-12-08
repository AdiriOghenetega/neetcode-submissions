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
    isBalanced(root) {
       // The strategy is to find the left and right children heights at each root and check if the diff is in-balanced(greater than 1)
       // If we find an imbalance, we return -1 upwards to signify
       // Each root can either be part of height calculation for a parent or be the parent itself
       // handle edge case
       if(!root) return true

       // create recursuve helper
       function traverse(node){
        // base case
        if(!node) return 0

        // traverse downwards
        let left = traverse(node.left)
        let right = traverse(node.right)

        // check if an imbalance was found downwards
        if(left === -1 || right === -1) return -1

        // check for imbalance within this node itself
        let diff = Math.abs(right-left)
        if(diff > 1) return - 1

        // return height upwards
        return 1 + Math.max(left,right)
       }

       // call
       return traverse(root) !== -1
    }
}
