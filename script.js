// --- State Management ---
let allProducts = [];
let filteredProducts = [];
let cartItemsCount = 0;

const apiURL = "https://fakestoreapi.com/products";

// --- DOM Elements ---
const productContainer = document.getElementById('product-container');
const categoryFilter = document.getElementById('category-filter');
const searchInput = document.getElementById('search-input');
const sortFilter = document.getElementById('sort-filter');
const cartBadge = document.getElementById('cart-count');
const loader = document.getElementById('loader');
const errorMsg = document.getElementById('error-msg');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', fetchProducts);

// --- Task 1: Fetch Data ---
async function fetchProducts() {
    try {
        const response = await fetch(apiURL);
        if (!response.ok) throw new Error("Network response was not ok");
        
        allProducts = await response.json();
        filteredProducts = [...allProducts];
        
        populateCategories(allProducts);
        renderProducts(allProducts);
        loader.classList.add('d-none');
    } catch (error) {
        console.error("Fetch Error:", error);
        loader.classList.add('d-none');
        errorMsg.classList.remove('d-none'); // Task 7: Error Handling
    }
}

// --- Task 8: Reusable Rendering Function ---
function renderProducts(products) {
    productContainer.innerHTML = products.map(product => `
        <div class="col">
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title text-truncate">${product.title}</h6>
                    <p class="text-muted small">${product.category}</p>
                    <h5 class="mt-auto">$${product.price}</h5>
                    <div class="d-grid gap-2 mt-3">
                        <button class="btn btn-outline-dark btn-sm" onclick="viewDetails(${product.id})">Details</button>
                        <button class="btn btn-primary btn-sm" onclick="addToCart()">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Task 2: Category Filter ---
function populateCategories(products) {
    const categories = ['all', ...new Set(products.map(p => p.category))];
    categoryFilter.innerHTML = categories.map(cat => 
        `<option value="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>`
    ).join('');
}

// --- Task 8: Core Logic for Filter/Search ---
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortValue = sortFilter.value;

    let result = allProducts.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Task 5: Sorting
    if (sortValue === 'low-high') result.sort((a, b) => a.price - b.price);
    if (sortValue === 'high-low') result.sort((a, b) => b.price - a.price);

    renderProducts(result);
}

// --- Task 4: Detail View ---
function viewDetails(id) {
    const product = allProducts.find(p => p.id === id);
    const modalArea = document.getElementById('modal-content-area');
    
    modalArea.innerHTML = `
        <div class="modal-header">
            <h5 class="modal-title">${product.title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
            <img src="${product.image}" class="img-fluid mb-3" style="max-height: 250px; display:block; margin:auto;">
            <p><strong>Price:</strong> $${product.price}</p>
            <p><strong>Rating:</strong> ${product.rating.rate} ⭐ (${product.rating.count} reviews)</p>
            <p>${product.description}</p>
        </div>
    `;
    const myModal = new bootstrap.Modal(document.getElementById('productModal'));
    myModal.show();
}

// --- Task 6: Add to Cart Simulation ---
function addToCart() {
    cartItemsCount++;
    cartBadge.innerText = cartItemsCount;
}

// --- Event Listeners ---
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);