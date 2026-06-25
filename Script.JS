const products = [

{
id:1,
name:"iPhone 15 Pro",
price:129999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{
id:2,
name:"Samsung Galaxy S24",
price:89999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97"
},

{
id:3,
name:"MacBook Air M3",
price:114999,
rating:"★★★★★",
image:"https://www.imagineonline.store/cdn/shop/files/MacBook_Air_13_in_M3_Midnight_PDP_Image_Position_1__en-IN.jpg?v=1759729102"
},

{
id:4,
name:"HP Pavilion Laptop",
price:65999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},

{
id:5,
name:"Dell Inspiron",
price:59999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},

{
id:6,
name:"Apple Watch",
price:34999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{
id:7,
name:"Noise Smart Watch",
price:2499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12"
},

{
id:8,
name:"Sony Headphones",
price:7999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
id:9,
name:"Boat Headphones",
price:1499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1484704849700-f032a568e944"
},

{
id:10,
name:"Bluetooth Speaker",
price:2999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab"
},

{
id:11,
name:"Gaming Mouse",
price:899,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db"
},

{
id:12,
name:"Mechanical Keyboard",
price:2499,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},

{
id:13,
name:"Canon DSLR Camera",
price:54999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
},

{
id:14,
name:"Gaming Chair",
price:11999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1505843513577-22bb7d21e455"
},

{
id:15,
name:"Office Chair",
price:6999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1580480055273-228ff5388ef8"
},

{
id:16,
name:"Nike Shoes",
price:4999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
id:17,
name:"Adidas Sneakers",
price:4499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
},

{
id:18,
name:"Men's Jacket",
price:1999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
},

{
id:19,
name:"Women's Handbag",
price:2499,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3"
},

{
id:20,
name:"Study Table",
price:4999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
},

{
id:21,
name:"Wooden Bed",
price:18999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
},

{
id:22,
name:"LED Smart TV",
price:39999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1593784991095-a205069470b6"
},

{
id:23,
name:"Air Conditioner",
price:35999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
},

{
id:24,
name:"Refrigerator",
price:28999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30"
},

{
id:25,
name:"Washing Machine",
price:21999,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1"
},

{
id:26,
name:"Coffee Maker",
price:3499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
},

{
id:27,
name:"Microwave Oven",
price:7999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1574269909862-7e1d70bb8078"
},

{
id:28,
name:"Backpack",
price:1499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
},

{
id:29,
name:"Water Bottle",
price:499,
rating:"★★★★☆",
image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8"
},

{
id:30,
name:"Fitness Dumbbells",
price:2999,
rating:"★★★★★",
image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
}

];

const productContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");

let cartCount = 0;

function displayProducts(productArray){

productContainer.innerHTML = "";

productArray.forEach(product => {

productContainer.innerHTML += `
<div class="product">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<div class="rating">
${product.rating}
</div>

<p class="price">
₹${product.price.toLocaleString()}
</p>

<button onclick="addToCart()">
Add To Cart
</button>

</div>

</div>
`;

});

}

function addToCart(){

cartCount++;

document.getElementById("cartCount").innerText = cartCount;

alert("Product Added To Cart Successfully!");

}

searchInput.addEventListener("keyup", function(){

const searchValue =
searchInput.value.toLowerCase();

const filteredProducts =
products.filter(product =>
product.name.toLowerCase().includes(searchValue)
);

displayProducts(filteredProducts);

});

displayProducts(products);