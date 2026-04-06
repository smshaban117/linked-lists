class Node {
    constructor(value = null, nextNode = null){
        this.value = value;
        this.nextNode = nextNode;
    }
}

class Linkedlist {
    constructor(){
        this.headNode = null;
    }
    

    append(value){
        const newNode = new Node(value);
        if (this.headNode == null
        ){
        this.headNode = newNode}
        else 
        { 
            let current = this.headNode
            while (current.nextNode)
                current = current.nextNode;
            current.nextNode = newNode;

        }
                }

    prepend(value){
        const newNode = new Node(value);
        if (this.headNode == null){
            this.headNode = newNode
        }
        else {
            newNode.nextNode = this.headNode
            this.headNode = newNode;

        }
    }

    size(){
        if (this.headNode == null) return 0;
        let count = 0;
        let current = this.headNode;
        while (current){
            count++
            current = current.nextNode;
        }
        return count;
    }

    head(){
        return this.headNode.value;
    }

    tail(){
        if (this.headNode == null) return undefined;
        let current = this.headNode;
        while (current.nextNode){
            current = current.nextNode;
        }
        return current.value;
    }

    at(index){
        if (index < 0 || this.headNode == null) return undefined;
        let current = this.headNode;
        for ( let i = 0; i < index ; i++){
            if (current == null) return undefined; 
            current = current.nextNode
        } 
        return current.value;
        
        
    }

   pop(){
        if (this.headNode == null) return undefined;
        const removedValue = this.headNode.value
        headNode = this.headNode.nextNode
        return removedValue;
    }

    contains(value){
        if (this.headNode == null) return undefined;
        let current = this.headNode;
        while (current){
            if (current.value == value) return true;
            current = current.nextNode;
        }
        return false;
    }

    findIndex(value){
         if (this.headNode == null) return undefined;
        let index = 0;
        let current = this.headNode;
        while (current){
            if ( current.value == value)return index;
            index++
            current = current.nextNode;
            
        }
        
    }

    toString(){
         if (this.headNode == null) console.log("");
        let current = this.headNode;
        let theList = "";
        while (current){
            theList += `( ${current.value}) -> `
            current = current.nextNode;
        }
        theList += "null"
        return theList;
    }
}

// example uses class syntax - adjust as necessary
const list = new Linkedlist();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());