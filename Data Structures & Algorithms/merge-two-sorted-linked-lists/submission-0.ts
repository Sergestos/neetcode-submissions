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
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        let merged: ListNode | null = null;
        let mergedHead: ListNode | null = null;

        while (list1 || list2) {
            let t = new ListNode();

            if (list1 && list2 && list1.val <= list2.val || (list1 && !list2)) {
                t.val = list1.val;        
                list1 = list1.next;
            } else if (list2) {
                t.val = list2.val;    
                list2 = list2.next;        
            }

            if (!merged) {
                merged = mergedHead = t;
            } else {
                mergedHead.next = t;
                mergedHead = mergedHead.next;    
            }
        }

        return merged;
    }
}
