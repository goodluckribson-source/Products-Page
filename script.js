const products = [
  { id: 1, name: "The Lost Symbol by Dan Brown", price: 1500, category: "gaming", img: "data:image/webp;base64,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" },
  { id: 2, name: "Assegai", price: 2500, category: "gaming", img: "https://th.bing.com/th/id/OIP.YYGaMLcUMOpR7ol_fALjugHaNS?w=186&h=334&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 3, name: "61 Hours by LeeChild", price: 3500, category: "gaming", img: "https://th.bing.com/th/id/OIP.alTEeflquNLxYxdzhj_opwHaLi?w=122&h=190&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 4, name: "Sherlock Holmes by Arthur Conan Doyle", price: 3000, category: "dance", img: "https://th.bing.com/th/id/OIP.Vz1K11z7BKZi-M2-1T9ApQHaMN?w=186&h=307&c=7&r=0&o=7&pid=1.7&rm=3" },
  { id: 5, name: "Matilda by Roald Dahl", price: 4000, category: "dance", img: "" },
  { id: 6, name: "Fantastic Beast and where to find them by J.K. Rowling", price: 5000, category: "dance", img: "" },
  {id: 7, name: "Gaming Chair", price: 8000, category: "gaming", img: "" },
  {id: 8, name: "Dance Gloves", price: 1200, category: "dance", img: "" },
  {id: 9, name: "Gaming Monitor", price: 15000, category: "gaming", img: "" },
  {id: 10, name: "Dance Hat", price: 800, category: "dance", img: "" },
  {id: 11, name: "Gaming Console", price: 30000, category: "gaming", img:""}
  {id: 12, name: "Dance Leggings", price: 2000, category: "dance", img: "" }//this are just sample products, you can replace them with actual products and images from your store
];

let cart = 0;// this variable will keep track of the number of items in the cart  

const productList = document.getElementById("product-list");// this is the container where we will display the products
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search");

function displayProducts(items) {
  productList.innerHTML = "";// clear previous products

  items.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("card");// add a class for styling

    div.innerHTML = `
      <img src="${product.img}">
      <h3>${product.name}</h3>
      <p>KES ${product.price}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;// set the inner HTML of the card with product details

    productList.appendChild(div);
  });// add the card to the product list container
}

function addToCart() {
  cart++;
  cartCount.textContent = cart;
}// this function will be called when the "Add to Cart" button is clicked, it increments the cart count and updates the display

function filterProducts(category) {
  if (category === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );// filter products based on search input
  displayProducts(filtered);
});

// load all products
displayProducts(products);