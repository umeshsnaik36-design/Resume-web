document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('main > *, .panel, .info-card').forEach(el=>el.classList.add('reveal'));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const card=document.querySelector('.hero-card');
 if(card&&window.matchMedia('(pointer:fine)').matches){card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(1000px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-2px)`;});card.addEventListener('pointerleave',()=>card.style.transform='perspective(1000px) rotateY(0) rotateX(0)');}
});

// Profile photo picker: previews the selected image in this browser.
document.addEventListener("DOMContentLoaded", () => {
  const picker = document.getElementById("profileUpload");
  const preview = document.getElementById("profilePreview");
  if (!picker || !preview) return;
  picker.addEventListener("change", () => {
    const file = picker.files && picker.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      picker.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = event => { preview.src = event.target.result; };
    reader.readAsDataURL(file);
  });
});
