class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        // lets use a stack to solve it
        // the logic is to traverse the days and for each day we check if it has a strictly warmer temp than any previous days, if yes, we will record the difference in days in a result array
        // We will store index in the stack because it represent specific days also it can help us easily record the day difference for a specific date when we find a day with a strictly higher temp
        // assign length variable
        const n = temperatures.length
        // first lets create the result array
        const res = new Array(n).fill(0)
        // Initialize stack
        const stack = []
        // traverse temperature array
        for(let i=0;i<n;i++){
            while(stack.length > 0 && (temperatures[i] > temperatures[stack[stack.length-1]])){
                let top = stack.pop()
                res[top] = i - top 
            }
            // push i to stack
            stack.push(i)
        }

        return res
    }
}
