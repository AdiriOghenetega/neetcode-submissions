class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        // Lets use a sliding window to solve this
        // create map to store character frequency
        const map = new Map()
        // create variable to track char with max frequency
        let maxFreq = 0

        // now lets use a sliding window to traverse s
        // initialize max length
        let maxLen = 0
        // assign pointers
        let slow = 0
        let fast = slow
        // traverse s
        while(fast<s.length){
            // record/update char at fast to map
            map.set(s[fast],(map.get(s[fast]) || 0) + 1)
           
            // track maxFreq
            maxFreq = Math.max(maxFreq,map.get(s[fast]))
            
            // check if the window is not valid after adding this new position and shrink until it becomes valid
            // the window is valid if the window length minus maxFreq is lesser than or equal to k
            while((slow <= fast) && (((fast - slow + 1) - maxFreq) > k)){
                // decrement freq of s[slow] in the map
                map.set(s[slow],map.get(s[slow]) - 1)
                // shrink window
                slow++
            }
            // update maxLen once the window becomes valid
            maxLen = Math.max(maxLen,fast - slow + 1)
          
            // expand window
            fast++
        }

        return maxLen
    }
}