class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1, word2) {
        // assign length variable
        let l1 = word1.length
        let l2 = word2.length

        // create dp
        const dp = Array.from({length:l1+1},()=> new Array(l2+1).fill(0))

        for(let col=1;col<=l2;col++){
            dp[0][col] = 1 + dp[0][col-1]
        }

        for(let row=1;row<=l1;row++){
            dp[row][0] = 1 + dp[row-1][0]
        }

        // traverse the rest of the dp
        for(let row=1;row<=l1;row++){
            for(let col=1;col<=l2;col++){
                if(word1[row-1] === word2[col-1]){
                    dp[row][col] = dp[row-1][col-1]
                }else{
                    dp[row][col] = 1 + Math.min(dp[row-1][col],dp[row][col-1],dp[row-1][col-1])
                }
            }
        }
        
        return dp[l1][l2]
    }
}
