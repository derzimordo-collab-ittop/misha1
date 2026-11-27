(function(){
"use strict";
var cards=document.querySelectorAll(".card,.zone,.facts li");
var io=new IntersectionObserver(function(entries){
entries.forEach(function(e){
if(e.isIntersecting){e.target.style.opacity="1";e.target.style.transform="translateY(0)";io.unobserve(e.target);}
});
},{threshold:0.15});
cards.forEach(function(el){el.style.opacity="0";el.style.transform="translateY(18px)";el.style.transition="opacity .55s ease, transform .55s ease";io.observe(el);});
var back=document.createElement("button");
back.textContent="Наверх";back.setAttribute("aria-label","Наверх страницы");
back.style.cssText="position:fixed;right:20px;bottom:20px;background:#5ad1ff;color:#041424;border:none;border-radius:10px;padding:11px 16px;font-weight:700;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s;z-index:50";
document.body.appendChild(back);
back.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
window.addEventListener("scroll",function(){var s=window.scrollY>600;back.style.opacity=s?"1":"0";back.style.pointerEvents=s?"auto":"none";},{passive:true});
})();
