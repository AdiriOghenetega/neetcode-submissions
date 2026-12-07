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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        // My intuition is to split the lists into halves so we can merge 2 lists at some point

        // first check if lists contain no list, a single list or 2 lists
        const n = lists.length
       
        if(n === 0) return null
        if(n === 1) return lists[0]
        if(n === 2) return this.merge(lists[0],lists[1])

        // if we get to this point it means the list length is greater than 2, then we split
        let mid = Math.floor(n/2)
        let leftMergedArr = this.mergeKLists(lists.slice(0,mid))
        let rightMergedArr = this.mergeKLists(lists.slice(mid))

        return this.merge(leftMergedArr,rightMergedArr)
    }

    merge(l1,l2){
        // create dummy head
        const dummy = new ListNode()
        // assign curr pointer
        let curr = dummy
        // traverse l1 and l2, while l1 and l2 are not null, then merge
        while(l1 && l2){
            if(l1.val <= l2.val){
                curr.next = l1
                // progress l1
                l1 = l1.next
            }else{
                curr.next = l2
                // progress l2
                l2 = l2.next
            }
            // progress curr
            curr = curr.next
        }

        // check if there is a straggler and append it to dummy tail
        curr.next = l1 ? l1:l2

        return dummy.next
    }
}
