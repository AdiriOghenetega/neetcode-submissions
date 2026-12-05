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
     * @return {void}
     */
    reorderList(head) {
        // The strategy is to find the mid of the list, partition it into 2 halves, reverse the right half, then merge both halves by picking one from the left first then one from the right(zipper merge). Pay attention to stragglers(node left after one half is exhausted)

        // find mid
        let mid = null
        let slow = head
        let fast = head

        while(fast && fast.next){
            // progress pointers
            slow = slow.next
            fast = fast.next.next
        }
   
        // partition at mid
        // first assign pointer to head of right half
        let right = slow.next
        // partition
        slow.next = null
        
        // revere right half
        let prev = null
        while(right){
            let temp = right.next
            right.next = prev
            prev = right
            right = temp
        }
        
        // merge 
        // first set slow back to head
        slow = head
        while(slow && prev){
            let tempLeft = slow.next
            let tempPrev = prev.next
            slow.next = prev
            prev.next = tempLeft
            slow = tempLeft
            prev = tempPrev
        }
    }
}
