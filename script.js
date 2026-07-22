// Cart Counter

let cartCount = 0;

function cart(){

    cartCount++;

    document.getElementById("count").innerHTML = cartCount;

    alert("Product Added Successfully!");
}


// Search Products

function searchProduct(){

    let input = document.getElementById("search").value.toUpperCase();

    let cards = document.querySelectorAll(".card");

    for(let i=0;i<cards.length;i++){

        let title = cards[i].querySelector("h3");

        if(title.innerHTML.toUpperCase().indexOf(input) > -1){

            cards[i].style.display="block";

        }

        else{

            cards[i].style.display="none";

        }

    }

}


// Smooth Scroll

document.querySelectorAll("a").forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        if(this.hash !== ""){

            e.preventDefault();

            const hash=this.hash;

            document.querySelector(hash).scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// Welcome Message

window.onload=function(){

console.log("Welcome to Amazon Dummy Store");

}


// Product Hover Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});


// Offer Popup

setTimeout(()=>{

alert("🎉 Welcome! Today's Special Offer: Up to 70% OFF");

},2000);