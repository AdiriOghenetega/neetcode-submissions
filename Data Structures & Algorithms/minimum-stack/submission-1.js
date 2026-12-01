class MinStack {
    // the main bottleneck is how to track the minimum element in the stack
    // my strategy is to store the current min val together with every new push
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
       // check if stack is empty
       if(this.stack.length === 0){
        this.stack.push({
            val,
            min: val
        })
        return
       }

        // check if val is lesser than current min
        let currMin = Math.min(this.stack[this.stack.length-1].min,val)
    
            this.stack.push(
            {
                val,
                min: currMin
            }
           )
       
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1].val
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stack[this.stack.length-1].min
    }
}
