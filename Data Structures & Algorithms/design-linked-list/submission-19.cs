public class MyLinkedList {
    // 6 4 6 1 2 0 0 4 (get 4)
    // 1 3 (get 2) (get 3)
    public int? val { get; set; } = null;
    public MyLinkedList next { get; set; } = null;
    public MyLinkedList prev { get; set; } = null;

    public MyLinkedList() {}

    public int Get(int index) {
        LogList("Get");
        if (index == 0)
            return val ?? -1;
      //  Console.WriteLine("index :" + index);

      //  Console.WriteLine("counter :" + 0 + "|" + val ?? "-");

        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
         //   Console.WriteLine("counter :" + counter + "|" + nextNode.val ?? "-");
            if (counter == index)
                return nextNode.val ?? -1;
            counter++;

            nextNode = nextNode.next;
        }

        return -1;
    }

    public void AddAtHead(int val) {
        LogList("AddAtHead before");

        if (this.val == null)
        {
            this.val = val;

            LogList("AddAtHead after");
            return;
        }

        var nextNode = new MyLinkedList();
        nextNode.val = this.val;
        nextNode.prev = this;
        this.val = val;
        if (next != null) {
            next.prev = nextNode;
            nextNode.next = next;
        }
        next = nextNode;
        LogList("AddAtHead after");

    }

    public void AddAtTail(int val) {
        LogList("AddAtTail before");
        var tail = this;
        while (tail != null && tail.next != null) {
            tail = tail.next;
        }

        var newTail = new MyLinkedList();
        newTail.val = val;
        newTail.prev = tail;
        tail.next = newTail;
        LogList("AddAtTail after");
    }

    public void AddAtIndex(int index, int val) {
        LogList("AddAtIndex before");
        if (index == 0) {
            AddAtHead(val);
            LogList("AddAtIndex after(i=0)");
            return;
        }

        MyLinkedList nodeToMove = new MyLinkedList();
        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
            if (counter == index) {
                nodeToMove = nextNode;
                break;
            }

            counter++;

            nextNode = nextNode.next;
        }

        if (nextNode == null) {
            if (counter == index) {
                AddAtTail(val);
                LogList("AddAtIndex after(tail)");
            }
            LogList("AddAtIndex after(" + counter + ")");
            return;
        }

        var newNode = new MyLinkedList();
        newNode.val = val;
        newNode.next = nodeToMove;
        newNode.prev = nodeToMove.prev;

        var parentNodeToMove = nodeToMove.prev;
        parentNodeToMove.next = newNode;
        nodeToMove.prev = newNode;
        LogList("AddAtIndex after");
    }

    public void DeleteAtIndex(int index) {
        LogList("DeleteAtIndex before");
        if (index == 0) {            
            this.prev = null;
            LogList("DeleteAtIndex after");

            return;
        }

        MyLinkedList nodeToDelete = new MyLinkedList();
        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
            if (counter == index) {
                nodeToDelete = nextNode;
                break;
            }

            counter++;

            nextNode = nextNode.next;
        }

        if (nextNode == null) {
            return;
        }

        var prevNode = nodeToDelete.prev;
        if (nodeToDelete.next != null) {
            prevNode.next = nodeToDelete.next;

            var nextAfterDeletedNode = nodeToDelete.next;
            nextAfterDeletedNode.prev = prevNode;        
        } 
        else 
        {
            prevNode.next = null;
        }
        LogList("DeleteAtIndex after");
    }

    private void LogList(string opetaion) {
        string str = "Opetaion [" + opetaion + "]: ";
        var nextCycle = this;
        while (nextCycle != null) {
            str += (nextCycle.val != null ? nextCycle.val.ToString() : "-") +  "|";
            nextCycle = nextCycle.next;
        }

        Console.WriteLine(str);
    }    
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * MyLinkedList obj = new MyLinkedList();
 * int param_1 = obj.Get(index);
 * obj.AddAtHead(val);
 * obj.AddAtTail(val);
 * obj.AddAtIndex(index,val);
 * obj.DeleteAtIndex(index);
 */