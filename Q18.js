"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let places = ["Switzerland", "Tokyo", "Istanbul", "New York", "Paris"];
console.log("Original order:", places);
console.log("Alphabetical:", [...places].sort());
console.log("Original after sort check:", places);
console.log("Reverse Alphabetical:", [...places].sort().reverse());
console.log("Original after reverse sort check:", places);
places.reverse();
console.log("Reversed order:", places);
places.reverse();
console.log("Back to original order:", places);
places.sort();
console.log("Sorted Alphabetical:", places);
places.sort().reverse();
console.log("Sorted Reverse Alphabetical:", places);
//# sourceMappingURL=Q18.js.map