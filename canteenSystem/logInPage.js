function chkbtn(){
    let email=document.getElementsByClassName("input")[0];
    let pass=document.getElementsByClassName("Pass")[0];
     
    if(email.value=="Prince@gmail.com" && pass.value=="prince@123"){
        window.location.href="home.html";
    }else{
        
        let wrong=document.getElementsByClassName("wrong")[0];
        email.value='';
        wrong.value='';
        wrong.placeholder='Email or Password is incorrect!!';
    }

}