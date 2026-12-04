class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        // For every key, lets have an array value where timestamp and value are appended
        // first check if keyStore already has key, if not add key and initialize with an empty array
        if(!this.keyStore.has(key)) this.keyStore.set(key,[])
        // append timestamp,value pair
        this.keyStore.get(key).push({timestamp,value})
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        // given that all timestamps of set are strictly increasing, we can be sure that every array for an existing key is sorted by timestamp in non-descreasing order. With this priviledge we can use binary search to traverse and find timestamp <= target timestamp
        // first check if keyStore has key
        if(!this.keyStore.has(key)) return ''
        // get list
        let list = this.keyStore.get(key)
        // assign pointers
        let left = 0
        let right = list.length-1
        // traverse list
        while(left <= right){
            // calc mid
            let mid = Math.floor((right+left)/2)
            // find target timestamp
            if(list[mid].timestamp === timestamp){
                return list[mid].value
            }else if(list[mid].timestamp < timestamp){
                left = mid + 1
            }else{
                right = mid - 1
            }
        }
        // if we got here, it means we couldn't find an exact match, so we return the closest prev timestamp
        return list[right] === undefined ? '':list[right].value
    }
}
