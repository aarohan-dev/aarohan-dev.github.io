const PAGES=[['index.html','Home'],['about-us.html','About Us'],['achievements.html','Achievements'],['contact-us.html','Contact Us'],['sponsors.html','Sponsors']];
const YT='https://www.youtube.com/@FTC_PhotonPhoenix',IG='https://instagram.com';
const SLIDES=['IMG_0383','IMG_0387','IMG_0386','IMG_0385','IMG_0384','IMG_0460'].map(n=>`assets/images/${n}.jpg`);

/* shared header, nav and footer */
(function(){
  const cur=location.pathname.split('/').pop()||'index.html';
  const links=PAGES.map(([h,t])=>`<a href="${h}"${h===cur?' class="active" aria-current="page"':''}>${t}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#main">Skip to content</a><header class="banner"><h1>PHOTON PHOENIX FTC</h1><p>“Blaze like a Phoenix, Shine like a Photon”</p></header><nav aria-label="Main">${links}</nav>`);
  document.body.insertAdjacentHTML('beforeend',`<footer><p><strong>Photon Phoenix FTC — Team #32086</strong></p><p>“Blaze like a Phoenix, Shine like a Photon”</p><p><a href="contact-us.html">Contact Us</a>·<a href="${YT}" target="_blank" rel="noopener">YouTube</a>·<a href="${IG}" target="_blank" rel="noopener">Instagram</a></p><p class="small">© ${new Date().getFullYear()} Photon Phoenix. All rights reserved.</p></footer>`);
})();

/* team photos: show an initial if the image is missing */
document.querySelectorAll('.card>img').forEach(img=>{
  const swap=()=>{const d=document.createElement('div');d.className='ph';d.setAttribute('role','img');d.setAttribute('aria-label',img.alt);d.textContent=img.alt.charAt(0);img.replaceWith(d)};
  img.addEventListener('error',swap);
  if(img.complete&&!img.naturalWidth)swap();
});

/* carousel */
(function(){
  const front=document.getElementById('slideFront'),back=document.getElementById('slideBack'),box=document.getElementById('dots');
  if(!front)return;
  SLIDES.forEach(s=>{new Image().src=s});
  let i=0,busy=false,timer;
  const dots=SLIDES.map((_,n)=>{const b=document.createElement('button');b.type='button';b.className='dot'+(n?'':' active');b.setAttribute('aria-label','Show image '+(n+1));b.onclick=()=>go(n);box.appendChild(b);return b});
  function restart(){clearInterval(timer);timer=setInterval(()=>go(i+1),5000)}
  function go(n){
    n=(n+SLIDES.length)%SLIDES.length;
    if(busy||n===i)return;          /* ignoring clicks mid-fade is the anti-spam guard */
    busy=true;i=n;
    dots.forEach((d,k)=>d.classList.toggle('active',k===i));
    back.src=SLIDES[i];front.style.opacity='0';
    setTimeout(()=>{front.style.transition='none';front.src=SLIDES[i];front.style.opacity='1';
      setTimeout(()=>{front.style.transition='';busy=false},50)},800);
    restart();
  }
  document.getElementById('prev').onclick=()=>go(i-1);
  document.getElementById('next').onclick=()=>go(i+1);
  restart();
})();
