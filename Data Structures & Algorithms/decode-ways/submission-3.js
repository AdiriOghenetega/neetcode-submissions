class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        // We can use dynamic programming to solve this, because at a given position, we can build on the decode ways for the characters immediately before it and and 1 digit before it

        // First we have to handle edges cases where the string starts with '0'
// Empty string or leading '0' cannot be decoded
  if (!s || s[0] === "0") return 0;

  let prev2 = 1; // ways to decode empty prefix (dp[0])
  let prev1 = 1; // ways to decode s[0..0] (since s[0] !== '0')

  for (let i = 1; i < s.length; i++) {
    let current = 0;

    // 1. Single-digit decode: s[i] must be '1'..'9'
    if (s[i] !== "0") {
      current += prev1;
    }

    // 2. Two-digit decode: s[i-1..i] must be in "10".."26"
    const twoDigit = Number(s.slice(i - 1, i + 1));
    if (twoDigit >= 10 && twoDigit <= 26) {
      current += prev2;
    }

    // Early exit: if neither split is valid, no suffix can recover
    if (current === 0) return 0;

    // Shift the sliding window forward
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
    }
}
