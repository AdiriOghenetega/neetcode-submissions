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
        const dp = new Array(l2+1).fill(0)

        for(let col=1;col<=l2;col++){
            dp[col] = col
        }

        // traverse the rest of the dp
        for(let row=1;row<=l1;row++){
            let prev = dp[0]
            dp[0] = row
            for(let col=1;col<=l2;col++){
                let temp = dp[col]
                if(word1[row-1] === word2[col-1]){
                    dp[col] = prev
                }else{
                    dp[col] = 1 + Math.min(dp[col],dp[col-1],prev)
                }
                prev=temp
            }
        }
        
        return dp[l2]
    }
}
