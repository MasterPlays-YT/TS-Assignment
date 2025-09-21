"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let currentUsers = ['Hamza', 'Ahmed', 'Hafsa', 'Abdullah', 'Ali'];
let newUsers = ['Haseeb', 'Hamza', 'Ali', 'Hafsa', 'Haroon'];
let currentUsersLower = currentUsers.map(user => user.toLowerCase());
for (let newUser of newUsers) {
    if (currentUsersLower.includes(newUser.toLowerCase())) {
        console.log(`The username "${newUser}" is already taken. Please enter a new username.`);
    }
    else {
        console.log(`The username "${newUser}" is available.`);
    }
}
//# sourceMappingURL=Q32.js.map