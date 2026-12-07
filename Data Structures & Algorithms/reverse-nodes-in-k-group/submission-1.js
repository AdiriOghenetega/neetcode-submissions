/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    kthNode(curr,steps){
       while(curr && (steps > 0)){
        curr = curr.next
        steps--
       }
       return curr
    }

    reverseKGroup(head, k) {
       // The strategy is to track previous group tail, current group start, current group end(kth node), and next group start
       // To know the kth node, we can use a helper function to traverse the list and return the kth node
       // We will use a dummy node to serve as the initial previous group tail
       const dummy = new ListNode()
       dummy.next = head
       let prevGroupTail = dummy
       // assign curr pointer
       let curr = head
       // traverse list
       while(true){
        // find groupEndNode/kth node and check if it does not complete a group of size k
        let groupEndNode = this.kthNode(curr,k-1)
        if(!groupEndNode) break
        // if we have a valid group, then lets proceed
        // store next group start
        let nextGroupStart = groupEndNode.next
        // assign current group start
        let groupStart = prevGroupTail.next
        // Lets reassign curr then assign prev to reverse group
        curr = groupStart
        let prev = nextGroupStart
        while(curr !== nextGroupStart){
            let temp = curr.next
            curr.next = prev
            prev = curr
            curr = temp
        }
        // point prev group tail to curret group end node
        prevGroupTail.next = groupEndNode
        // Update prev group tail pointer
        prevGroupTail = groupStart
       }

       return dummy.next
    }
}
