 const shopBtn=
 document.getElementById("shopBtn");

shopBtn.addEventListener("click",()=>{
    alert("Welcome to AMK Steps!");
});

const addCartButtons=document.querySelectorAll(".add-cart");

const cartCount=document.getElementById("cart-count");

let count=0;

addCartButtons.forEach((button)=>{
    button.addEventListener("click",()=>{
        count++;
    cartCount.innerText=count;
    alert("Product Added To Cart");
});

});