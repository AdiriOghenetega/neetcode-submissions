class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        // We can use dynamic programming to solve this, because at a given position, we can build on the decode ways for the characters immediately before it and and 1 digit before it

        // First we have to handle edges cases where the string starts with '0'
        if(s[0] === '0') return 0

        // Now lets use prev pointers to navigate dp instead of keeping a dp array
        let prev1 = 1 // dp[0], empty string
        let prev2 = 1 // only one way to decode 1 character

        for(let i=1;i<s.length;i++){
            let curr = 0

            // if s[i] is not '0'
            if(s[i] !== '0'){
                curr += prev2
            }
           
            let twoDigits = Number(s.substring(i-1,i+1))
            
            if(twoDigits >= 10 && twoDigits <= 26){
                curr += prev1
            }
            
            // if the prefix cannot be decoded, exit 
            if(curr === 0) return 0

            // update prev pointers
            prev1 = prev2
            prev2 = curr
        }  

        return prev2
    }
}
