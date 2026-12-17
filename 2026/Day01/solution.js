const utils = require("../utils");

(async () => {
    const file_data = await utils.readFile();

    const ids = file_data.split("\n");

    mostCommonIds(ids);
    leastCommonIds(ids);
})();

function mostCommonIds(ids) {
    const idMap = new Map();

    ids.forEach(id => {
        const idGet = idMap.get(id);
        idMap.set(id, !!idGet ? idGet + 1 : 1);
    });

    let heap = [];

    for (const [key, value] of idMap) {
        maxInsert(heap, [key, value]);
    }

    let maxValueProduct = 1;

    for (let i = 0; i < 3; i ++) {
        maxValueProduct *= parseInt(heap[0], 10);
        heap = maxHeapify(heap);
    }

    console.log(maxValueProduct);
}

function leastCommonIds(ids) {
    const idMap = new Map();

    ids.forEach(id => {
        const idGet = idMap.get(id);
        idMap.set(id, !!idGet ? idGet + 1 : 1);
    });

    let heap = [];

    for (const [key, value] of idMap) {
        minInsert(heap, [key, value]);
    }

    let minValueProduct = 1;

    for (let i = 0; i < 3; i ++) {
        minValueProduct *= parseInt(heap[0], 10);
        heap = minHeapify(heap);
    }

    console.log(minValueProduct);
}

// Helpers

function getParentIndex(i) {
    return Math.floor((i - 1) / 2); 
}

function getLeftChildIndex(i) {
    return Math.floor((2 * i) + 1); 
}

function getRightChildIndex(i) {
    return Math.floor((2 * i) + 2); 
}

function swapElements(heap, index1, index2){
    var temp = heap[index1];
    heap[index1] = heap[index2];
    heap[index2] = temp;

    return heap;
}

// Max Heap

function maxInsert(heap, newValue) {
    heap.push(newValue);
        
    let currentIndex = heap.length - 1;
    let parentIndex = getParentIndex(currentIndex);

    while (currentIndex > 0 && heap[parentIndex][1] < heap[currentIndex][1]){
        heap = swapElements(heap, currentIndex, parentIndex);
        currentIndex = parentIndex;
        parentIndex = getParentIndex(currentIndex);
    }    
}

function maxHeapify(heap) {
    const max_value = heap[0];
    heap[0] = heap.pop();

    let currentIndex = 0;
    let rightChildIndex = getRightChildIndex(currentIndex);
    let leftChildIndex = getLeftChildIndex(currentIndex);
    
    while ((!!heap[rightChildIndex] && heap[rightChildIndex][1] > heap[currentIndex][1]) || (!!heap[leftChildIndex] && heap[leftChildIndex][1] > heap[currentIndex][1])) {
        const rightChild = heap[rightChildIndex][1];
        const leftChild = heap[leftChildIndex][1];

        if (rightChild == undefined){
            heap = swapElements(heap, leftChildIndex, currentIndex);
            currentIndex = leftChildIndex;
            rightChildIndex = undefined;
            leftChildIndex = undefined;
        } else if (rightChild > leftChild) {
            heap = swapElements(heap, rightChildIndex, currentIndex);
            currentIndex = rightChildIndex;
            rightChildIndex = getRightChildIndex(currentIndex);
            leftChildIndex = getLeftChildIndex(currentIndex);
        } else {
            heap = swapElements(heap, leftChildIndex, currentIndex);
            currentIndex = leftChildIndex;
            rightChildIndex = getRightChildIndex(currentIndex);
            leftChildIndex = getLeftChildIndex(currentIndex);
        }
    }

    return heap;
}

// Min Heap

function minInsert(heap, newValue) {
    heap.push(newValue);
        
    let currentIndex = heap.length - 1;
    let parentIndex = getParentIndex(currentIndex);

    while (currentIndex > 0 && heap[parentIndex][1] > heap[currentIndex][1]){
        heap = swapElements(heap, currentIndex, parentIndex);
        currentIndex = parentIndex;
        parentIndex = getParentIndex(currentIndex);
    }    
}

function minHeapify(heap) {
    const max_value = heap[0];
    heap[0] = heap.pop();

    let currentIndex = 0;
    let rightChildIndex = getRightChildIndex(currentIndex);
    let leftChildIndex = getLeftChildIndex(currentIndex);
    
    while ((!!heap[rightChildIndex] && heap[rightChildIndex][1] < heap[currentIndex][1]) || (!!heap[leftChildIndex] && heap[leftChildIndex][1] < heap[currentIndex][1])) {
        const rightChild = heap[rightChildIndex][1];
        const leftChild = heap[leftChildIndex][1];

        if (rightChild == undefined){
            heap = swapElements(heap, leftChildIndex, currentIndex);
            currentIndex = leftChildIndex;
            rightChildIndex = undefined;
            leftChildIndex = undefined;
        } else if (rightChild < leftChild) {
            heap = swapElements(heap, rightChildIndex, currentIndex);
            currentIndex = rightChildIndex;
            rightChildIndex = getRightChildIndex(currentIndex);
            leftChildIndex = getLeftChildIndex(currentIndex);
        } else {
            heap = swapElements(heap, leftChildIndex, currentIndex);
            currentIndex = leftChildIndex;
            rightChildIndex = getRightChildIndex(currentIndex);
            leftChildIndex = getLeftChildIndex(currentIndex);
        }
    }

    return heap;
}