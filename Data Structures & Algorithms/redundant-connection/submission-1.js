class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        // Logic :  A tree on n nodes has n - 1 edges and no cycles. Adding the n-th edge introduces exactly one cycle. As you union edges one by one, every non-redundant edge joins two previously separate components. The moment you encounter an edge [u, v] where find(u) === find(v), a path between u and v already exists—so [u, v] completes the cycle.
        const parent = Array.from({length:edges.length+1},(_,i)=>i)

        const find = (node) => {
         if(parent[node] === node) return node

         return parent[node] = find(parent[node])
        }

        const union = (edge) => {
            let rootA = find(edge[0])
            let rootB = find(edge[1])

            if(rootA === rootB) return edge

            parent[rootA] = rootB

            return null
        }

        for(let edge of edges){
            if(union(edge)) return edge
        }

        return null
    }
}
