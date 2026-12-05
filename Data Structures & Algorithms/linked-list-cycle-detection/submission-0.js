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
     * @return {boolean}
     */
    hasCycle(head) {
        let index = head
        let curr = head
        while(curr && curr.next){
           curr = curr.next.next
           index = index.next
           if(curr === index) return true
        }

        return false
    }
}
