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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        // The logic is that for each root in preorder(Root-Left-Right) array, we can determine it's left and right children by looking at the inorder(Left-Root-Right) array
        // It is impossible to determine the unique positions of the nodes in the tree with just the preorder array or just the inorder array, so if any of them is null, return null
        if(!preorder || !inorder) return null

        // For each root val in preorder array, for us to be able to find its index in the inorder array in constant time, we have to map the vals in inorder array to their corresponding indice
        const inorderMap = new Map()
        for(let i=0;i<inorder.length;i++){
            inorderMap.set(inorder[i],i)
        }
        
        // initialize preorder root index
        let preorderIdx = 0

        // Now lets create a dfs function that we can use to rebuild the tree
        // instead of slicing the inorder array to get slices to the left and to the right, lets use left and right pointers to indicate the range
        function dfs(left,right){
            
            // base case, check if range is valid
            if(left > right) return null
            if(inorder[left] === undefined || inorder[right] === undefined) return null

            //  derive preorder root val for current root, then increment the idx
            let rootVal = preorder[preorderIdx++]

            // create new node
            let node = new TreeNode(rootVal)
            
            // find position of rootVal in inorder array so we can rebuild children nodes
            let pos = inorderMap.get(rootVal)

            // rebuild children nodes
            node.left = dfs(left,pos-1)
            node.right = dfs(pos+1,right)

            return node
        }

        // call dfs
       return dfs(0,inorder.length-1)
    }
}
