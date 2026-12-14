class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
      const res = []

      const dfs = (currentPath,index)=>{
        if(index === s.length){
            res.push([...currentPath])
            return
        }

        for(let i=index;i<s.length;i++){
            let currentCut = s.substring(index,i+1)
            if(!this.isPalindrome(currentCut))continue
            // explore
            currentPath.push(currentCut)
            dfs(currentPath,i+1)
            currentPath.pop()
        }
      }

      dfs([],0)

      return res
    }
    isPalindrome(s){
        let left = 0
        let right = s.length-1

        while(left <= right){
            if(s[left] !== s[right]) return false
            left++
            right--
        }

        return true
    }
}
