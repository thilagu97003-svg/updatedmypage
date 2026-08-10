const menuBtn=document.getElementById("menuBtn");
const navList=document.getElementById("navList");
const themeBtn=document.getElementById("themeBtn");
const topBtn=document.getElementById("top");
menuBtn.addEventListener("click",()=>{navList.classList.toggle("open");const i=menuBtn.querySelector("i");i.classList.toggle("fa-bars");i.classList.toggle("fa-xmark")});
document.querySelectorAll(".nav-list a").forEach(a=>a.addEventListener("click",()=>navList.classList.remove("open")));
themeBtn.addEventListener("click",()=>{document.body.classList.toggle("dark");const i=themeBtn.querySelector("i");const d=document.body.classList.contains("dark");i.classList.toggle("fa-moon",!d);i.classList.toggle("fa-sun",d);localStorage.setItem("theme",d?"dark":"light")});
if(localStorage.getItem("theme")==="dark"){document.body.classList.add("dark");themeBtn.querySelector("i").classList.replace("fa-moon","fa-sun")}
window.addEventListener("scroll",()=>{topBtn.classList.toggle("show",scrollY>400)});
topBtn.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("msg").textContent="Thank you! Connect this form to Formspree, EmailJS, or your backend to receive messages.";e.target.reset()});
