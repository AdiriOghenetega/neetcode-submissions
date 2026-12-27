class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        const n = s.length

        let count = 0

        for(let i=0;i<n;i++){
            let count1 = this.computeCount(s,i,i)
            let count2 = this.computeCount(s,i,i+1)
           
           count += count1 + count2
        }

        return count
    }

    computeCount (s,left,right) {
        let count = 0

        while((left >= 0) && (right < s.length) && (s[left] === s[right])){
            left--
            right++
            count++
        }

        return count
    }
}
