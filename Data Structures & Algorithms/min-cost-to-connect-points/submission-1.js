class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        // Lets use Prim's algorithm with a min heap
        // We have to keep track of number of nodes, number of edges visited, visitedCount, mininmun distance/cost to get to each node and total cost.
        // The logic is that, from each node, we visit all other unvisited nodes and enqueue them together with the cost to get to them
        // We will start at node 0 at cost 0, and consequently we will pop the node with the least cost from the minHeap

        // Initialize variables
        const n = points.length
        let visited = new Array(n).fill(false)
        const minCost = new Array(n).fill(Infinity)
        minCost[0] = 0 // takes 0 cost to get to startpoint
        let visitedCount = 0
        let totalCost = 0 

        // Initialize heap and populate with start point
        const edges = new MinPriorityQueue(val=>val[1])
        edges.enqueue([0,0])

        while(visitedCount < n){
            // pop top of queue
            let [node,cost] = edges.dequeue()

            // check if node is node is already visited
            if(visited[node]) continue

            // update visited count, total cost and visited array
            visited[node] = true
            visitedCount++
            totalCost += cost

            // compute and enqueue cost to reach all other nodes
            for(let i=0;i<n;i++){
                // check if node at i is already visited
                if(visited[i]) continue

                // calc cost
                let derivedCost = Math.abs(points[node][0] - points[i][0]) + Math.abs(points[node][1] - points[i][1])
                // check that derivedCost is lesser than current recorded cost to get to node i
                if(derivedCost > minCost[i]) continue
                // enqueue
                edges.enqueue([i,derivedCost])
            }
        }

        return totalCost
    }
}
