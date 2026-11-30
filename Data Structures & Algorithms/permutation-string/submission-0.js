class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        // first lets check that s1.length is not greater than s2.length
        // assign length variables
        const len1 = s1.length
        const len2 = s2.length
        if(len1 > len2) return false

        // Lets us counter arrays to track char frequencies between a fixed s1 counter and a len1 window of s2
        // lets create the counter array
        const counter1 = new Array(26).fill(0)
        const counter2 = new Array(26).fill(0)
      
        // derive charCode at begining of lower case alphabets
        const a = 'a'.charCodeAt(0)

        // Lets populate counter1 with s1 and counter2 with the first len1 length of s2
        for(let i=0;i<len1;i++){
            counter1[s1.charCodeAt(i) - a]++
            counter2[s2.charCodeAt(i) - a]++
        }
       
        // create a custom helper function to check if counters are matched
        const isMatched = ()=>{
            for(let i=0;i<26;i++){
                if(counter1[i] !== counter2[i]) return false
            }
            return true
        }
        
        // now lets check if s1 is a match with the first len1 length of s2
        if(isMatched()) return true

        // now traverse the rest of s2
        for(let fast=len1;fast<len2;fast++){
            // remove last char from counter2 freq and record new char to counter2
            counter2[s2.charCodeAt(fast) - a]++
            counter2[s2.charCodeAt(fast-len1) - a]--
            
            // check if it matched
            if(isMatched()) return true
        }

        return false
    }
}
