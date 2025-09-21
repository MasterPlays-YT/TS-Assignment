function make_sandwich(...items: string[]): void {
    console.log("Making a sandwich with:");
    for (let i = 0; i < items.length; i++) {
        console.log("- " + items[i]);
    }
}

make_sandwich("Cheese", "Tomato");
make_sandwich("Chicken", "Lettuce", "Mayo");
make_sandwich("Beef", "Onion", "Cheese", "Sauce");
