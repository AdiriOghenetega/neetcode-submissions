class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
       // Strategy: iterate through the s string and at each point, assume it's the center of a valid palindrome
    // At each point there are two possible center options we need to explore, option 1 = odd palindrome length, option 2 = even palindrome length. we will chose the one with the largest palindrome len
    // At each center, assign left and right pointers and traverse in opposite directions while the chars at left and right are the same, and both left and right are within the boundaries of the string
    // track max len and start point of max len across string traversals
    // derive string length
    const n = s.length
    // initialize trackers
    let maxLen = 0
    let start = 0
    // iterate through string
    for (let i = 0; i < n; i++) {
        // length option 1, left and right pointers will point at same char(this is true for odd length palindromes)
        const len1 = this.computeLength(s, i, i)
        // length option 2, left and right pointers point at i and i+1 char(this is true for even length palindromes)
        const len2 = this.computeLength(s, i, i + 1)
        // max length at this point will be the max of both options
        const max = Math.max(len1, len2)
        // now lets compare max with global maxLen tracker and update maxLen and start point if current max is greater than global max len
        if (max > maxLen) {
            maxLen = max
            start = i - Math.floor((max-1) / 2)
        }
    }

    return s.substring(start,start+maxLen)
    }

    computeLength(s,left,right) {
       const n = s.length
    // traverse left and right outwards if the conditions allow
    while (left >= 0 && right < n && s[left] === s[right]) {
        left--
        right++
    }
    // compute and return distance from left to right
    return right - left - 1 // -1 because right or left went out of bounds for the while loop to end
    }
}
