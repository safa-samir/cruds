var productNameInput =document.getElementById("productName")
var productPriceInput =document.getElementById("productPrice")
var productCategoryInput =document.getElementById("productCategory")
var productDiscriptionInput =document.getElementById("productDiscription")
var productImageInput =document.getElementById("productImage")
var defaultOptionInput = document.getElementById("defaultOption")
var containerElement =document.getElementById("containerElement")

var productsList = [];

//check if product exist in localStorage
if(localStorage.getItem("friProduct")){
    productsList= JSON.parse(localStorage.getItem("friProduct"))
    display(productsList)
}


//adding function
function addProduct()
{
    var product=
    {
        productName : productNameInput.value,
        productPrice : productPriceInput.value,
        productCategory : productCategoryInput.value,
        productDiscription :productDiscriptionInput.value,
        productImage :productImageInput.files[0].name
    }
    
    productsList.push(product)
    //adding to localStorage
    localStorage.setItem("friProduct",JSON.stringify(productsList))
    display(productsList)
    resetInputs()
}

//reset function 
function resetInputs(){
    productNameInput.value = " "
    productPriceInput.value= " "
    productDiscriptionInput.value =" "
    productImageInput.value=null
    defaultOptionInput.selected = true
}

//display function

function display(target){
    var productStr = ` `
    for(i=0 ; i<target.length ; i++){
        productStr+=`<div class="col">
                    <div class="item border shadow-sm my-2 p-2">
                        <div class="img-container mb-3">
                            <img class="w-100 h-100 object-fit-contain" src="images/${target[i].productImage}" alt="Airpods">
                        </div>
                        <h3 class="fs-4">${target[i].productName} </h3>
                        <p class="text-secondary mb-1">${target[i].productDiscription}</p>
                        <p><span class="fw-semibold">category :</span>${target[i].productCategory}</p>
                        <div class="parent d-flex justify-content-between">
                            <p class="fw-semibold mb-1">${target[i].productPrice} EGP</p>
                            <div class="child fs-5">
                                <i onclick="deleteItem(${i})" class="fas fa-trash-alt text-danger"></i>
                                <i class="fas fa-edit text-success"></i>
                            </div>
                        </div>
                    </div>
                </div>`
    }
    containerElement.innerHTML=productStr;
}

//delete function
function deleteItem(deletedIndex){
    productsList.splice(deletedIndex,1)
    localStorage.setItem("friProduct",JSON.stringify(productsList))
    display(productsList)
}

//search function
function searchByName(searchValue){
        var FilteredList =[]
        for(i=0 ; i<productsList.length;i++){
            if(productsList[i].productName.toLowerCase().includes(searchValue.toLowerCase())){
                FilteredList.push(productsList[i])
            }
        }
        display(FilteredList)
}