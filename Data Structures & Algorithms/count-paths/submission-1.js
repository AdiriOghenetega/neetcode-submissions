class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {

        const dp = new Array(n).fill(1)

        for(let row=1;row<m;row++){
            let prev = dp[0]
            for(let col=1;col<n;col++){
                dp[col] = dp[col] + prev
                prev = dp[col]
            }
        }

        return dp[n-1]
    }
}
