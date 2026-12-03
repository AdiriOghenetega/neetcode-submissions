class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        // lets use binary search to solve this
        // assign length variables
        const m = matrix.length
        const n = matrix[0].length
        // assign boundary pointers
        let left = 0
        let right = m*n
        // traverse matrix
        while(left < right){
            let mid = Math.floor((right+left)/2)
            let midNum = matrix[Math.floor(mid/n)][Math.floor(mid%n)]
            if(midNum === target){
                return true
            }else if(midNum < target){
                left = mid + 1
            }else{
                right = mid
            }
        }
        return false
    }
}
