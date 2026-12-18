/* =========================
   HABIBCOIN SCRIPT
========================= */





// =========================
// MOBILE HAMBURGER MENU
// =========================


const hamburger =
document.getElementById("hamburger");


const navLinks =
document.getElementById("navLinks");



if(hamburger){


hamburger.addEventListener(
"click",
()=>{


navLinks.classList.toggle("active");



hamburger.classList.toggle("open");



});



}









// =========================
// CLOSE MENU WHEN LINK CLICKED
// =========================


const menuLinks =
document.querySelectorAll(".nav-links a");



menuLinks.forEach((link)=>{


link.addEventListener(
"click",
()=>{


if(navLinks){


navLinks.classList.remove("active");


}


});


});









// =========================
// SCROLL REVEAL
// =========================


const revealElements =
document.querySelectorAll(".reveal");



function revealOnScroll(){



revealElements.forEach(
(element)=>{


const position =
element.getBoundingClientRect().top;



const screenHeight =
window.innerHeight - 100;



if(position < screenHeight){


element.classList.add("active");


}



});


}



window.addEventListener(
"scroll",
revealOnScroll
);



revealOnScroll();









// =========================
// COPY CONTRACT ADDRESS
// =========================


function copyContract(){



const contract =
document.getElementById("contract");



if(contract){



navigator.clipboard.writeText(
contract.innerText
);



alert(
"Contract address copied!"
);



}



}









// =========================
// WALLET CONNECTION
// =========================


const walletButtons =
document.querySelectorAll(".wallet-btn");



walletButtons.forEach(
(button)=>{



button.addEventListener(
"click",
()=>{


alert(
"Wallet connection coming soon 🚀"
);



});


});









// =========================
// BUY BUTTON ACTIONS
// =========================


const buttons =
document.querySelectorAll("button");



buttons.forEach(
(button)=>{



button.addEventListener(
"click",
()=>{



let text =
button.innerText;



if(text.includes("Phantom")){


alert(
"Opening Phantom Wallet soon 🚀"
);


}



if(text.includes("Jupiter")){


alert(
"Opening Jupiter Swap soon 🚀"
);


}



if(text.includes("Raydium")){


alert(
"Opening Raydium soon 🚀"
);


}



if(text.includes("Telegram")){


alert(
"Telegram community coming soon"
);


}



if(text.includes("Discord")){


alert(
"Discord community coming soon"
);


}



});


});









// =========================
// COIN ROTATION EFFECT
// =========================


const coin =
document.querySelector(".coin");



if(coin){



coin.addEventListener(
"mouseenter",
()=>{


coin.style.transform =
"rotateY(360deg)";

coin.style.transition =
"1s";


});




coin.addEventListener(
"mouseleave",
()=>{


coin.style.transform =
"rotateY(0deg)";


});



}









// =========================
// NAVBAR SHADOW ON SCROLL
// =========================


const nav =
document.querySelector("nav");



window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 50){


nav.style.boxShadow =
"0 0 30px rgba(255,215,0,.25)";


}

else{


nav.style.boxShadow =
"none";


}



});