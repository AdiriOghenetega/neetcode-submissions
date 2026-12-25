class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n, flights, src, dst, k) {
        // Lets use Bellman-Ford Snapshot isolation
        // The Logic is to chose flights k+1 times, and for each time, we explore choosing all possible flights while updating a bestPrice array
        // Bellman-Ford snapshot isolation allows us to compare and update best price for previous k step with current k step

        let bestPrice = new Array(n).fill(Infinity)
        bestPrice[src] = 0 // 0 cost to get to src

        // traverse k stops
        for(let i=0;i<=k;i++){
            // get a current copy of bestPrice that we can update in this k step
            let copy = bestPrice.slice()

                // For pruning purposes, lets add an update checker. Because if we run a step and no update is performed, it means there is no need to traverse down futher
                let updated = false

            for(let [from,to,cost] of flights){
                // skip sources that currently have bestPrice as Infinity, we can't take flights from them yet
                if(bestPrice[from] === Infinity) continue

                // calculate updated price
                let newPrice = bestPrice[from] + cost


                // check if updated price is lesser than the current recorded price
                if(newPrice < copy[to]){
                    // update price in the copy
                    copy[to] = newPrice

                    // update updated checker
                    updated = true
                }
            }

            // if not updated, break
            if(!updated) break

            // update bestPrice
            bestPrice = copy
        }

        return bestPrice[dst] === Infinity ? -1:bestPrice[dst]
    }
}
