let cart = [];

const qtyInputs = document.querySelectorAll('.qty-input');

qtyInputs.forEach(input => {
  input.addEventListener('input', updateCart);
});

function updateCart() {
  cart = [];
  qtyInputs.forEach(input => {
    const qty = parseInt(input.value);
    const item = input.closest('.item-card').dataset.name;
    const price = parseFloat(input.closest('.item-card').dataset.price);
    if(qty>0){
      cart.push({item, qty, price: price*qty, unitPrice: price});
    }
  });
  renderCart();
}

function renderCart(){
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach((entry, index) => {
    total += entry.price;
    const li = document.createElement('li');
    li.innerHTML = `${entry.item} x${entry.qty} - €${entry.price.toFixed(2)} <button onclick="removeItem(${index})">Remove</button>`;
    cartItems.appendChild(li);
  });
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function removeItem(index){
  cart[index].qty = 0;
  qtyInputs.forEach(input=>{
    if(input.closest('.item-card').dataset.name === cart[index].item){
      input.value = 0;
    }
  });
  updateCart();
}

// Checkout
function showCheckoutForm(){
  if(cart.length===0){
    alert('Cart is empty!');
    return;
  }
  document.getElementById('checkout-modal').style.display = 'flex';
}

function closeCheckoutForm(){
  document.getElementById('checkout-modal').style.display = 'none';
}

document.getElementById('checkout-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('customer-name').value;
  const email = document.getElementById('customer-email').value;
  const address = document.getElementById('customer-address').value;
  const payment = document.getElementById('payment-method').value;

  alert(`Thank you ${name}!\nOrder Total: €${cart.reduce((sum,e)=>sum+e.price,0).toFixed(2)}\nPayment Method: ${payment}\nDelivery to: ${address}`);
  
  cart = [];
  qtyInputs.forEach(input => input.value = 0);
  updateCart();
  closeCheckoutForm();
});

// Search Filter
function filterItems(){
  const searchText = document.getElementById('search').value.toLowerCase();
  const items = document.querySelectorAll('.item-card');
  items.forEach(item=>{
    const name = item.dataset.name.toLowerCase();
    if(name.includes(searchText)){
      item.style.display = 'block';
    }else{
      item.style.display = 'none';
    }
  });
}

// Sort items
function sortItems(){
  const option = document.getElementById('sort').value;
  const categories = document.querySelectorAll('.menu-items');
  categories.forEach(category=>{
    let itemsArray = Array.from(category.children);
    if(option==='price-asc'){
      itemsArray.sort((a,b)=>parseFloat(a.dataset.price)-parseFloat(b.dataset.price));
    } else if(option==='price-desc'){
      itemsArray.sort((a,b)=>parseFloat(b.dataset.price)-parseFloat(a.dataset.price));
    } else if(option==='category'){
      itemsArray.sort((a,b)=> a.dataset.category.localeCompare(b.dataset.category));
    }
    itemsArray.forEach(item=>category.appendChild(item));
  });
}