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
    detectCycle(head: ListNode | null): ListNode | null {
        let slow = head;
        let fast = head;

        let hasCycle = false;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;

            if (slow == fast) {
                hasCycle = true;
                break;
            }
        }

        if (!hasCycle)
            return null;

        let headSlow = head;
        while (headSlow != slow) {
            headSlow = headSlow.next;
            slow = slow.next;
        }

        return headSlow;
    }
}
