class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s, t) {
        // The bottomline is to treat t as target string and s as source string. 
        // At each position, the number of ways from the previous s substring can be said to be carried over, then if the char at both s and t are the same, we extend an existing subsequence ways count
        // assign length variables
        let sLen = s.length
        let tLen = t.length

        // if target is lesser than source, there cannot be a subsequence of t in source
        if(tLen > sLen) return 0
        
        // create 1D dp
        const dp = new Array(tLen+1).fill(0)

        dp[0] = 1 // empty target with empty source
         
         // when the source is an empty string, there is no way to get target from it, so 0 along that line
         // Now lets traverse the rest of the dp
        for(let row=1;row<=sLen;row++){
            // because we need to be able to access the existing/running subsequence, we should traverse from the back of the target
            // we should also start from a target position that is not greater than the current source position
            let startPos = Math.min(tLen,row)
            for(let col=startPos;col >= 1;col--){
                // The dp is already carry computation from the previous substring of s,so no need to carry it over
                // Now if the char at both s and t are the same, we extend an existing subsequence ways count
                if(s[row-1] === t[col-1]) dp[col] += dp[col-1]
            }
        }
         
        return dp[tLen]
    }
}
