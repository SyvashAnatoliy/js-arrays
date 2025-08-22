const buyTextarea = document.getElementById('buy');
const buyButton = document.getElementById('buy-button');
const deleteTextarea = document.getElementById('delete');
const deleteButton = document.getElementById('delete-button');
const addButton = document.getElementById('add-button');
const textOutput = document.getElementById('output');


buyButton.onclick = function () {
  buyFunction();
  buyTextarea.value = "";
};

deleteButton.onclick = function () {
  deleteFunction();
  deleteTextarea.value = "";
};

addButton.onclick = function () {
  addFunction();
};


const buyList = [
  { item: 'Apples', quantity: 5, isBought: false, price: 1.2, sum: "" },
  { item: 'Bananas', quantity: 3, isBought: true, price: 0.5, sum: "" },
  { item: 'Cherries', quantity: 10, isBought: false, price: 0.9, sum: "" },
  { item: 'Dates', quantity: 2, isBought: true, price: 3.0, sum: "" },
  { item: 'Eggs', quantity: 12, isBought: false, price: 2.5, sum: "" }
];

function arraySortByIsBought(arr) {
  return arr.sort((a, b) => a.isBought - b.isBought);
}

function compareByIsBought() {
  let text = "<ul>";
  for (let i = 0; i < buyList.length; i++) {
    text += "<li>" + buyList[i].item + ": quantity - " + buyList[i].quantity + ", price - " + buyList[i].price + "$" + ", sum - " + buyList[i].quantity * buyList[i].price + "$" + ", bought - " + buyList[i].isBought + "</li>";
  }
  text += "</ul>";
  textOutput.innerHTML = text;
}


function buySelector(arr) {
  let selectedItem = buyTextarea.value;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].item == selectedItem) {
      arr[i].isBought = true;
    }
  }
}

function deleteSelector(arr) {
  let selectedItem = deleteTextarea.value;
  const index = arr.findIndex(item => item.item === selectedItem);
  if (index !== -1) {
    arr.splice(index, 1);
  }
}

function addSelector(arr, item, quantity, isBought, price) {
  const name = item.trim().toLowerCase();
  const i = arr.findIndex(p =>
    p.item.trim().toLowerCase() === name && p.price === price
  );

  if (i !== -1) {
    arr[i].quantity += quantity;
    arr[i].isBought = isBought;
    arr[i].sum = +(arr[i].quantity * arr[i].price).toFixed(2);
  } else {
    arr.push({
      item: item.trim(),
      quantity,
      isBought,
      price,
      sum: +(quantity * price).toFixed(2)
    });
  }
}


function main() {
  arraySortByIsBought(buyList);
  compareByIsBought();
}

function buyFunction() {
  buySelector(buyList);
  arraySortByIsBought(buyList);
  compareByIsBought();
}

function deleteFunction() {
  deleteSelector(buyList);
  arraySortByIsBought(buyList);
  compareByIsBought();
}

function addFunction() {
  const newItem = prompt("Enter the name of the item:").trim();
  const newQuantity = parseInt(prompt("Enter the quantity of the item:"), 10);
  const newPrice = parseFloat(prompt("Enter the price of the item:"));
  addSelector(buyList, newItem, newQuantity, false, newPrice);
  arraySortByIsBought(buyList);
  compareByIsBought();
}

main();