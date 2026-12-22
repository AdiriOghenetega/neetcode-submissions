class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets) {
        // My intuition is to first build an adjacency list, and dfs down starting from the JFK node
        // The base case will be when length of result array is equal to tickets.length + 1(+1 because the origin node is counted(JFK))
        // Also if we get to a node that has no targets and we haven't yet reached our base case, we can return false so the source of that node can be backtracked and another path chosen
        // I intend to use an hash map + a sorted array to build the adjacency list to satisfy the condition that a lexicographically smallest path is returned

         // First build the adjacency list
        const map = new Map()

        // sort tickets to achieve lexicographical order
        tickets.sort()

        for(const [src,trg] of tickets){
            if(!map.has(src)) map.set(src,[])
            map.get(src).push(trg)
        }
       
        // Initialize result array
        const res = ["JFK"]

        // create dfs helper
        const dfs = (node) => {
            // base case
            if(res.length === (tickets.length + 1)) return true // indicating that we have found the route

            // check if this path is a dead end
            if(!map.has(node)) return false
            
            // list of target for node
            let list = map.get(node)
            // Now lets explore the current source's targets
            for(let trg of list){
                // remove target from source list
                let currTrg = list.shift()
                // push trg to res array
                res.push(currTrg)
                // explore path with target
                if(dfs(currTrg)) return true
                // Else backtrack
                list.push(res.pop())
            }
            // return false if no true dfs path was found
            return false
        }

        // call dfs with startpoint
        dfs("JFK")

        return res
    }
}
