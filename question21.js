// 21. Warehouse Inventory

let stock = 200;
let soldItems = 50;

if (stock === 0) {
    console.log("Warehouse is out of stock (0).");
} else if (soldItems > stock) {
    console.log("Error: Sold items cannot be more than stock.");
} else if (stock > soldItems) {
    console.log("Inventory check complete: Stock is greater than sold items.");
}
