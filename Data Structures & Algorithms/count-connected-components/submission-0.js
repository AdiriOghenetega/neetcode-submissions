class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        // The logic is that, before joining nodes through edges , there are n components
        // For every 2 root nodes that are merged, 2 components become 1, so decement the component count
        // return the component count after merging the root of all edges
        // Lets Use Union-Find to solve this

        const parent = Array.from({length:n},(_,index)=>index) // at the start all nodes are parents of themselves
        let components = n

        const find = (node) => {
            // base case
            if(parent[node] === node) return node

            // Else compress and return root of node's parent recursively
            return parent[node] = find(parent[node])
        }

        const union = (edge) => {
            // find roots of nodes in edge
            let rootA = find(edge[0])
            let rootB = find(edge[1])
            
            // If there is a cycle, no need to merge, just return
            if(rootA === rootB) return

            // Else merge roots
            parent[rootA] = rootB

            // decrement components
            components--

            return
        }

        // for each edge in edges list, perform Union-Find
        for(let edge of edges){
            union(edge)
        }

        return components
    }
}
