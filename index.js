const addItemBtn = document.getElementById('addItemBtn');
const clearBtn = document.getElementById('clearBtn');
const itemNameInput = document.getElementById('itemName');
const itemPriceInput = document.getElementById('itemPrice');
const itemsList = document.getElementById('itemsList');
const totalPriceEl = document.getElementById('totalPrice');

let items = [];

function validateInputs() {
  const name = itemNameInput.value.trim();
  const price = parseFloat(itemPriceInput.value);
  addItemBtn.disabled = name === '' || isNaN(price) || price < 0;
}

itemNameInput.addEventListener('input', validateInputs);
itemPriceInput.addEventListener('input', validateInputs);

addItemBtn.addEventListener('click', () => {
  addItem();
});

[itemNameInput, itemPriceInput].forEach(input =>
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !addItemBtn.disabled) {
      addItem();
    }
  })
);

function addItem() {
  const name = itemNameInput.value.trim();
  const price = parseFloat(itemPriceInput.value);

  if (name === '' || isNaN(price) || price < 0) {
    alert('Please enter a valid item name and price.');
    return;
  }

  items.push({ name, price });
  itemNameInput.value = '';
  itemPriceInput.value = '';
  addItemBtn.disabled = true;

  renderReceipt();
}

function renderReceipt() {
  itemsList.innerHTML = '';

  let total = 0;

  items.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    li.title = 'Click to remove this item';
    li.style.cursor = 'pointer';
    li.onclick = () => {
      removeItem(index);
    };
    itemsList.appendChild(li);
    total += item.price;
  });

  totalPriceEl.textContent = `Total: $${total.toFixed(2)}`;

  clearBtn.disabled = items.length === 0;
}

function removeItem(index) {
  items.splice(index, 1);
  renderReceipt();
}

clearBtn.addEventListener('click', () => {
  if (confirm('Clear all items?')) {
    items = [];
    renderReceipt();
  }
});

renderReceipt();
validateInputs();
