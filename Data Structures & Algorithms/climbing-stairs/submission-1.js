class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if(n === 1) return 1
        if(n === 2) return 2

        let firstPrev = 1
        let secondPrev = 2 

        for(let i=3;i<=n;i++){
            let curr = secondPrev+firstPrev
            
            firstPrev = secondPrev
            secondPrev = curr
        }

        return secondPrev
    }
}
