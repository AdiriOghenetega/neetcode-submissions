class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words) {
      // The strategy is to initialize and populate a graph that maps letters to other letters that depend on them, and initialize and populate and indegree counter to record number of prerequisites a letter has
      // Next we will enqueue letters that have no prerequisites and traverse their decendents
      // We need to make sure to check for invalid words list(not lexicographically valid) and cycles in the graph, in which case we will return an empty string

      // For uniformity, lets use map data structure for both our graph and in-degree counter
      const graph = new Map()
      const counter = new Map()
    
      for(let word of words){
        for(let letter of word){
            graph.set(letter,new Set())
            counter.set(letter,0)
        }
      }
       
     // Build graph
     for(let i=0;i<words.length-1;i++){
        let word1 = words[i]
        let word2 = words[i+1]

        // find min length
        let minLen = Math.min(word1.length,word2.length)

        // assign variable to check if a diff was found
        let foundDiff = false

        for(let j=0;j<minLen;j++){
        let letter1 = word1[j]
        let letter2 = word2[j]
         
        if(letter1 !== letter2){
            foundDiff = true
            if(!graph.get(letter1).has(letter2)){
            graph.get(letter1).add(letter2)
            counter.set(letter2,counter.get(letter2)+1)
            }
            break
        }
        }

        // check for invalid words list
        if(!foundDiff && (word1.length > word2.length)) return ""
     }
      
     // Now lets use bfs to find dictionary order
     const queue = []
     let index = 0

     // enqueue letters with no prerequisites
     for(let key of counter.keys()){
        if(counter.get(key) === 0) queue.push(key)
     }

     while(index < queue.length){
        let curr = queue[index++]

        // relax dependents
        for(let dep of graph.get(curr)){
            // decrement count
            counter.set(dep,counter.get(dep)-1)
            // check if the newly decremented dependent now has 0 prerequisites
            if(counter.get(dep) === 0) queue.push(dep)
        }
     }
      
     // to check for cycle, check that the number of letters traversed in the bfs queue is equal to the number of letters in the graph
     return queue.length === graph.size ? queue.join(""):""
    }
}
