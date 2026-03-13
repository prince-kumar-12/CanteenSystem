function signup(){

let inputs = document.querySelectorAll("input")

let name = inputs[0].value
let email = inputs[1].value
let password = inputs[2].value
let confirm = inputs[3].value

if(name=="" || email=="" || password==""){
alert("Please fill all fields")
return
}

if(password !== confirm){
alert("Passwords do not match")
return
}

alert("Account Created Successfully")

}