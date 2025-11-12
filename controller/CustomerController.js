import { customer_array } from "../db/DB.js";
import Customer from "../model/Customer.js";

// Clear form inputs
const cleanForm = () => {
  $("#customer-id").val("");
  $("#customer-name").val("");
  $("#customer-address").val("");
  $("#customer-salary").val("");
};

// Sample data
const customer1 = new Customer("C001", "Yasith", "Colombo", "1000");
const customer2 = new Customer("C002", "Kushi", "Anuradhapura", "1000");
const customer3 = new Customer("C003", "Hansaka", "Kandy", "1000");

customer_array.push(customer1, customer2, customer3);

// Load table
const loadTable = () => {
  $("#customer-table-body").empty();
  customer_array.forEach((customer, index) => {
    const dataElement = `<tr>
      <td>${customer.id}</td>
      <td>${customer.name}</td>
      <td>${customer.address}</td>
      <td>${customer.salary}</td>
      <td>
        <button class="btn btn-warning btn-edit" data-index="${index}">Edit</button>
        <button class="btn btn-danger btn-delete" data-index="${index}">Delete</button>
      </td>
    </tr>`;
    $("#customer-table-body").append(dataElement);
  });

  // Dispatch event to notify Order page
  document.dispatchEvent(new Event("customers-updated"));
};

// Edit Customer
$(document).on("click", ".btn-edit", function () {
  const index = $(this).data("index");
  const customer = customer_array[index];

  $("#customer-id").val(customer.id);
  $("#customer-name").val(customer.name);
  $("#customer-address").val(customer.address);
  $("#customer-salary").val(customer.salary);
  $("#btn-customer-save").text("Update");

  // Store edit index
  $("#customer-form-modal").data("editIndex", index);

  // Update modal title
  $("#customer-modal-title").text("Edit Customer");

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById("customer-form-modal"));
  modal.show();
});

//  Delete Customer
$(document).on("click", ".btn-delete", function () {
  const index = $(this).data("index");
  const res = confirm("Are you sure you want to delete this customer?");
  if (res) {
    customer_array.splice(index, 1);
    loadTable();
  }
});

// Open "Add Customer" modal
$("#button-customer-modal-open").on("click", () => {
  cleanForm();
  $("#customer-modal-title").text("Add Customer");
  $("#btn-customer-save").text("Save");
  $("#customer-form-modal").removeData("editIndex");

  const modal = new bootstrap.Modal(document.getElementById("customer-form-modal"));
  modal.show();
});

// Save or update customer
$("#btn-customer-save").on("click", (e) => {
  e.preventDefault();

  const customer_id = $("#customer-id").val();
  const customer_name = $("#customer-name").val();
  const customer_address = $("#customer-address").val();
  const customer_salary = $("#customer-salary").val();

  if (!customer_id || !customer_name || !customer_address || !customer_salary) {
    alert("Please fill all the fields!");
    return;
  }

  const editIndex = $("#customer-form-modal").data("editIndex");

  if (editIndex !== undefined && editIndex !== null) {
    // Update existing customer
    customer_array[editIndex] = new Customer(customer_id, customer_name, customer_address, customer_salary);
    $("#customer-form-modal").removeData("editIndex");
  } else {
    // Add new customer
    const customer = new Customer(customer_id, customer_name, customer_address, customer_salary);
    customer_array.push(customer);
  }

  loadTable();
  cleanForm();

  // Hide modal
  const modalEl = document.getElementById("customer-form-modal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();
});

//  Initial load
loadTable();
// After adding/updating/deleting a customer
updateDashboardCounts();
