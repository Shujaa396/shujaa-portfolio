document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll('[data-demo-cta]').forEach(el=>el.addEventListener('click',()=>{window.location.href='https://shujaa-portfolio.vercel.app/#contact'}));
