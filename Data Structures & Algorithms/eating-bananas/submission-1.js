class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        // Let's binary search the possible k(speeds)

        let left = 1 // least possible speed(k)
        let right = Math.max(...piles)

        while(left < right){
            // calc mid
            let mid = Math.floor((right+left)/2)
           
            // calc hours it will take to finish piles with mid as speed
            let hours = 0
            for(let pile of piles){
                hours += Math.ceil(pile/mid)
            }

            // check for minimum possible k
            if(hours > h){
             left = mid + 1
            }else{
                right = mid
            }

        }
       return left
    }
}
