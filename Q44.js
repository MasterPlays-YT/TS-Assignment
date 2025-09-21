"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function make_sandwich(...items) {
    console.log("Making a sandwich with:");
    for (let i = 0; i < items.length; i++) {
        console.log("- " + items[i]);
    }
}
make_sandwich("Cheese", "Tomato");
make_sandwich("Chicken", "Lettuce", "Mayo");
make_sandwich("Beef", "Onion", "Cheese", "Sauce");
//# sourceMappingURL=Q44.js.map