class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        // assign length variab;e
        const n = position.length
        if(n === 1) return 1
        // The strategy is to pair the position and speed arrays, sort the paired array in descending order(so the position closest to target will be at the front), then calculate the time it will take to get to target for each position. If the time at a given position is <= the time of the fleet ahead, we can just consider it merged to the fleet ahead because it will eventually get to target at the same time. If the time is greater, it means the car at that position will not meet up to the fleet ahead of it, add it to the stack as it's on fleet
        // store the time in the stack so we can easily compare
        // initialize stack
        const stack = []
        // pair position and speed arrays
        const pair = position.map((pos,idx)=> [pos,speed[idx]]).sort((a,b)=> b[0]-a[0])
        // traverse pair
        for(let i=0;i<n;i++){
            // calc time : (target - position) / speed
            let time = (target - pair[i][0])/pair[i][1]
            // check if stack is empty
            if(stack.length === 0){
                stack.push(time)
                continue
            }
            // check if time for this car to get to the target will merge with the fleet ahead of it or not
            if(time > stack[stack.length-1]){
                stack.push(time)
            }
        }

        return stack.length // number of fleets
    }
}
