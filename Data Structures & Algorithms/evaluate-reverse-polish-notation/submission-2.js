class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        // The strategy is to use a stack to store operands, and when we encounter and operator we pop the last 2 operands and operate on them using the operator
        const stack = []
        // traverse tokens
        for(let i=0;i<tokens.length;i++){
            
            if(tokens[i] === '+' || tokens[i] === '-' || tokens[i] === '*' || tokens[i] === '/'){
             
              let op2 = stack.pop()
              let op1 = stack.pop()

              switch(tokens[i]){
                case '+':
                stack.push(op1+op2)
                break;
                case '-':
                stack.push(op1-op2)
                break;
                case '*':
                stack.push(op1*op2)
                break;
                case '/':
                stack.push(Math.trunc(op1/op2))
                break;
              }

            }else{
                stack.push(Number(tokens[i]))
            }
        }

        return stack.pop()
    }
}
