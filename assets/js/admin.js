
let products = JSON.parse(localStorage.getItem("products")) ||  []
let lastID = parseInt(localStorage.getItem("lastID")) || 0
let currentID = 0

const form = document.querySelector("#formProdact")
const tbody = document.querySelector("#tableProduct tbody")
const nameInput  = document.querySelector("#product-name")
const descInput = document.querySelector("#description")
const priceInput =document.querySelector("#product-price")
const categorySelect = document.querySelector("#category")
const imageUrl = document.querySelector("#product-image")
const btn1 = document.querySelector("#btn1")
const btn2 = document.querySelector("#btn2")
const btn3 = document.querySelector("#btn3")

const overlay = document.querySelector("#overlay")
const formUpdate = document.querySelector("#overlay #formProdact ")
const nameInput2  = document.querySelector(" #overlay #product-name")
const descInput2 = document.querySelector(" #overlay #description")
const priceInput2 =document.querySelector(" #overlay #product-price")
const categorySelect2 = document.querySelector("#overlay #category")
const imageUrl2 = document.querySelector("#overlay #product-image")
 
 
 
const read = () => {
    tbody.innerHTML =""
    products.forEach(product => {
        tbody.innerHTML += `<tr id="row${product.id}" >

                            <td>${product.id}</td>
                            <td>${product.name}</td>
                            <td>${product.description}</td>
                            <td>${product.price}</td>
                            <td>${product.category}</td>
                            <td><img src="${product.image}"  alt="image for product" style="width:60px"></td>
                            <td class="btns"><button class="edit"  onclick="editproduct(${product.id})">Edit</button>
                            <button class="delete"  onclick= deletproduct(${product.id})>Delete</button> </td>
                                </tr>`
                           
        
    });
}
 
form.addEventListener("submit" , event =>{
    event.preventDefault()
    
    let newproduct = {
      id : lastID + 1 ,
      name : nameInput.value ,
      description: descInput.value ,
      price :priceInput.value ,
      category : categorySelect.value,
      image :imageUrl.value   
    }

    products[products.length] = newproduct
    lastID++

    localStorage.setItem("products",JSON.stringify(products))
    localStorage.setItem("lastID",JSON.stringify(lastID))
    nameInput.value =""
    descInput.value=""
    priceInput.value =""
    categorySelect.value=""
   imageUrl.value  =""

    read()
})

const deletproduct= (id) => {

    let newarr=[]
    let index =0
    for (let i=0 ; i < products.length ; i++) {
        if(products[i].id == id) {
            continue
        }
    newarr[index] = products[i]
    index++
    }
    products = newarr 
    localStorage.setItem("products" , JSON.stringify(products))
    read()
}

const editproduct = (id) => {
/*     currentID = id
     btn1.classList.toggle("hidden")
     btn2.classList.toggle("hidden")
    for (let i=0; i <products.length ; i++) {
        if(products[i].id == id) {
             nameInput.value = products[i].name       
             descInput.value = products[i].description     
             priceInput.value = products[i].price
             categorySelect.value = products[i].category 
             imageUrl.value = products[i].image   
        }
    } */

    overlay.classList.remove("hidden")
    currentID = id
     for (let i=0; i <products.length ; i++) {
        if(products[i].id == id) {
             nameInput2.value = products[i].name       
             descInput2.value = products[i].description     
             priceInput2.value = products[i].price
             categorySelect2.value = products[i].category 
             imageUrl2.value = products[i].image   
        }
    }
  
  
 }

  
btn2.addEventListener("click" , event => {
        event.preventDefault()
       for(let i =0 ; i < products.length ; i++) {
            if (products[i].id == currentID) {
                products[i].name =  nameInput2.value
                products[i].description =  descInput2.value
                products[i].price = priceInput2.value
                products[i].category = categorySelect2.value
                products[i].image = imageUrl2.value
                
                localStorage.setItem("products" , JSON.stringify(products))
                read()
                 
            }     

        } 
            nameInput.value =""
            descInput.value =""
            priceInput.value =""
            categorySelect.value=""
            imageUrl.value =""
            overlay.classList.add("hidden")
          
         
    }) 

btn3.addEventListener("click" , (event) => {
event.preventDefault()
overlay.classList.add("hidden")
})
overlay.addEventListener("click" , (event) => {
if(event.target == overlay) {
    overlay.classList.add("hidden")
}
})
read()

 
 
 
 