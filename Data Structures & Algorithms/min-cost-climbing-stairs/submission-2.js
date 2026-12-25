class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        // Since we can start from either index 0 or index 1, then the minimum cost to get to index 0 is cost[0], and the minimum cost to get to index 1 is cost[0]
        // The DP relationship is that, to get the min cost for a staircase, for each subsequent step i, take the cheaper of the previous two and add cost[i] to represent stepping onto i
        // Now we can build on these 2 known defaults to get the maximum cost to reach top of the staircase

        // assign length variable
        const n = cost.length

        // possible early exit
        if(n === 1) return cost[0]

        // defaults
        let prev1 = cost[0] 
        let prev2 = cost[1]

        // traverse rest of stairs
        for(let i=2;i<n;i++){
            // calculate cost to be on current staircase
            let curr = cost[i] + Math.min(prev1,prev2)

            // update prev pointers
            prev1 = prev2
            prev2 = curr
        }
        // The top is past cost.length - 1, so return the cheaper final landing spot
        return Math.min(prev1,prev2)
    }
}
