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
    reorderList(head: ListNode | null): void {    
        let middleHead = head;
        let fastHead = head;
        while (fastHead.next) {
            middleHead = middleHead.next;
            fastHead = fastHead.next;

            if (fastHead && fastHead.next)
                fastHead = fastHead.next;
        }

        // console.log("middleHead: " + middleHead.val)
        // console.log("fastHead: " + fastHead.val)

        let newHead = head;
        let middelSwap = middleHead;    
        while(middelSwap.next) {
            // console.log("new start: " + newHead.val);
            let previous: ListNode | null = null;
            while(middelSwap.next) {
                // console.log("inner: middleTail - " + middelSwap.val + " | prevTail - " 
                //     + (previous != null ? previous.val : '-'));

                previous = middelSwap;
                middelSwap = middelSwap.next;
            }
            if (!middelSwap)
                break;
            // console.log('inner result: ' + middelSwap.val + ' | ' + previous.val)
            if (previous)
                previous.next = null;

            let temp = newHead.next;
            newHead.next = middelSwap;
            middelSwap.next = temp;

            middelSwap = middleHead;        
            newHead = newHead.next;            
            if (newHead)
                newHead = newHead.next;

            // let result = 'res: ';
            // let resHead = head;
            // while (resHead) {
            //     result += resHead.val + " ";
            //     resHead = resHead.next;
            // }
            // console.log(result);
        }                
    }
}
