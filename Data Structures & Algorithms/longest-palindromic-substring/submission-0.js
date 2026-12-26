class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
       const n = s.length

       let maxLen = 0
       let start = 0

       for(let i=0;i<n;i++){
        let len1 = this.computeLength(s,i,i)
        let len2 = this.computeLength(s,i,i+1)
        
        let max = Math.max(len1,len2)

        if(max > maxLen){
            maxLen = max
            start = i - Math.floor((max-1)/2)
        }
       }
      
       return s.substring(start,maxLen+start)
    }

    computeLength(s,left,right) {
        
        while((left >= 0) && (right < s.length) && (s[left] === s[right])){
            left--
            right++
        }

        return right - left - 1
    }
}
