import { getProducts, getProductById, searchProducts } from './fetch-helpers.js';
import { renderProducts, renderProductDetails } from './dom-helpers.js';

const errorMsg = document.querySelector('#error-message')
const productsList = document.querySelector('#products-list')
const searchForm = document.querySelector('#search-form')

getProducts().then((products) => {
    if (products.error) {
        errorMsg.textContent = 'Failed to load products.'
    } else {
        errorMsg.textContent = ''
        renderProducts(products.data)
    }
})

productsList.addEventListener('click', (event) => {
    const li = event.target.closest('li')
    if (!li) return;

    getProductById(li.dataset.productId).then((product) => {
        if (product.error) {
            errorMsg.textContent = 'Failed to load prodcut details.'
        } else {
            errorMsg.textContent = ''
            renderProductDetails(product.data)
        }
    })
})

searchForm.addEventListener('submit', async (event) => {
    event.preventDefault()

    const query = searchForm.elements.query.value;

    const { data, error } = await searchProducts(query);

    if (error) {
        errorMsg.textContent = `Failed to find product. Error: ${error.message}`
    } else if (data.length === 0) {
        errorMsg.textContent = 'Could not find products matching your search'
    } else {
        errorMsg.textContent = ''
        renderProducts(data)
        searchForm.reset()
    }
})