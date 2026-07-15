const Initproducts = [
{ id: 1, name: "Crystal Scent", description: "Elegant perfume", price: "250$", category: "Perfums",image:"https://www.williamhunt.co.uk/cdn/shop/products/Oud-de-parfum-09_large.png?v=1560342550" } ,
{ id: 2, name: "watch", description: "", price: "200$", category: "Hours", image: "https://tse4.mm.bing.net/th/id/OIP.f5ULFjdFQ5OuFBJoDSfBdQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"} ,
{id: 4, name: "Noir Essence", description: "Luxury scent", price: "85$", category: "Perfums", image:" https://tse1.mm.bing.net/th/id/OIP.pNDNODxGRG1IRCKnCK4DNgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"} ,
{id: 5, name: "Velvet Oud", description: "Rich oud", price: "110$", category: "Perfums",image:"https://tse2.mm.bing.net/th/id/OIP.c_YOJMU90Hz9R99939oQqwHaHa?r=0&w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 6, name: "Ocean Breeze", description: "Fresh aroma", price: "150$", category: "Perfums",image: "https://tse3.mm.bing.net/th/id/OIP.u5wAzl4FzM8f4oNMm5fSqAAAAA?r=0&pid=ImgDet&w=184&h=184&c=7&dpr=1.3&o=7&rm=3"},
{id: 7, name: "Midnight Musk", description: "Soft musk", price: "300$", category: "Perfums",image: "https://tse4.mm.bing.net/th/id/OIP.Zkr4pb0PA6nnQmK2MKHWdgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 8, name: "Citrus Bloom", description: "Citrus notes", price: "135$", category: "Perfums",image: "https://tse1.mm.bing.net/th/id/OIP.sQOl0THc1tzzebBfgs2rSwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 9, name: "Golden Rose", description: "Floral touch", price: "175$", category: "Perfums",image:" https://thumbs.dreamstime.com/b/amber-perfume-clear-glass-bottle-silver-cap-amber-perfume-clear-glass-bottle-silver-cap-against-white-363448931.jpg"},
{id: 10, name: "Silver Mist", description: "Clean fragrance", price: "200$", category: "Perfums",image: "https://tse4.mm.bing.net/th/id/OIP.oK2rrRw-TLa5mQfx4dN_YQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 11, name: "Imperial Wood", description: "Woody blend", price: "250$", category: "Perfums",image:"https://thumbs.dreamstime.com/b/clear-brown-perfume-bottle-isolated-white-background-clear-brown-perfume-bottle-isolated-white-background-356124505.jpg"},
{id: 12, name: "Rolex Elite", description: "Premium design", price: "220$", category: "Hours",image:"https://tse1.mm.bing.net/th/id/OIP.tXz8cuBnL1edr5BPbKs9AwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 13, name: "Urban Time", description: "Modern style", price: "145$", category: "Hours",image:"https://image.made-in-china.com/2f0j00gkCYwtSGCibe/Custom-Women-Big-Cheap-Gold-Watches.webp"},
{id: 14, name: "Prestige Gold", description: "Gold finish", price: "280$", category: "Hours",image: "https://tse1.mm.bing.net/th/id/OIP.j9PmGWgSO-MIuX10HLLX7AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 15, name: "Silver Edge", description: "Sleek look", price: "170$", category: "Hours",image: "https://tse1.mm.bing.net/th/id/OIP.x5BGmyCd7nelQEeCqVPtagHaHa?r=0&w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 16, name: "Classic Line", description: "Timeless design", price: "130$", category: "Hours",image: "https://media.istockphoto.com/photos/watch-picture-id471712723?b=1&k=20&m=471712723&s=170667a&w=0&h=1WKnPq2QpdS_cukyWoGm4G5gn1nVcmeRHWENYsk47Ks="},
{id: 17, name: "Carbon Pro", description: "Durable build", price: "300$", category: "Hours",image: "https://tse4.mm.bing.net/th/id/OIP.qwewlTHQFnxOPexiFGKNAQHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 18, name: "Classic Ring", description: "Minimal design", price: "700$", category: "Accessories",image: "https://tse4.mm.bing.net/th/id/OIP.HzzwCchwpB7_b-3xpeJ-XwHaF-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 19, name: "Luxury Cufflinks", description: "Formal accessory", price: "225$", category: "Accessories",image: "https://thumbs.dreamstime.com/b/jewelry-gold-bracelet-precious-stones-isolated-white-background-261734690.jpg"},
{id: 20, name: "Style Sunglasses", description: "UV protection", price: "85$", category: "Accessories",image: "https://tse2.mm.bing.net/th/id/OIP.RiXwZshPov8KhY1frhPj1gHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 21, name: "Signature Cap", description: "Soft fabric", price: "550$", category: "Accessories",image: "https://tse2.mm.bing.net/th/id/OIP.C2JJ5wflLO_xfO-XTniAOAHaHa?r=0&w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 22, name: "Golden Ring", description: "Soft fabric", price: "450$", category: "Accessories",image:"https://i.pinimg.com/736x/c6/a1/bc/c6a1bcacde148bfd15f1ccc79517fc2b.jpg"},
{id: 23, name: "silver Ring", description: "classic", price: "400$", category: "Accessories",image:"https://a.1stdibscdn.com/tiffany-co-estate-bangle-cuff-bracelet-75-sterling-silver-by-paloma-picasso-for-sale/j_17292/j_176655221668789557179/j_17665522_1668789557804_bg_processed.jpg"},
{id: 24, name: "Necklace", description: "Daimond Jwelery", price: "500$", category: "Accessories",image:"https://tse4.mm.bing.net/th/id/OIP.P28JAPIZP3fhZJ7grXSq7wHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
{id: 25, name: "Daimond ring", description: "Polished finish", price: "450$", category: "Accessories",image:"https://tse4.mm.bing.net/th/id/OIP.Sm09EHUPeNwSXkpoQD54RwHaF7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},

] 
const sliderHero = document.querySelector("#slider-hero")
const slidesHero = document.querySelectorAll("#slider-hero .slide")
const prevHero = document.querySelector("#prevHero")
const nextHero = document.querySelector("#nextHero")
const circls = document.querySelector("#slider-hero .circls") 
const stop = document.querySelector("#slider-hero #stop")
const play = document.querySelector("#slider-hero #play")

const slider = document.querySelector("#slider")
const sliderTrack = document.querySelector("#slider-track")
const prev = document.querySelector(".row .prev")
const next = document.querySelector(".row .next")
const btnsContainer = document.querySelector(".btns-container")
const btn = document.querySelectorAll(".btns-container .btn")
const cards = document.querySelectorAll("#slider .slide .card")
const form = document.querySelector("#form")
const searchInput = document.querySelector("#search-value")
const selectInput = document.querySelector("#form #prices")

 
 
let count =0
let countHero =0

let products = JSON.parse(localStorage.getItem("products"))
if (!products) {
    products = Initproducts;
    localStorage.setItem("products" ,JSON.stringify(Initproducts))
}

let currentProduct = [...products];

 currentProduct.sort(() => Math.random() - 0.5)

 

window.addEventListener("DOMContentLoaded" , () => {
    creatSlider()
    moveHero(countHero)
    move(count)
    
    
    
})

window.addEventListener("resize" , () => {
    creatSlider()
})


const shownbtn = () => {
    
    for (let i =0 ; i < slidesHero.length ; i++) {
        circls.innerHTML +=`<span onclick="handleMove(${i})"></span>`
    }
}
const handleMove =(c) => {
    countHero = c
    moveHero(countHero)
} 
const moveHero = (countHero) => {
    const spans = document.querySelectorAll("#slider-hero .arrow-hero span")
     spans.forEach(span => {
        span.classList.remove("active")
    })
    spans[countHero].classList.add("active") 

    slidesHero.forEach((slide) => {
        slide.style.transform = `translateX(calc(${countHero} * -100%))`
    })
    
}
 


prevHero.addEventListener("click" , ()=> {
    if(countHero == slidesHero.length-1){
       countHero=0
    }
    else {
        countHero++
    }
    moveHero(countHero)
})


nextHero.addEventListener("click" , () => {
    if(countHero == 0 ) {
        countHero= slidesHero.length-1
    }
    else {
        countHero--
    }
    moveHero(countHero)
})
shownbtn()
let auto= setInterval(() => {
    prevHero.click()
},3000)

stop.addEventListener("click" , ()=> {
    clearInterval(auto)
    play.style.display = "inline-block"
    stop.style.display = "none"
})
play.addEventListener("click" , () => {
    auto= setInterval(() => {
        prevHero.click()
    },3000)
     play.style.display = "none"
    stop.style.display = "inline-block"
})
 


const move=(count) => {
    const slides = document.querySelectorAll("#slider-track .slide")
    slides.forEach((slide) => {
        slide.style.transform = `translateX(calc(${count} * -100%)`
        
    });
    

}

const creatSlider = () => {

    sliderTrack.innerHTML=""
    if(window.screen.width > 992){
    let countSlider = Math.ceil(currentProduct.length / 8) 
    for (let i=0 ; i < countSlider ; i++){
        const slide = document.createElement("div")
        slide.className = "slide"
        let start= i* 8
        let end = start + 8

        slide.innerHTML =  currentProduct.slice(start , end).map(product => 
                                                     `<div class="card ${product.category}">
                                                     <img src="${product.image}" onerror="this.onerror=null ; this.src='/assets/img/error.jpg'" alt="">
                                                     <h2>${product.name}</h2>
                                                     <p class="desc">${product.description}</p>
                                                     <p class="price">${product.price}</p>
                                                    </div>`
        ).join("")

        sliderTrack.appendChild(slide)
    } 
    }

else {
   let countSlider = Math.ceil(currentProduct.length / 4) 
    for (let i=0 ; i < countSlider ; i++){
        const slide = document.createElement("div")
        slide.className = "slide"
        let start= i* 4
        let end = start + 4

        slide.innerHTML =  currentProduct.slice(start , end).map(product => 
                                                      `<div class="card ${product.category}">
                                                     <img src="${product.image}" alt="">
                                                     <h2>${product.name}</h2>
                                                     <p class="desc">${product.description}</p>
                                                     <p class="price">${product.price}</p>
                                                    </div>`
        ).join("")

        sliderTrack.appendChild(slide)
    } 
    }
    
}

prev.addEventListener("click" , () => {
    const slides = document.querySelectorAll("#slider-track .slide")
    if (count == slides.length - 1) {
        count = 0
    }
    else {
        count++
    }
 
move(count)
})

next.addEventListener("click" , () => {
    const slides = document.querySelectorAll("#slider-track .slide")
    if (count == 0) {
        count = slides.length - 1
    }
    else {
        count--
    }
 
move(count)
})

form.addEventListener("submit" , (event) => {
    event.preventDefault()
    currentProduct = products.filter(product => 
        product.name.toUpperCase().includes(searchInput.value.toUpperCase())
    );
        
        count =0 
        creatSlider()
        move(count)
       
  

})

selectInput.addEventListener("click" , () => {

    if(selectInput.value === "lower") {
          currentProduct.sort((a,b) =>  parseInt(a.price) - parseInt(b.price))
    }
    
    else if (selectInput.value === "heigher") {
           currentProduct.sort((a,b) => parseInt(b.price) - parseInt(a.price))
    }
    
        count =0 
        creatSlider()
        move(count)
   
})


btnsContainer.addEventListener("click" , (event) => {

    if(event.target.classList.contains("btn")){
        btnsContainer.querySelector(".active").classList.remove("active");
        event.target.classList.add("active");

        let filtervalue = event.target.getAttribute("id");

        if(filtervalue === "all"){
         currentProduct = [...products]
         currentProduct.sort(() => Math.random() - 0.5)
        }
        else {
            currentProduct = products.filter(product => 
            product.category == filtervalue
            );
        }
         
        count =0 
        creatSlider()
        move(count)
       
       
         }

       
        
    }

)

  