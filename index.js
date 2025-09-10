

let cart = {};

// Function to update the cart table
function updateCart() {
  const tbody = document.getElementById('cart-items');
  tbody.innerHTML = '';
  let grandTotal = 0;

  const items = Object.keys(cart);
  if(items.length === 0){
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">No items added yet.</td></tr>`;
  } else {
    items.forEach(name => {
      const item = cart[name];
      const total = item.price * item.quantity;
      grandTotal += total;
      tbody.innerHTML += `
        <tr>
          <td>${name}</td>
          <td>₹${item.price}</td>
          <td>${item.quantity}</td>
          <td>₹${total}</td>
        </tr>
      `;
    });
  }
  document.getElementById('grand-total').textContent = grandTotal;
}

// Add to Cart button
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-name');
    const price = parseInt(btn.getAttribute('data-price'));

    if(cart[name]) {
      cart[name].quantity += 1;
    } else {
      cart[name] = { price: price, quantity: 1 };
    }

    updateCart();
    document.getElementById('cart').style.display = 'block'; // show cart when item added
    document.getElementById('checkout').style.display = 'none'; // hide checkout
    document.getElementById('cart').scrollIntoView({behavior:'smooth'});
  });
});

// Proceed to Checkout button
document.getElementById('proceed-checkout').addEventListener('click', () => {
  if(Object.keys(cart).length === 0){
    alert("Your cart is empty!");
    return;
  }
  document.getElementById('checkout').style.display = 'block';
  document.getElementById('cart').style.display = 'none';
  document.getElementById('checkout').scrollIntoView({behavior:'smooth'});
});

// Place Order button
document.getElementById('checkout-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const address = document.getElementById('address').value;
  const phone = document.getElementById('phone').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const totalAmount = Object.values(cart).reduce((sum,item)=>sum + item.price*item.quantity,0);

  alert(`Thank you, ${name}!\nOrder placed.\nPayment: ${payment}\nAddress: ${address}\nTotal: ₹${totalAmount}`);
  
  // Reset cart and forms
  cart = {};
  updateCart();
  document.getElementById('checkout-form').reset();
  document.getElementById('checkout').style.display = 'none';
  document.getElementById('cart').style.display = 'none';
});
