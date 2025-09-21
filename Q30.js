"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let usernames = ['admin', 'Hamza', 'Ahmed', 'Hafsa', 'Raza'];
for (let user of usernames) {
    if (user === 'admin') {
        console.log("Hello admin, would you like to see a status report?");
    }
    else {
        console.log(`Hello ${user}, thank you for logging in again.`);
    }
}
//# sourceMappingURL=Q30.js.map