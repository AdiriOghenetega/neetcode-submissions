class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) {

        // assign length variables
        const m = text1.length
        const n = text2.length

        const dp = Array.from({length:m+1},()=> new Array(n+1).fill(0))

        for(let row = 1;row<=m;row++){
            for(let col = 1;col<=n;col++){
                if(text1[row-1] === text2[col-1]){
                    dp[row][col] = dp[row-1][col-1] + 1
                }else{
                    dp[row][col] = Math.max(dp[row-1][col],dp[row][col-1])
                }
            }
        }
        
        return dp[m][n]
    }
}
