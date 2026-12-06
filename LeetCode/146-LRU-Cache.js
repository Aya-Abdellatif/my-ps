/**
 * @param {number} capacity
 */

var Node = function(key, value){
    this.key = key;
    this.value = value;
    this.next = null;
    this.prev = null;
}

var LRUCache = function(capacity) {
    this.capacity = capacity;

    this.cache = new Map();

    // two dummy nodes
    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
};

LRUCache.prototype._remove = function(node){
    node.prev.next = node.next;
    node.next.prev = node.prev;
}

// add at the beginning after the head dummy node
LRUCache.prototype._insert = function(node){
    /*const next = this.head.next;
    
    this.head.next = node;
    node.prev = this.head;

    node.next = next;
    next.prev = node;*/

    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
}

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if(!this.cache.has(key)){
        return -1;
    }

    const node = this.cache.get(key);

    this._remove(node);
    this._insert(node);

    return node.value;
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    if(this.cache.has(key)){
        const node = this.cache.get(key);
        node.value = value;
        this._remove(node);
        this._insert(node);
        return;
        //this.remove(this.cache.get(key));
    }

    const node = new Node(key, value);
    this.cache.set(key, node);
    this._insert(node);

    if(this.cache.size > this.capacity){
        const lru = this.tail.prev;
        this._remove(lru);
        this.cache.delete(lru.key);
    }
};

/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */