const productsList = document.querySelector('#products-list')
const productCount = document.querySelector('#product-count')
const productDetails = document.querySelector('#product-details')

export const renderProducts = (products) => {
    productsList.innerHTML = '';
    productCount.textContent = products.length

    products.forEach((product) => {
        const li = document.createElement('li')
        const img = document.createElement('img')
        const h3 = document.createElement('h3')
        const p = document.createElement('p')

        li.dataset.productId = product.id
        img.src = product.thumbnail
        img.alt = product.title
        h3.textContent = product.title
        p.textContent = `$${product.price}`

        li.append(img, h3, p)
        productsList.append(li)
    })
};


export const renderProductDetails = (product) => {
    productDetails.classList.remove('hidden')

    const img = document.querySelector('#product-thumbnail');
    const price = document.querySelector('#product-price');
    const title = document.querySelector('#product-title');
    const description = document.querySelector('#product-description');
    const rating = document.querySelector('#product-rating');

    title.textContent = product.title;
    price.textContent = product.price;
    description.textContent = product.description;
    rating.textContent = product.rating;
    img.src = product.thumbnail;
    img.alt = `${product.title} image`;
};
