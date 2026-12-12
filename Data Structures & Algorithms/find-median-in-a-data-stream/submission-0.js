class MedianFinder {
    constructor() {
        this.minList = new MaxPriorityQueue()
        this.maxList = new MinPriorityQueue()
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num) {
        // check if maxList is empty or num is greater than/equal to the value at the front of the maxList
        if(this.maxList.isEmpty() || num >= this.maxList.front()){
            this.maxList.enqueue(num)
        }else{
            this.minList.enqueue(num)
        }

        // check difference btw size of lists
        let minListDiff = this.minList.size() - this.maxList.size()
        let maxListDiff = this.maxList.size() - this.minList.size()

        if(minListDiff > 1) this.maxList.enqueue(this.minList.dequeue())
        if(maxListDiff > 1) this.minList.enqueue(this.maxList.dequeue())
    }

    /**
     * @return {number}
     */
    findMedian() {
        let minSize = this.minList.size()
        let maxSize = this.maxList.size()
        let sizeSum = minSize + maxSize
        let minFront = this.minList.front()
        let maxFront = this.maxList.front()

        if(sizeSum % 2 === 0){
            return (minFront + maxFront)/2
        }else{
            return minSize > maxSize ? minFront:maxFront
        }
    }
}
