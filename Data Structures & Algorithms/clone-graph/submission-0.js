/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if(!node) return null

        const nodeMap = new Map()

        const dfs = (node) => {
            if(nodeMap.has(node)) return nodeMap.get(node)

            let newNode = new Node(node.val)

            nodeMap.set(node,newNode)

            for(let neighbor of node.neighbors){
                newNode.neighbors.push(dfs(neighbor))
            }

            return newNode
        }

        return dfs(node)
    }
}
