class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        // Strategy : iterate through string s, and at each position, assume the position as center and iteratively compute the amount of palindromes from that center
    // At each point, there are two ways to assume its a center. the sum of the count from both ways makes up the total count for that position
    // derive length
    const n = s.length
    // initialize total number of palindromic substrings across string s
    let resCount = 0
    // iterate through s
    for (let i = 0; i < n; i++) {
        // first path
        const count1 = this.computeCount(s, i, i)
        // second path
        const count2 = this.computeCount(s, i, i + 1)
        // update resCount
        resCount += count1 + count2
    }

    return resCount
    }

    computeCount (s,left,right) {
        const n = s.length
    // initialize count
    let count = 0
    // while the conditions allow, traverse outward from center and increment count
    while (left >= 0 && right < n && s[left] === s[right]) {
        left--
        right++
        count++
    }
  // total possible pallindromes for this path
    return count
    }
}
