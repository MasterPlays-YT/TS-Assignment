function Car(manufacturer: string, model: string, options: {[key: string]: any} = {}): object {
    const car = {
        manufacturer,
        model,
        ...options 
    };
    return car;
}

const car1 = Car("Toyota", "Corolla", { color: "red", doors: 4 });
const car2 = Car("Honda", "Civic", { color: "blue", transmission: "manual" });
const car3 = Car("Ford", "Mustang", { color: "black", convertible: true });

console.log(car1);
console.log(car2);
console.log(car3);