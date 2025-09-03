import { HashMap } from './hashMap.js';


const test = new HashMap();


test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Length after inserting 12 items:", test.length());
console.log("Capacity after inserting 12 items:", test.capacity);


test.set('apple', 'dark red');
test.set('banana', 'bright yellow');
test.set('dog', 'dark brown');

console.log("Length after overwriting (should stay same):", test.length());
console.log("Capacity after overwriting (should stay same):", test.capacity);


test.set('moon', 'silver');

console.log("Length after adding 'moon':", test.length());
console.log("Capacity after resize (should double):", test.capacity);

console.log("Get 'apple':", test.get('apple'));
console.log("Has 'lion':", test.has('lion'));
console.log("Remove 'frog':", test.remove('frog'));
console.log("Length after removing 'frog':", test.length());

console.log("All keys:", test.keys());
console.log("All values:", test.values());
console.log("All entries:", test.entries());


test.clear();
console.log("Length after clear:", test.length());
console.log("Keys after clear:", test.keys());
console.log("Values after clear:", test.values());