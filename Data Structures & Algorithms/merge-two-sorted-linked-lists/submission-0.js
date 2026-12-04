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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        // lets create a dummy head for the merged LinkedList
        const dummy = new ListNode()
        // assign pointer num for tail of dummy node
        let tail = dummy
        // Lets assign pointers to the heads
        let pointer1 = list1
        let pointer2 = list2
        // use while loop to traverse lists
        while(pointer1 !== null && pointer2 !== null){
            if(pointer1.val <= pointer2.val){
                tail.next = pointer1
                // progress pointer1
                pointer1 = pointer1.next
            }else{
                tail.next = pointer2
                // progress pointer2
                pointer2 = pointer2.next
            }
            // progress tail
            tail = tail.next
        }

        // check if there is a straggler after left after the traversal
        if(pointer1 || pointer2) tail.next = pointer1 ? pointer1:pointer2

        return dummy.next
    }
}
