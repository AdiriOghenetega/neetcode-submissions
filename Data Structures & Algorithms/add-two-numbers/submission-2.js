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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        // The strategy is to traverse l1 and l2 from left to right while l1 or l2 or carryOver is not null or 0, and maintain a carry-over record as we go. At each position ,  totalSum = l1.val + l2.val + carryOver , if l1 or l2 is null, we can use 0 as their val. the val recorded will be totalSum % 10 and the carryOver will be Math.floor(totalSum/10)
        // The result at each position will be added as val to a new node and appended to a new list that has a dummy head

        // initialize dummy head, dummy tail pointer, and carryOver
        const dummy = new ListNode()
        let tail = dummy
        let carryOver = 0

        // traverse lists
        while(l1 || l2 || (carryOver > 0)){
            // calc total
            let val1 = l1 ? l1.val:0
            let val2 = l2 ? l2.val:0
            let total = val1 + val2 + carryOver

            // create new listNode,add val and attach to tail of new list
            tail.next = new ListNode(total%10)
            // update carryOver
            carryOver = Math.floor(total/10)
            // progress pointers
            tail = tail.next
            l1 = l1 ? l1.next:null
            l2 = l2 ? l2.next:null
        }

        return dummy.next
    }
}
