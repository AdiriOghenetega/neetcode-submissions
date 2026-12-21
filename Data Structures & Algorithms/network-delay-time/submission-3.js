class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times, n, k) {
        // The strategy is to use Dijkstra's algorithm to traverse nodes
        // Use adjacency list to map nodes to their neighbors
        // Use a distance array to track minimum distances/time to get to each node
        // Enqueue the first node k at distance 0
        // To make sure we can access the minimum possible time, use a minPriority queue and only enqueue node and update distance for a node with lesser distance than the distance recorded in the distance array. Also completely skip nodes that have higher distances than the one already recorded in the distance array(this is important to avaoid Time Limit Exceeded)
        // return Math.max of distance array if the max is lesser than infinity, else return -1

        // first build adjacency list. Take note that the nodes start from 1 to n, so the lengt should be n+1(n inclusive)
        const graph = Array.from({length:n+1},()=> [])

        for(let [u,v,t] of times){
            graph[u].push([v,t])
        }
        
        // Next lets build the distance array
        const dist = new Array(n+1).fill(Infinity)

        // make distance at the 0 index to be 0, because it is not included
        dist[0] = 0
        dist[k] = 0

        // initialize min priority queue and populate with k at distance 0
        const queue = new MinPriorityQueue(val=>val[1])
        queue.enqueue([k,0])

        while(!queue.isEmpty()){
            let [node,time] = queue.dequeue()
            if(dist[node] < time) continue // Optimization, to skip unnecessary traversals
            // enqueue neighbors
            for(let [v,t] of graph[node]){
                let newTime = time + t
                if(dist[v] > newTime){ // Optimization, to skip unnecessary traversals
                dist[v] = newTime
                queue.enqueue([v,newTime])
                }
            }
        }

        let maxDelay = 0

        for(let i=1;i<=n;i++){
            if(dist[i] === Infinity) return -1
            if(maxDelay < dist[i]) maxDelay = dist[i]
        }
       
        return maxDelay
    }
}
