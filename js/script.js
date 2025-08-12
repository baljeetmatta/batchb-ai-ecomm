const productItems=document.querySelector(".product-items");
let start=0,count=8;
let fetchProducts=(start,count)=>{

    fetch("./data/products.json")
    .then((response)=>{
        return response.json();
    }).then((products)=>{
//console.log(data);

if(start>=products.length)
loadMoreBtn.style.display="none";

       // let products=JSON.parse(data);
  //copnsole.log(products)
  products=products.slice(start,count);

        products.forEach((product)=>{
            addProduct(product);

        })

    })

}
let addProduct=(product)=>{

    let mainDiv=document.createElement("div");
    mainDiv.classList.add("bordered");

    mainDiv.innerHTML=` <img src="images/one.jpg" />
                    <div><a href="Details.html?id=${product.title}">${product.title}</a></div>
                   
                    <div class="flex-items">
                        <div>
                            <span class='saleprice'>₹ 249</span>
                            <span class='price'>₹ 260</span>
                            </div>
                             <div>Electronics</div>
                    </div>
                    <div><button>Cart</button></div>`
    
                    productItems.appendChild(mainDiv)
}
fetchProducts(start,count);

const loadMoreBtn=document.querySelector("#loadMoreBtn");
loadMoreBtn.addEventListener("click",()=>{
    start=count;
    count+=8
    fetchProducts(start,count);

})