/* light / dark: follows the phone until you choose; nothing is tracked, nothing is sent */
(function(){var d=document.documentElement,mq=matchMedia("(prefers-color-scheme: dark)"),k="mkweb.theme";
 function get(){try{return localStorage.getItem(k)||""}catch(e){return ""}}
 function set(){var v=get()||(mq.matches?"dark":"light");d.setAttribute("data-theme",v);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=v==="dark"?"#0E0E13":"#F1F1F4"}
 set();if(mq.addEventListener)mq.addEventListener("change",set);
 window.mkTheme=function(){var v=d.getAttribute("data-theme")==="dark"?"light":"dark";try{localStorage.setItem(k,v)}catch(e){}set()};
 addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".thm").forEach(function(b){b.addEventListener("click",window.mkTheme)})})})();
/* the menu on phones and tablets */
addEventListener("DOMContentLoaded",function(){var b=document.querySelector(".mnb"),n=document.getElementById("nav");if(!b||!n)return;
 function set(v){n.classList.toggle("on",v);b.setAttribute("aria-expanded",v);b.setAttribute("aria-label",v?"Close menu":"Menu")}
 b.addEventListener("click",function(e){e.stopPropagation();set(!n.classList.contains("on"))});n.addEventListener("click",function(){set(false)});document.addEventListener("click",function(e){if(!n.contains(e.target))set(false)});
 addEventListener("keydown",function(e){if(e.key==="Escape"&&n.classList.contains("on")){set(false);b.focus()}});addEventListener("scroll",function(){if(n.classList.contains("on"))set(false)},{passive:true})});
