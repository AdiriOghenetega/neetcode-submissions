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
     * @return {ListNode}
     */
    reverseList(head) {
        // lets use prev,curr pointers and a dummyNode to reverse the linkedList
        
        let prev = null
        let curr = head

        while(curr){
            let temp = curr.next
            
            curr.next = prev
            prev = curr
            curr = temp
        }

        return prev
    }
}
