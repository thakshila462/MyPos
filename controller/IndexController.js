import { customer_array } from "../db/DB.js";
import { item_array } from "../db/DB.js";
import { order_array } from "../db/DB.js"; 

// update Dashboard counts
const updateDashboardCounts = () => {
    document.getElementById("home-total-customers").textContent = customer_array.length;
    document.getElementById("home-total-items").textContent = item_array.length;
    document.getElementById("home-total-orders").textContent = order_array.length;
};

// Initial load
updateDashboardCounts();

document.addEventListener("customers-updated", updateDashboardCounts);
document.addEventListener("items-updated", updateDashboardCounts);
document.addEventListener("orders-updated", updateDashboardCounts);
