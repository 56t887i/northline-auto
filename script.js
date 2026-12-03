const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelector('.booking-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const msg=e.currentTarget.querySelector('.form-message');
  msg.textContent='Спасибо! Это демонстрационная форма — заявка никуда не отправлена.';
  e.currentTarget.reset();
});
