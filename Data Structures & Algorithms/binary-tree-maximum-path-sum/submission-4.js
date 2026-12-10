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
    maxPathSum(root) {
       let maxSum = -Infinity
       function dfs(node){
         // base case
        if(!node) return 0

        let left = dfs(node.left)
        let right = dfs(node.right)

        // calc max possible current sum
        let sum = node.val + left + right
         
        // possibly update max sum
        maxSum = Math.max(maxSum,sum)

        // return max path to parent
        return Math.max(node.val+left,node.val+right,0)
       }

       // call dfs
       dfs(root)

       return maxSum
    }
}
