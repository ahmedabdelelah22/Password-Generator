const passwordBox = document.querySelector("#password"); 
const createBtn = document.querySelector("#create"); 
const copyText = document.querySelector(".copy"); 


const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerCase = "abcdefghijklmnopqrstuvwxyz"
const symbol ="<=>?@()*!#$%&/._-";
const number ="0123456789";


const allchars = upperCase+lowerCase+symbol+number;


function createPassword(){
  let password = ""; 
  password+= upperCase[Math.floor(Math.random() * upperCase.length)]
  password+= lowerCase[Math.floor(Math.random() * lowerCase.length)]
  password+= symbol[Math.floor(Math.random() * symbol.length)]
  password+= number[Math.floor(Math.random() * number.length)]

  
   for( password.length ; password.length < 12; password.length++){
   password+= allchars[Math.floor(Math.random() * allchars.length)]
    
  }
  passwordBox.value= password;
}

createBtn.addEventListener("click",
  createPassword)

  copyText.addEventListener("click",()=>{
    passwordBox.select();
    navigator.clipboard.writeText(passwordBox.value);
    passwordBox.value= "" 
  })

