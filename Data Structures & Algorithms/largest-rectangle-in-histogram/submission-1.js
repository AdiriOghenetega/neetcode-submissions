class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        // The strategy is to use a stack to hold height indexes as we traverse height
        // At each position of heights, if the height is lower than the height at the top of the stack, we pop the bar at the top of the stack, find its width(leftBoundary - rightBoundary - 1), then calculate its area(width * height). Then we track the maxArea globally.
        // when an position with a shorter height is found, you pop() the stack iteratively until the height whose index is at the top of the stack is no longer greater than the current height
        // assign length variable
        const n = heights.length
        // initialize stack
        const stack = []
        // initialize global maxArea tracker
        let maxArea = -Infinity
        // traverse heights
        for(let i=0;i<n;i++){
           // check if height at top of stack is greater than current height
           while(stack.length > 0 && heights[stack[stack.length-1]] > heights[i]){
                let topIdx = stack.pop()
                let leftBoundary = stack.length > 0 ? stack[stack.length-1]:-1 // If the left boundary is not within the array(stack is empty after popping) use -1
                let rightBoundary = i
                let width = rightBoundary-leftBoundary-1
                let area = heights[topIdx] * width
                // update global maxArea
                maxArea = Math.max(maxArea,area)
           }
           // push current height's index to stack
           stack.push(i)
        }

        // If stack is not empty after traversing heights, it means no height was found smaller than the remaining heights, so we can use the right boundary of heights itself as their rightBoundary
        while(stack.length > 0){
            let topIdx = stack.pop()
                let leftBoundary = stack.length > 0 ? stack[stack.length-1]:-1 
                let rightBoundary = n
                let width = rightBoundary-leftBoundary-1
                let area = heights[topIdx] * width
                // update global maxArea
                maxArea = Math.max(maxArea,area)
        }

        return maxArea
    }
}
