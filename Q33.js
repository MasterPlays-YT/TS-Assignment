"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
for (let i = 0; i < nums.length; i++) {
    let num = nums[i];
    let ordinal;
    if (num === 1) {
        ordinal = num + 'st';
    }
    else if (num === 2) {
        ordinal = num + 'nd';
    }
    else if (num === 3) {
        ordinal = num + 'rd';
    }
    else {
        ordinal = num + 'th';
    }
    console.log(ordinal);
}
//# sourceMappingURL=Q33.js.map