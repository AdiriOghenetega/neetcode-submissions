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
        // use while loop to traverse lists
        while(list1 && list2){
            if(list1.val <= list2.val){
                tail.next = list1
                // progress list1
                list1 = list1.next
            }else{
                tail.next = list2
                // progress list2
                list2 = list2.next
            }
            // progress tail
            tail = tail.next
        }

        // check if there is a straggler after left after the traversal
        if(list1 || list2) tail.next = list1 ? list1:list2

        return dummy.next
    }
}
