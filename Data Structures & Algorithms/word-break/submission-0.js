class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        // The strategy is to treat every position i(including position s.length) in the s string as the position immediately outside a possible valid segment. At each position we traverse backwards for at most i-maxWordInDict length(to prevent unneccessary traversals). while we traverse backwards we check that the given substrings of s from a given backward position to i(i not included) is in the dictionary and there is a valid substring immediately before it in the dp array. We can use a DP array to track the validity at each position and eventually return validity at s.length position. Take note, for validity we check the dp array, not the string
        // assign length variable
        const n = s.length

        // Create a set of wordDict so we can check words present, in constant time
        const wordSet = new Set(wordDict)

        // For pruning purposes, to make sure we avoid unnecessary traversals, lets store the length of the longest word in the dictionary and for any traversal window longer than it, we know to break
        let maxWordLen = 0
        for(let word of wordDict){
            if(word.length > maxWordLen) maxWordLen = word.length
        }

        // Create dp array to store segment validity at given indexes of the s string
        const dp = new Array(n+1).fill(false) // n+1 because we are setting an empty string as index 0, so the main s starts at index 1

        // At dp[0] we can set the validity to true. dp[0] = true is a base-case sentinel that represents the empty prefix "", meaning "you need zero dictionary words to form zero characters."
        dp[0] = true

        // Now lets traverse the string
        for(let i=1;i<=n;i++){
           
            // for each ith position we will have to traverse backwords while we compare the substrings from the backward position to i, with the wordSect to check for word availability. 
            // If we get to a position where the substring is a valid word in the dictionary and the position immediately behind it is the end of a previous valid substring, then we can mark the ith position as valid
            // To make sure we don't traverse backwards unneccessarily, lets only traverse the length of the max word in the dict
            let maxBack = Math.max(0,i-maxWordLen) // the 0 is for cases where i-maxWordLen is lesser than 0, at which point we just use 0 as the max backward postion we can visit
            // now lets traverse backwards
            for(let j=i-1;j>=maxBack;j--){
                if(dp[j] && wordSet.has(s.slice(j,i))){ // j in dp is i-1 by default, so the previous true should be at dp[j]
                    dp[i] = true
                    break // no need to traverse further, we already have proof that at index i, there is a valid segment
                }
            }
        }
        
        return dp[n]
    }
}
