// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
       // This can be done in-place in 3 phases. 
       // phase 1 : weave (create copy of nodes and put them in front of the original)
       // phase 2 : assign randoms (if a node's random is not null, assign the next of its random to its copy)
       // phase 3 : unweave (assign head of copy and separte copies and originals)

       // first lets handle a empty node list situation
       if(!head) return null

       // lets weave
       let curr = head
       while(curr){
        // create copy
        let copy = new Node(curr.val,curr.next)
        // point curr to copy
        curr.next = copy
        // progress curr pointer
        curr = copy.next
       }

       // assign random
       curr = head
       while(curr){
        // check if curr.random is not null
        if(curr.random){
            curr.next.random = curr.random.next
        }
        // progress curr pointer to next original node
        curr = curr.next.next
       }
      
       // unweave
       curr = head
       // assign copy head
       let copyHead = curr.next
       while(curr){
        // assign copy pointer
        let copy = curr.next
        // store next original node's reference
        let nextOrig = copy.next
        // point copy's tail to the next copy
        copy.next = nextOrig ? nextOrig.next:null
        // point current original node to the next original node
        curr.next = nextOrig
        // progress curr pointer
        curr = nextOrig
       }

       return copyHead
    }
}
