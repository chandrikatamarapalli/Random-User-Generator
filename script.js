

var card = document.querySelector(".card")
var loader = document.querySelector(".loader")
var button = document.querySelector(".header button")
var photo = document.querySelector(".card img")
var fullName = document.querySelector(".card h2")
var email = document.querySelector(".card .email")
var phn = document.querySelector(".card .phn")
var gender = document.querySelector(".card .gender")

card.style.display="none"
button.addEventListener("click",function(){
    if(card.style.display==="flex"){
        card.style.display="none"
        loader.style.display="flex"
    }
    loader.innerHTML="Loading.."
    setTimeout(async()=>{
        const response=await fetch("https://randomuser.me/api/")
        const temp = await response.json()
        const data = await temp.results[0]
        console.log(temp)
        photo.src = data.picture.medium
        gender.textContent=data.gender
        fullName.textContent=data.name.title+"."+data.name.first+" "+data.name.last
        email.textContent=data.email
        phn.textContent=data.phone
        loader.innerHTML="Ready.."
        loader.style.display="none"
        card.style.display="flex"
    },1500)
})
