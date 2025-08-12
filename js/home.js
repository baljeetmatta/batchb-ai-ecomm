let products=[];
const cproducts=document.querySelector("#cproducts")
const fproducts=document.querySelector("#fproducts")

const fetchFeaturedProducts=()=>{
    let featuredproducts=products.filter((item)=>{
        return item.isFeatured;
    })
    featuredproducts=featuredproducts.slice(0,4);
    //console.log(fproducts);
    featuredproducts.forEach((item)=>{
        addProduct(item,fproducts);

    })

}
const fetchCategoryProducts=(category)=>{
    let featuredproducts=products.filter((item)=>{
        return item.category==category;
    })
    featuredproducts=featuredproducts.slice(0,4);
    //console.log(fproducts);
    featuredproducts.forEach((item)=>{
        addProduct(item,fproducts);

    })

}
let fetchProducts=()=>{

    fetch("./data/products.json")
    .then((response)=>{
        return response.json();
    }).then((all)=>{
    products=all;
    fetchFeaturedProducts();
    fetchCategoryProducts('Electronics');

    });
}

let addProduct=(product,parent)=>{
console.log(parent);

    let mainDiv=document.createElement("div");
    mainDiv.classList.add("bordered");

    mainDiv.innerHTML=` <img src="images/one.jpg" />
                    <div><a href="Details.html?id=${product.id}">${product.title}</a></div>
                   
                    <div class="flex-items">
                        <div>
                            <span class='saleprice'>₹ ${product.salePrice}</span>
                            <span class='price'>₹ ${product.price}</span>
                            </div>
                             <div>${product.category}</div>
                    </div>
                    <div><button>Cart</button></div>`
    
                    parent.appendChild(mainDiv)
}

fetchProducts();
