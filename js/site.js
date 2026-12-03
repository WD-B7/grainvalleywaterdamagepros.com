(function(){
 var b=document.querySelector('.navtoggle'),m=document.getElementById('mobile-menu');
 if(!b||!m)return;
 function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'✕':'☰';}
 b.addEventListener('click',function(){set(!m.classList.contains('open'));});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
 window.addEventListener('resize',function(){if(window.innerWidth>900)set(false);});
})();
