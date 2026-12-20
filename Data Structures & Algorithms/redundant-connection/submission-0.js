class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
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
