// To achieve this in constant time(O(1)), we need to use a map(for O(1) size checks and queries) and a doubly linkedList for O(1) inserts,upserts and deletes
// When capacity is exceeded, the node before the tail of the linkedList will be the LRU. Take note that we use a dummy head and dummy tail to keep references to head and tail of the list at all times
// First lets create a list node class
class ListNode {
    constructor(key=0,val=0){
        this.key = key
        this.val = val
        this.next = null
        this.prev = null
    }
}
class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map()

        // lets initialize list
        this.head = new ListNode()
        this.tail = new ListNode()
        // point head to tail and tail to head
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    // Lets create 3 helper methods

    // remove node from a position
    removeNode(node){
        node.prev.next = node.next
        node.next.prev = node.prev
        node.next = null
        node.prev = null
    }

    // add node to front of head
    addToFront(node){
        node.next = this.head.next
        node.prev = this.head
        this.head.next.prev = node // Do not forget to point this.head.next.prev to node
        this.head.next = node
    }

    // move node to front
    moveToFront(node){
        this.removeNode(node)
        this.addToFront(node)
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        // First check if cache has key
        if(!this.cache.has(key)) return -1
        // else move node of key to front of linkedList and return the val
        let node = this.cache.get(key)
        this.moveToFront(node)
        return node.val
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        // first lets check if the key already exists. If yes, just update the val
        if(this.cache.has(key)){
            let node = this.cache.get(key)
            // update node val
            node.val = value
            // move node to front
            this.moveToFront(node)
            return   // Do not forget to return, else an additional new node will also be added below
        }

        // if it does not exist, create a new node
        let newNode = new ListNode(key,value)
        // cache new node
        this.cache.set(key,newNode)
        // at node to front
        this.addToFront(newNode)

        // check if capcity is exceeded
        if(this.cache.size > this.capacity){
            // last recently used will be the node before the tail
            let LRU = this.tail.prev
            // remove the node from list
            this.removeNode(LRU)
            // remove node from cache
            this.cache.delete(LRU.key)
        }
    }
}
