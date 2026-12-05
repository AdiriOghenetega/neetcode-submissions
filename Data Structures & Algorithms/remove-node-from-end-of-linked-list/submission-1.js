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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        // The strategy is to first progress a fast pointer n times, then progress slow and fast one step at a time while fast.next is not null, then jump over node at slow
        // use a dummy node to handle edge cases where the list contains just 1 node or when we have to remove the first node in the list

        const dummy = new ListNode(0,head)

        // assign pointers
        let slow = dummy
        let fast = dummy

        // progress fast n times
        for(let i=0;i<n;i++){
            fast=fast.next
        }

        // traverse rest of list
        while(fast.next){
            slow = slow.next
            fast = fast.next
        }
       
        // remove nth node
        slow.next = slow.next.next

        return dummy.next
    }
}
