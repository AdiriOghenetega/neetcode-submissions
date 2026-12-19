class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const courseMap = Array.from({length:numCourses},()=> new Array())
        const prereqCount = new Array(numCourses).fill(0)

        for(const [course,prereq] of prerequisites){
           courseMap[prereq].push(course)
           prereqCount[course]++
        }

        // now lets initialize a bsf queue and enqueue courses without a prereq
        const queue = []
        for(let i=0;i<numCourses;i++){
           if(prereqCount[i] === 0) queue.push(i)
        }

        let index = 0

        while(index < queue.length){
            let curr = queue[index++]

            // decrement prereq count of children
            for(let course of courseMap[curr]){
                prereqCount[course]--
                if(prereqCount[course] === 0) queue.push(course)
            }
        }

        return queue.length === numCourses ? queue:[]
    }
}
