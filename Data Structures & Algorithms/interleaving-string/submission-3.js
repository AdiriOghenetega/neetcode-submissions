class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1, s2, s3) {
        // Lets use dynamic programing to cache results for smaller subsets of s1,s2 and s3 while we build on it to get solutions for bigger substrings.
        // Take note, the dp positions represent all possible paths of interleaving

        // assign length variables
        let m = s1.length
        let n = s2.length

        // edge case
        if(m+n !== s3.length) return false

        // create DP(2D), prepopulate with false
        const dp = Array.from({length:m+1},()=> new Array(n+1).fill(false)) // +1 for empty string position
        dp[0][0] = true // interleaving for empty substring of s1 and s2 to get empty substring of s3 is possible

        // Lets handle empty s1 with all substrings of s2
        for(let col=1;col<=n;col++){
            if(s2[col-1] === s3[col-1]) dp[0][col] = dp[0][col-1]
        }

        // Lets handle empty s2 with all substrings of s1
        for(let row=1;row<=m;row++){
            if(s1[row-1] === s3[row-1]) dp[row][0] = dp[row-1][0]
        }
        
        // traverse rest of dp
        for(let row=1;row<=m;row++){
            for(let col=1;col<=n;col++){

                // compute s3 index
                let s3Index = row+col - 1
                
                // check if it is possible to interleave successfully at this position
                let useS1 = false
                let useS2 = false

                if(s1[row-1] === s3[s3Index]){
                    // then we interleave with the char from s1
                   useS1 = dp[row-1][col] // checking if the substring preceeding it is valid
                }

                if(s2[col-1] === s3[s3Index]){
                    // then we interleave with the char from s2
                    useS2 = dp[row][col-1]
                }

                // if either usage possibility is true, then dp at this position is updated to true
                dp[row][col] = useS1 || useS2
            }
        }
       
       return dp[m][n]
    }
}
