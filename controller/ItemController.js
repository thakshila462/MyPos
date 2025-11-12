import { item_array } from "../db/DB.js";
import Item from "../model/Item.js";

// Clear form inputs
const cleanForm = () => {
  $("#item-id").val("");
  $("#item-name").val("");
  $("#item-quentity").val("");
  $("#item-price").val("");
};

// Sample Data
const item1 = new Item("I001", "Soap", "12", "100");
const item2 = new Item("I002", "Mango", "15", "120");
const item3 = new Item("I003", "Sugar", "24", "250");

item_array.push(item1, item2, item3);

// Load Table
const loadTable = () => {
  $("#item-table-body").empty();
  item_array.forEach((item, index) => {
    const dataElement = `
      <tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.quentity}</td>
        <td>${item.price}</td>
        <td>
          <button class="btn btn-warning btn-edit" data-index="${index}">Edit</button>
          <button class="btn btn-danger btn-delete" data-index="${index}">Delete</button>
        </td>
      </tr>
    `;
    $("#item-table-body").append(dataElement);
  });

  // Dispatch event to notify Order page
  document.dispatchEvent(new Event("items-updated"));
};

//  Edit Item
$(document).on("click", ".btn-edit", function () {
  const index = $(this).data("index");
  const item = item_array[index];

  $("#item-id").val(item.id);
  $("#item-name").val(item.name);
  $("#item-quentity").val(item.quentity);
  $("#item-price").val(item.price);
  $("#btn-item-save").text("Update");

 
  $("#item-form-modal").data("editIndex", index);

 
  $("#item-modal-title").text("Edit Item");

  
  const modal = new bootstrap.Modal(document.getElementById("item-form-modal"));
  modal.show();
});

// Delete Item
$(document).on("click", ".btn-delete", function () {
  const index = $(this).data("index");
  const confirmDelete = confirm("Are you sure you want to delete this item?");
  if (confirmDelete) {
    item_array.splice(index, 1);
    loadTable();
  }
});

// Open "Add Item" Modal
$("#button-item-modal-open").on("click", () => {
  cleanForm();
  $("#item-modal-title").text("Add Item");
  $("#btn-item-save").text("Save");
  $("#item-form-modal").removeData("editIndex");

  const modal = new bootstrap.Modal(document.getElementById("item-form-modal"));
  modal.show();
});

//  Save or Update Item
$("#btn-item-save").on("click", (e) => {
  e.preventDefault();

  const id = $("#item-id").val();
  const name = $("#item-name").val();
  const quentity = $("#item-quentity").val();
  const price = $("#item-price").val();

  if (!id || !name || !quentity || !price) {
    alert("Please fill all the fields!");
    return;
  }

  const editIndex = $("#item-form-modal").data("editIndex");

  if (editIndex !== undefined && editIndex !== null) {
    // Update existing item
    item_array[editIndex] = new Item(id, name, quentity, price);
    $("#item-form-modal").removeData("editIndex");
  } else {
    // Add new item
    const newItem = new Item(id, name, quentity, price);
    item_array.push(newItem);
  }

  loadTable();
  cleanForm();

  // Hide modal after saving
  const modalEl = document.getElementById("item-form-modal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();
});

//  Initial Load
loadTable();
// After adding/updating/deleting a customer
updateDashboardCounts();
