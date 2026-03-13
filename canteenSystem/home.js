function loadFoods(){

fetch("getFood.php")
.then(res=>res.json())
.then(data=>{

let menu = document.querySelector(".menu-cart");

data.forEach(food=>{

let card = document.createElement("div");

card.className = `menu-cards ${food.nature}`;

card.innerHTML = `

<div class="menu-cards-top">

<div class="card-img">
<img src="${food.image}">
</div>

<div class="card-info">
<h2 class="food-name">${food.name}</h2>
<p class="delivery">${food.delivery_time}</p>
<h3 class="price">₹${food.price}</h3>
</div>

</div>

<div class="card-buttons">
<button class="add-btn">Add to Cart</button>

<div class="qty">
<button class="minus">-</button>
<span class="count">0</span>
<button class="plus">+</button>
</div>

</div>

`;

menu.insertBefore(card, document.querySelector(".add-card"));

});

});

}

loadFoods();

function foodType(category) {
  let cards = document.querySelectorAll(".menu-cards");
  let cats = document.querySelectorAll(".cat");

  cats.forEach((c) => c.classList.remove("active"));

  event.target.classList.add("active");

  cards.forEach((card) => {
    if (category === "all") {
      card.style.display = "block";
    } else if (card.classList.contains(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function searchFood(){
    let name=document.getElementsByClassName("food-name");
}

let cart = {};
let cards = document.querySelectorAll(".menu-cards");

cards.forEach((card) => {
  let count = card.querySelector(".count");
  let plus = card.querySelector(".plus");
  let minus = card.querySelector(".minus");
  let addBtn = card.querySelector(".add-btn");

  let name = card.querySelector(".food-name").innerText;
  let price = parseInt(card.querySelector(".price").innerText.replace("₹", ""));

  let qua = 0;

  addBtn.onclick = () => {
    qua = 1;
    count.innerHTML = qua;
    addBtn.style.display = "none";

    cart[name] = { price: price, qty: qua };

    updateCart();
  };

  plus.onclick = () => {
    qua++;
    if (qua == 1) addBtn.style.display = "none";
    count.textContent = qua;

    cart[name] = { price: price, qty: qua };

    updateCart();
  };

  minus.onclick = () => {
    if (qua > 0) {
      qua--;
      count.textContent = qua;

      if (qua == 0) {
        addBtn.style.display = "block";
        delete cart[name];
      } else {
        cart[name].qty = qua;
      }

      updateCart();
    }
  };
});

function updateCart() {
  let cartItems = document.getElementById("cartItems");
  let cartCount = document.getElementById("cartCount");
  let cartItemText = document.getElementById("cartItemText");
  let cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;
  let items = 0;

  for (let item in cart) {
    let p = cart[item].price;
    let q = cart[item].qty;

    total += p * q;
    items += q;

    cartItems.innerHTML += `
<div style="display:flex;justify-content:space-between;margin:5px 0;">
<span>${item}</span>
<span>₹${p} x ${q}</span>
</div>
`;
  }

  if (items === 0) {
    cartItems.innerHTML = "<p>No items added</p>";
  }

  cartCount.innerText = items;
  cartItemText.innerText = items + " Item(s)";
  cartTotal.innerText = "₹" + total;
}

function openForm() {
  document.getElementById("foodForm").style.display = "flex";
}

function closeForm() {
  document.getElementById("foodForm").style.display = "none";
}

 