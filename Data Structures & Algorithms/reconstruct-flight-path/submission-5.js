class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets) {
       // Considering the last line of the problem statement, we can assume that the tickets graph has an eulerian path or circuit. This means that we can solve this using hierholzer's algorithm to visit all edges at most once, starting from JFK
       // The logic behind this algorithm is that we dfs down a node and only consider the node visited when all its targets are visited, afterwhich we backtrack to its parents
       // To ensure lexicographical order, we need to sort the value arrays in the adjacency list to be in descending order(so we can easily pop put the least)

       // Lets start by creating the adjacency list
       const list = new Map()

       for(const [from,to] of tickets){
        if(!list.has(from)) list.set(from,[])
        list.get(from).push(to)
       }

       // To satisfy lexicographical order
       for(let targets of list.values()){
        targets.sort((a,b) => a < b ? 1: a > b ? -1:0)
       }

       // Initialize route array
       const route = []

       // dfs helper
       const dfs = (source) => {
        // Get targets of source
        let targets = list.get(source)

        // dfs down children
        while(targets && targets.length > 0){
          dfs(targets.pop())
        }

        // push source to route array
        route.push(source)
       }

       // call dfs with startpoint
       dfs("JFK")
       
       // return reverse of route because we sorted the lists in the adjacency lists earlier in descending order
       return route.reverse()
    }
}
