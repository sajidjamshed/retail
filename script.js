let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

function displayCart(){
  let cartItems = document.getElementById('cart-items');
  if(!cartItems) return;
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item,index)=>{
    cartItems.innerHTML += `<p>${index+1}. ${item.name} - $${item.price}</p>`;
    total += item.price;
  });
  document.getElementById('total').innerText = "Total: $" + total;
}

function checkout(){
  if(cart.length===0){ alert("Cart is empty!"); return; }
  alert("Checkout successful! Total: $" + cart.reduce((acc,item)=>acc+item.price,0));
  cart = [];
  localStorage.setItem("cart",JSON.stringify(cart));
  displayCart();
}

window.onload = displayCart;
