class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums) {
       // The trick is to focus on finding maximum number of coins if a particular baloon is bursted last. 
       // we need to drive a combines nums array with the borders included
       const combNums = [1,...nums,1]
       const n = nums.length
       const m = combNums.length // 1 added at both ends, left and right boundaries
       
       const memo = Array.from({length:m},()=> new Array(m).fill(0))
       
       const dfs = (left,right) => {
        if((right - left) < 0) return 0
         
        if(memo[left][right] !== 0) return memo[left][right]

        // iterate through all ballons in the left to right range
        for(let i=left;i<=right;i++){
            // burst coin at i last
            let coin = combNums[i] * combNums[left-1] * combNums[right+1]
            // add it to the maxCoins from previous subarrays to the left and to the right
            coin += dfs(left,i-1) + dfs(i+1,right)
            
            // update cache
            memo[left][right] = Math.max(memo[left][right],coin)
      
        }

        return memo[left][right]
       }
       return dfs(1,n)
    }
}
