var bookNameInput= document.getElementById('bookname')
var bookUrlInput= document.getElementById('url')
 

var allbook
if(localStorage.getItem("bookcontainer")===null){
   allbook=[]
}
else{
   allbook=JSON.parse(localStorage.getItem("bookcontainer"))
   display()
}






function addbook(){
    var book={
        name:bookNameInput.value ,
        url:bookUrlInput.value ,
    }
    allbook.push(book)
    console.log(allbook)
    localStorage.setItem("bookcontainer",JSON.stringify(allbook))
clearInput();  
display();  
}


function clearInput(){
    bookNameInput.value=null
    bookUrlInput.value=null
}
function display(){
    var crtona=""
    for(var i=0; i<allbook.length ; i++ ){
     cartona=` <tbody id="bookdata">
             <tr>
                <td>${i+1}</td>
                <td>${allbook[i].name}</td>              
                <td>
                  <button class="btn btn-visit btn2" data-index="0">
                    <i class="fa-solid fa-eye pe-2"></i>Visit
                  </button>
                </td>
                <td>
                  <button onclick="deletebook(${i})" class="btn btn-delete pe-2 btn3" data-index="0">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                  </button>
                </td>
            </tr>
            </tbody>`
    }
document.getElementById("bookdata").innerHTML=cartona    
}


function deletebook(index){
   allbook.splice(index ,1)
   localStorage.setItem("bookcontainer",JSON.stringify(allbook))
    display()
}



function validateName(){
var regexName=/^[A-Z][a-z]{4,7}$/
var bookName=bookNameInput.value
if(regexName.test(bookName)==true){
    console.log("match")
    bookNameInput.classList.add("is-valid")
    bookNameInput.classList.remove("is-invalid")
}
else{
    console.log("no match")
    bookNameInput.classList.add("is-invalid")
    bookNameInput.classList.remove("is-valid")
}
}



function validateUrl(){
var regexName=/^https?:\/\/(www\.)?[a-z]{3,}\.com$/
var bookurl=bookUrlInput.value
if(regexName.test(bookurl)==true){
    console.log("match")
    bookUrlInput.classList.add("is-valid")
    bookUrlInput.classList.remove("is-invalid")
}
else{
    console.log("no match")
    bookUrlInput.classList.add("is-invalid")
    bookUrlInput.classList.remove("is-valid")
}
}