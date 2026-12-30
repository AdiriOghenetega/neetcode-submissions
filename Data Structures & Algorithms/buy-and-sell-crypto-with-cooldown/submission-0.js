class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // The strategy is to track heldCash(cash balance after buying stock),soldCash(cash balance after selling stock) and restCash(max possible cash balance at cooldown) at each ith day. At the end we want the max of restCash and soldCash

        // Lets start by initializing the states
        let held = -prices[0] // at day 0, we start by buying at day 0
        let sold = 0 // not sold yet
        let rest = 0 // no cooldown yet

        // Now lets traverse the days in prices starting at day 1
        for(let i=1;i<prices.length;i++){
            let price = prices[i]

            // record a snapshot of the running state because we need it to compute state for this day
            let prevHeld = held
            let prevSold = sold
            let prevRest = rest

            // compute new states
            held = Math.max(prevHeld,prevRest-price) // explore 2 possible options to update this state. To either retain the existing held cash(don't buy stock), or buy stock
            sold = prevHeld + price // only possible option to update this state(selling stock)
            rest = Math.max(prevRest,prevSold) // either continue with the running restCash state or update it with the previous sold state if the previous sold state is higher
        }

        return Math.max(sold,rest) // return the running rest cash balance or the balance after a recent sell
    }
}
