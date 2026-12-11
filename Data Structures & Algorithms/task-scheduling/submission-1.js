class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        // The optimal approach to solving this problem is to create cycles around the max frequency of the tasks, hence creating a row for each frequency count
        // Take note that the last row does not need a cycle because it ends the sets of cycles before it. It only needs to contain the task with the max frequencies, unlike the other rows that contain the tasks with max freq + cooldown period

        // first lets calculate max frequency
        let map = new Map()
        let maxFreq = -Infinity

        for(let task of tasks){
            map.set(task,(map.get(task) || 0) + 1)
            maxFreq = Math.max(maxFreq,map.get(task))
        }

        // Next calculate number of max Frequency tasks, we will need this to complete the last row
        let maxFreqCount = 0
        for(let freq of map.values()){
            if(freq === maxFreq) maxFreqCount++
        }

        // Now lets use the derived info above to create the cycle and calculate the cycles needed to complete all tasks
        let cycles = (maxFreq - 1) * (n+1) // maxFreq - 1 is the number of cycles(-1 because the last row does not need a cycle), then n+1 is the length of each cycle(1 maxFreq element + n cooldown gaps)
        let totalCycles = cycles + maxFreqCount // the last row contains only the maxFreq tasks, no cooldown
        // return the max of totalCycles and length of tasks, because if there are enough unique tasks to fil every gap with the cycles, then each task will run one after the other, resulting in the totalcycles calculated above being less than the length of the tasks
        return Math.max(tasks.length,totalCycles)
    }
}
