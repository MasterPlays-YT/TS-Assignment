"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let guests = ["Allama Iqbal", "Quaid-e-Azam", "Hamza"];
for (let i = 0; i < guests.length; i++) {
    console.log(`Dear ${guests[i]}, I would like to invite you to dinner.`);
}
console.log(`\n Unfortunately, ${guests[0]} can't make it to dinner.\n`);
// Replacing the guest
guests[0] = "Imran Khan";
// Printing new invitations
console.log("Updated Invitations:");
for (let i = 0; i < guests.length; i++) {
    console.log(`Dear ${guests[i]}, you are invited to dinner.`);
}
//# sourceMappingURL=Q15.js.map