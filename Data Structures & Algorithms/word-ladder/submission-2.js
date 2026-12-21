class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        // The strategy is to put the wordList into a set for easy lookup and deletion
        // We then use bfs to traverse a queue of valid word paths(a valid word path is a word that is formed from the replacement of at most one char in the direct previous valid word)
        // Each word added to the bsf queue has a monotonically increasing step count, starting at count 1 for the beginWord
        // When we find a valid word path, we check if it is the endword, if yes we return the the step count, if not we enqueue it to the bsf queue, and delete it from the wordList set(to mark it as visited).
        // We check for endWord in 2 places, one is when we find a valid word path, and another one when we access a queued word path in the bfs queue

        // Lets start by putting wordList in a set
        const wordSet = new Set(wordList)

        // check if endWord exists in wordList, if not return 0
        if(!wordSet.has(endWord)) return 0

        // Initialize bfs queue and populate with beginWord and initial step count
        const queue = [[beginWord,1]]

        wordSet.delete(beginWord)

        // initialize bfs index
        let index = 0

        while(index < queue.length){
            let [word,step] = queue[index++]

            // check if word is equal to endWord
            if(word === endWord) return step

            // At this point we want to explore all options of word with char at each index replaced by a distinct char in the alphabet. Only one char is replaced at a time, then for each option we check if it is avialble in wordList, if yes, then it is a valid word path

            let chars = word.split("")

            for(let i=0;i<chars.length;i++){
                // store original
                let original  = chars[i]

                // explore all lowerCase alphabets
                for(let code=97;code<=122;code++){
                    let newChar = String.fromCharCode(code)

                    // check that the new char is not same as the old one
                    if(newChar === original) continue

                    // replace char at index to this new char
                    chars[i] = newChar

                    // check new possible word
                    let newWord = chars.join("")

                    // check if new word is a valid path
                    if(wordSet.has(newWord)){
                        console.log(newWord)
                        // check if newWord is endWord
                        if(newWord === endWord) return step + 1

                        // If not, add newWord to bsf queue as a valid word path
                        queue.push([newWord,step+1])

                        // delete newWord from wordSet
                        wordSet.delete(newWord)
                    }

                    // return char to original
                    chars[i] = original
                }
            }
        }
        // In a case where the word is present in the wordList but there is not path to it
        return 0
    }
}
