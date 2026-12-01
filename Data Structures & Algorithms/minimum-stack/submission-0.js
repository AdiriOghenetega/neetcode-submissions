class MinStack {
    // the main bottleneck is how to track the minimum element in the stack
    // my strategy is to store the current min val index together with every new push
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
       // check is stack is empty
       if(this.stack.length === 0){
        this.stack.push({
            val,
            min: 0 // min is at index 0
        })
       }else{
        // check if val is lesser than current min
        let currMin = this.stack[this.stack[this.stack.length-1].min].val
        if(val <= currMin){
           this.stack.push(
            {
                val,
                min: this.stack.length
            }
           )
        }else{
            this.stack.push(
            {
                val,
                min: this.stack[this.stack.length-1].min
            }
           )
        }
       }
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
        return this.stack[this.stack[this.stack.length-1].min].val
    }
}
