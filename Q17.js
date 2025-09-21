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
console.log("\nGood news! We found a bigger dinner table.\n");
// Adding more guests at different positions
guests.unshift("Elon Musk"); // Beginning
guests.splice(Math.floor(guests.length / 2), 0, "Bill Gates"); // Middle
guests.push("Nelson Mandela"); // End
for (let i = 0; i < guests.length; i++) {
    console.log(`Dear ${guests[i]}, you are invited to dinner.`);
}
console.log("\nSorry, the new dinner table won’t arrive. I can invite only two people.\n");
// Removing guests until only 2 remains
while (guests.length > 2) {
    let removedGuest = guests.pop();
    console.log(`Sorry ${removedGuest}, I can't invite you to dinner.`);
}
for (let i = 0; i < guests.length; i++) {
    console.log(`Dear ${guests[i]}, you are still invited.`);
}
guests.splice(0, guests.length);
console.log("Final guest list:", guests);
//# sourceMappingURL=Q17.js.map