// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Carousel functionality
    initCarousel();
    
    // Category filter functionality
    initCategoryFilter();
});

// Initialize carousel functionality
function initCarousel() {
    const dots = document.querySelectorAll('.dot');
    
    if (dots.length === 0) return; // Exit if no dots found
    
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            // Remove active class from all dots
            dots.forEach(d => d.classList.remove('active'));
            
            // Add active class to clicked dot
            this.classList.add('active');
            
            // In a real implementation, you would change the background image here
            // const index = this.getAttribute('data-index');
            // changeBackgroundImage(index);
        });
    });
}

// Initialize category filter functionality
function initCategoryFilter() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    if (categoryItems.length === 0) return; // Exit if no category items found
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            categoryItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Filter products
            const category = this.getAttribute('data-category');
            filterProducts(category);
        });
    });
}

// Filter products based on category
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    if (products.length === 0) return; // Exit if no products found
    
    products.forEach(product => {
        if (category === 'todos' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}