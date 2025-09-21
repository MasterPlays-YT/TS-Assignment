"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const magicians = ["Harry Houdini", "Haseeb Illusionist", "Penn Jillette"];
function showMagicians(magicians) {
    for (const magician of magicians) {
        console.log(magician);
    }
}
function makeGreat(magicians) {
    return magicians.map(magician => "the Great " + magician);
}
console.log("Original magicians:");
showMagicians(magicians);
const greatMagicians = makeGreat(magicians);
console.log("\nGreat magicians:");
showMagicians(greatMagicians);
//# sourceMappingURL=Q43.js.map