// Sample product data
const products = [
  { name: "Smartphone", category: "Electronics", price: 15000, rating: 4.5 },
  { name: "Headphones", category: "Electronics", price: 2000, rating: 4.0 },
  { name: "Shoes", category: "Clothing", price: 1200, rating: 3.9 },
  { name: "Jacket", category: "Clothing", price: 3500, rating: 4.3 },
  { name: "Book - JavaScript", category: "Books", price: 500, rating: 4.8 },
  { name: "Book - CSS Mastery", category: "Books", price: 800, rating: 4.6 }
];

const categoryFilter = document.getElementById("category");
const priceFilter = document.getElementById("price");
const sortFilter = document.getElementById("sort");
const productList = document.getElementById("product-list");

// Function to display products
function displayProducts(items) {
  productList.innerHTML = "";
  if (items.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }
  items.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p class="price">₹${product.price}</p>
      <p class="rating">⭐ ${product.rating}</p>
    `;
    productList.appendChild(div);
  });
}

// Function to filter & sort
function updateProducts() {
  let filtered = [...products];

  // Filter by category
  if (categoryFilter.value !== "all") {
    filtered = filtered.filter(p => p.category === categoryFilter.value);
  }

  // Filter by price
  if (priceFilter.value === "low") {
    filtered = filtered.filter(p => p.price < 1000);
  } else if (priceFilter.value === "medium") {
    filtered = filtered.filter(p => p.price >= 1000 && p.price <= 5000);
  } else if (priceFilter.value === "high") {
    filtered = filtered.filter(p => p.price > 5000);
  }

  // Sort
  if (sortFilter.value === "priceLowHigh") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortFilter.value === "priceHighLow") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortFilter.value === "ratingHighLow") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortFilter.value === "ratingLowHigh") {
    filtered.sort((a, b) => a.rating - b.rating);
  }

  displayProducts(filtered);
}

// Event listeners
categoryFilter.addEventListener("change", updateProducts);
priceFilter.addEventListener("change", updateProducts);
sortFilter.addEventListener("change", updateProducts);

// Initial load
displayProducts(products);
