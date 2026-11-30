class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        // assign length variables
        const lenS = s.length
        const lenT = t.length
        // handle edge case
        if(lenT > lenS) return ""

        // The strategy is to use a sliding window to traverse string s, expand the window until all char in t(duplicates included) are present in the window, then shrink it while the window remains valid
        // Lets use a hash map to track chars and their frequencies in the t string and a given s window

        const mapT = new Map()
        const mapS = new Map()

        // now lets populate mapT because it will remain fixed
        for(let i=0;i<lenT;i++){
            mapT.set(t[i],(mapT.get(t[i]) || 0) + 1)
        }
      
        // assign pointers and trackers
        let slow = 0 
        let minLeft = 0
        let minRight = 0
        let minLen = Infinity
        let found = 0

        // traverse string s
        for(let fast=0;fast<lenS;fast++){
            // add s[fast] to mapS
            mapS.set(s[fast],(mapS.get(s[fast]) || 0)+1)
            // check if s[fast] is present in t
            if(mapT.has(s[fast]) && (mapT.get(s[fast]) === mapS.get(s[fast]))) found++
            // check if window is valid and try to shrink it while valid
            while((slow <= fast) && (found === mapT.size)){
                // check if current window length is lesser than the tracked min length, if yes, update the relevant trackers and pointers
                if(minLen > (fast-slow + 1)){
                    minLen = fast-slow+1
                    minLeft = slow
                    minRight = fast + 1
                }
               
                // shrink window
                // First reduce the freq of the char on the s map
                mapS.set(s[slow],mapS.get(s[slow])-1)
                // check if the char at slow is in both strings, and if the freq of the char at the t map is greater(because we already reduced the freq of the char at the s map) if yes, we have to decrement found
                if(mapT.has(s[slow]) && (mapT.get(s[slow]) > mapS.get(s[slow]))){
                    found--
                }
                slow++
            }
        }

        return minLen === Infinity ? "":s.substring(minLeft,minRight)
    }
}
