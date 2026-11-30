

var btn = document.getElementById("btn")
var form = document.getElementById("form")
var diiv = document.getElementById("div")

form.addEventListener("submit", (e) => {
    e.preventDefault()
var namee = document.getElementById("name").value.trim()
var text = document.getElementById("text").value.trim()
var texta = document.getElementById("textarea").value.trim()
var email = document.getElementById("email").value.trim()
    if (namee == "" || text == "" || email == "" || texta == "") {
        console.log('empty')
        diiv.innerHTML = "please fill the blank"
        diiv.style.color = "red"
        return false;

    }


    if (!email.includes("@") || !email.includes(".")) {
        console.log('email')
        diiv.innerHTML = "<h1>your email dont have @ or .</h1>"
        return false;
    } 
     diiv.innerHTML = "<h1>Submitted Successfully</h1>"
      diiv.style.color = "green"
    return true;



})
