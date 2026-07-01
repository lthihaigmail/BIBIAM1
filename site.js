/* BIBIAM — shared behaviour: year, sticky nav, mobile menu, bilingual, reveal, to-top */
(function(){
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  var nav=document.getElementById('nav');
  if(nav){var onScroll=function(){nav.classList.toggle('solid',window.scrollY>40);};onScroll();addEventListener('scroll',onScroll,{passive:true});}

  var burger=document.getElementById('burger'),mobile=document.getElementById('mobile');
  if(burger&&mobile){
    var toggle=function(){var o=mobile.classList.toggle('open');burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';};
    burger.addEventListener('click',toggle);
    mobile.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){if(mobile.classList.contains('open'))toggle();});});
  }

  /* ---------- BILINGUAL (EN / VI) ---------- */
  var KEY='bibiam-lang';
  function apply(lang){
    document.documentElement.lang=(lang==='vi'?'vi':'en');
    document.querySelectorAll('[data-en]').forEach(function(el){
      var t=el.getAttribute('data-'+lang);
      if(t!==null) el.textContent=t;
    });
    document.querySelectorAll('.lang-toggle button').forEach(function(b){
      b.classList.toggle('on', b.getAttribute('data-lang')===lang);
    });
    try{localStorage.setItem(KEY,lang);}catch(e){}
  }
  var saved='en'; try{saved=localStorage.getItem(KEY)||'en';}catch(e){}
  document.querySelectorAll('.lang-toggle button').forEach(function(b){
    b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});
  });
  apply(saved);

  /* ---------- REVEAL — eager + failsafe ---------- */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px -30px 0px'});
  document.querySelectorAll('.up,.spine,.lattice').forEach(function(el){io.observe(el);});
  var rv=function(){document.querySelectorAll('.up:not(.in),.reveal:not(.in)').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight*1.05)e.classList.add('in');});};
  requestAnimationFrame(rv);addEventListener('scroll',rv,{passive:true});
  setTimeout(function(){document.querySelectorAll('.up,.reveal,.lattice').forEach(function(e){e.classList.add('in');});},1400);

  /* ---------- BACK TO TOP ---------- */
  var t=document.getElementById('toTop');
  if(t){var f=function(){t.classList.toggle('show',scrollY>600);};f();addEventListener('scroll',f,{passive:true});t.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});});}

  /* ---------- CONTACT FORM (no backend — mailto compose) ---------- */
  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var f=form.elements;
      var subj=encodeURIComponent('BIBIAM — '+((f['name']&&f['name'].value)||'Enquiry'));
      var body=encodeURIComponent(
        'Name: '+((f['name']&&f['name'].value)||'')+'\n'+
        'Company: '+((f['company']&&f['company'].value)||'')+'\n'+
        'Email: '+((f['email']&&f['email'].value)||'')+'\n\n'+
        ((f['message']&&f['message'].value)||''));
      var msg=document.getElementById('formMsg'); if(msg) msg.classList.add('show');
      window.location.href='mailto:hello@bibiam.group?subject='+subj+'&body='+body;
    });
  }
})();
