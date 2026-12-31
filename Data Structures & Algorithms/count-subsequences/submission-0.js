class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s, t) {
        // assign length variables
        let sLen = s.length
        let tLen = t.length

        // if target is lesser than source, there cannot be a subsequence of t in source
        if(tLen > sLen) return 0
        
        // create 2D dp
        const dp = Array.from({length:sLen+1},()=> new Array(tLen+1).fill(0)) 
        
        // when the target is an empty string
        for(let row=0;row<=sLen;row++){
            dp[row][0] = 1
        }
         
         // when the source is an empty string, there is no way to get target from it, so 0 along that line
         // Now lets traverse the rest of the dp
        for(let row=1;row<=sLen;row++){
            for(let col=1;col<=tLen;col++){
                // At each position, the number of ways from the previous s substring can be said to be carried over
                dp[row][col] = dp[row-1][col]

                // Now if the char at both s and t are the same, we extend an existing subsequence ways count
                if(s[row-1] === t[col-1]) dp[row][col] += dp[row-1][col-1]
            }
        }
         
        return dp[sLen][tLen]
    }
}
