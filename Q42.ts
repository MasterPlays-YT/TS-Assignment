const magicians = ["Harry Houdini", "Haseeb Illusionist", "Penn Jillette"];

function showMagicians(magicians: string[]): void {
    for (const magician of magicians) {
        console.log(magician);
    }
}

function makeGreat(magicians: string[]): void {
    for (let i = 0; i < magicians.length; i++) {
        magicians[i] = "the Great " + magicians[i];
    }
}

console.log("Original array:");
showMagicians(magicians);

makeGreat(magicians);

console.log("\nmodified array:");
showMagicians(magicians);