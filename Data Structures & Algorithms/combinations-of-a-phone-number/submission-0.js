class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        // The trick is that within the dfs, when we want to call the dfs to explore a path, we increment digits index, instead of the for loop iterator,and as we switch digit indexes in the dfs, we automatically switch between digits, and combine characters from different digit groups with each other.

        // check if digits is an empty string
        if(digits === "") return []

        // first lets map the digits to the letters they represent
        const lettersMap = {
            2 : 'abc',
            3 : 'def',
            4 : 'ghi',
            5 : 'jkl',
            6 : 'mno',
            7 : 'pqrs',
            8 : 'tuv',
            9 : 'wxyz'
        }
        
        // Initialize res array
        const res = []

        function dfs(currentPath,index){
            // if currentPath is now same length as the digits
            if(index === digits.length){
                res.push([...currentPath].join(''))
                return
            }
            
            // for each digit in digits, get the letters it reperesents from the map
            let letters = lettersMap[digits[index]]
            
            // for each new path, start from 0
            for(let i=0;i<letters.length;i++){
                // explore
               currentPath.push(letters[i])
               dfs(currentPath,index+1)
               // bactrack
               currentPath.pop()
            }
        }

        dfs([],0)

        return res
    }
}
