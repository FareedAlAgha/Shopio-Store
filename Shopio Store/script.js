const products = [
    {
        name:"Apple Watch",
        price:399,
        image:"https://picsum.photos/300?1"
    },

    {
        name:"AirPods Pro",
        price:199,
        image:"https://picsum.photos/300?2"
    },

    {
        name:"Canon Camera",
        price:879,
        image:"https://picsum.photos/300?3"
    },

    {
        name:"Travel Backpack",
        price:59,
        image:"https://picsum.photos/300?4"
    },

    {
        name:"Nike Shoes",
        price:129,
        image:"https://picsum.photos/300?5"
    },

    {
        name:"Perfume",
        price:89,
        image:"https://picsum.photos/300?6"
    }
];

let cart = 0;

const cartCount = document.getElementById("cartCount");

const container = document.getElementById("productsContainer");

products.forEach(product => {

    container.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card product-card h-100">

                <img
                    src="${product.image}"
                    class="card-img-top"
                >

                <div class="card-body text-center">

                    <h5>${product.name}</h5>

                    <p class="price">
                        $${product.price}
                    </p>

                    <button
                        class="btn btn-purple add-btn"
                    >
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

    `;
});

document.addEventListener("click", function(e){

    if(e.target.classList.contains("add-btn")){

        cart++;

        cartCount.textContent = cart;

        e.target.innerText = "Added ✓";

        e.target.disabled = true;
    }

});