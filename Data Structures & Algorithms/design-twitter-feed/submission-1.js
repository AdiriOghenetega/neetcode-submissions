class Twitter {
    constructor() {
        this.timeStamp = 0
        this.tweets = new Map()
        this.followed = new Map()
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
        if(!this.tweets.has(userId)) this.tweets.set(userId,[])
        this.tweets.get(userId).push({tweetId,timeStamp:this.timeStamp++})
        // user should follow self if not following self yet
        if(!this.followed.has(userId)){
        this.followed.set(userId,new Set())
        this.followed.get(userId).add(userId)
        }
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        // check if the userId follows any users
        if(!this.followed.has(userId)) return []
        // the strategy is to enqueue the most recent tweet of each followee of the user into a max priority queue, then deqeueue and fill up a result array that will be returned
        const queue = new MaxPriorityQueue(val=>val.timeStamp)

        for(let followee of this.followed.get(userId).values()){
            if(!this.tweets.has(followee)) continue
            // get index of most recent tweet for followee
            let index = this.tweets.get(followee).length - 1

            // enqueue tweet at index
            queue.enqueue({
                userId: followee,
                tweetId : this.tweets.get(followee)[index].tweetId,
                index,
                timeStamp: this.tweets.get(followee)[index].timeStamp
            })
        }
        // while the queue is not empty and the res array is not filled up with up to 10 tweets, every tweet poped will have its index incremented and the next most recent tweet of the followee will be enqueued
        const res = []

        while(queue.size() > 0 && res.length < 10){
            let curr = queue.dequeue()
            res.push(curr.tweetId)
            
            // enqueue next most recent from the same followee if possible
            if(curr.index > 0){
               queue.enqueue({
                userId:curr.userId,
                tweetId: this.tweets.get(curr.userId)[curr.index-1].tweetId,
                index: curr.index-1,
                timeStamp: this.tweets.get(curr.userId)[curr.index-1].timeStamp
               })
            }
        }

        return res
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if(!this.followed.has(followerId)){
            this.followed.set(followerId,new Set())
            // user should follow self
            this.followed.get(followerId).add(followerId)
        }
        this.followed.get(followerId).add(followeeId)
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        if(this.followed.has(followerId)) this.followed.get(followerId).delete(followeeId)
    }
}
