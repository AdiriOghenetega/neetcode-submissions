class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
        if(edges.length !== (n - 1)) return false

        const parent = Array.from({length:n}, (_,index) => index)
       
        const find = (node) => {
            //base case
            if(parent[node] === node) return node

            // compress path
            parent[node] = find(parent[node])

            return parent[node]
        }

        const union = (edge) => {
            let rootA = find(edge[0])
            let rootB = find(edge[1])

            if(rootA === rootB) return false

            // merge
            parent[rootA] = rootB
           
            return true
        }

        for(let edge of edges){
            if(!union(edge)) return false
        }

        return true
    }
}
