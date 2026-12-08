function toggleMenu(){const nav=document.getElementById('nav'),button=document.querySelector('.menu-btn');if(!nav)return;const isOpen=nav.classList.toggle('open');if(button)button.setAttribute('aria-expanded',String(isOpen));}
function toggleTheme(){document.body.classList.toggle('dark');try{localStorage.setItem('greenCafeTheme',document.body.classList.contains('dark')?'dark':'light')}catch(e){}}
try{if(localStorage.getItem('greenCafeTheme')==='dark')document.body.classList.add('dark')}catch(e){}
function searchContent(){const input=document.getElementById('search'),msg=document.getElementById('searchMsg');if(!input||!msg)return;const q=input.value.trim().toLowerCase(),cards=[...document.querySelectorAll('.menu-card')];let count=0;cards.forEach(card=>{const show=!q||card.dataset.search.includes(q)||card.innerText.toLowerCase().includes(q);card.hidden=!show;if(show)count++});msg.textContent=q?count+' menu item(s) found.':'';}
const slides=[['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85','Coffee moments'],['https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85','A welcoming space'],['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85','Fresh and colorful']];let slide=0;
function changeSlide(direction){const image=document.getElementById('slideImg'),caption=document.getElementById('slideCaption');if(!image||!caption)return;slide=(slide+direction+slides.length)%slides.length;image.src=slides[slide][0];caption.textContent=slides[slide][1];}
function openLightbox(img){const box=document.getElementById('lightbox'),image=document.getElementById('lightboxImg');if(!box||!image)return;image.src=img.src;box.classList.add('show');box.setAttribute('aria-hidden','false');}
function closeLightbox(){const box=document.getElementById('lightbox');if(!box)return;box.classList.remove('show');box.setAttribute('aria-hidden','true');}
function setFormMessage(msg,text,isError=true){if(!msg)return;msg.textContent=text;msg.classList.toggle('error',isError);msg.classList.toggle('success',!isError);}
function validateForm(form,type){const msg=form.querySelector('.formmsg');const value=n=>form.elements[n]?.value.trim()||'';const email=value('email'),mobile=value('mobile'),password=form.elements.password?.value||'',name=value('name'),message=value('message');
 if(type==='register'){
  if(!name){setFormMessage(msg,'You have not entered your name.');return false}if(name.length<4){setFormMessage(msg,'Your name should be at least 4 characters long.');return false}
  if(!email){setFormMessage(msg,'You have not entered your email address.');return false}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setFormMessage(msg,'Please enter a valid email address.');return false}
  if(!mobile){setFormMessage(msg,'You have not entered your mobile number.');return false}if(!/^\d{10}$/.test(mobile)){setFormMessage(msg,'Mobile number must contain exactly 10 digits.');return false}
  if(!password){setFormMessage(msg,'You have not entered a password.');return false}if(password.length<8||!/[A-Za-z]/.test(password)||!/\d/.test(password)){setFormMessage(msg,'Password needs at least 8 characters, including a letter and a number.');return false}
 }
 if(type==='login'){if(!email){setFormMessage(msg,'You have not entered your email address.');return false}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setFormMessage(msg,'Please enter a valid email address.');return false}if(!password){setFormMessage(msg,'You have not entered your password.');return false}}
 if(type==='contact'){if(!name){setFormMessage(msg,'You have not entered your name.');return false}if(name.length<4){setFormMessage(msg,'Your name should be at least 4 characters long.');return false}if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setFormMessage(msg,'Please enter a valid email address.');return false}if(mobile&&!/^\d{10}$/.test(mobile)){setFormMessage(msg,'Enter a valid 10-digit mobile number or leave it blank.');return false}if(!message){setFormMessage(msg,'You have not entered a message.');return false}}
 setFormMessage(msg,type==='contact'?'Message validated! (Demo only — not sent.)':type==='register'?'Registration details look good! (Demo only.)':'Login details look good! (Demo only.)',false);form.reset();return false;}
function ensureProductModal(){if(document.getElementById('productModal'))return;const modal=document.createElement('div');modal.className='product-modal';modal.id='productModal';modal.setAttribute('aria-hidden','true');modal.innerHTML=`<div class="product-dialog" role="dialog" aria-modal="true" aria-labelledby="productTitle"><button class="product-close" type="button" aria-label="Close details" onclick="closeProductModal()">×</button><div class="product-visual"><img id="productImage" alt="Selected menu item"></div><div class="product-info"><span class="eyebrow">FROM OUR KITCHEN</span><h2 id="productTitle"></h2><div class="product-price" id="productPrice"></div><p class="product-description" id="productDescription"></p><div class="review-list"><h3>Customer reviews</h3><div id="reviewItems"></div></div><form class="review-form" id="reviewForm"><h3>Write a review</h3><input name="reviewer" placeholder="Your name" maxlength="50" required><select name="rating" aria-label="Rating"><option value="5">★★★★★ — Excellent</option><option value="4">★★★★☆ — Very good</option><option value="3">★★★☆☆ — Good</option><option value="2">★★☆☆☆ — Could be better</option><option value="1">★☆☆☆☆ — Poor</option></select><textarea name="reviewText" placeholder="Share what you thought about this item..." maxlength="400" required></textarea><button class="button button-green" type="submit">Submit review ↗</button><p class="review-message" id="reviewMessage" aria-live="polite"></p></form></div></div>`;modal.addEventListener('click',e=>{if(e.target===modal)closeProductModal()});document.body.appendChild(modal);document.getElementById('reviewForm').addEventListener('submit',submitReview);}
let activeProduct='';function openProductCard(card){ensureProductModal();const img=card.querySelector('.card-image img'),title=card.querySelector('.card-title h3')?.textContent||'Menu item',price=card.querySelector('.card-title strong')?.textContent||'',description=card.querySelector('.card-body>p')?.textContent||'',tag=card.querySelector('.tag')?.textContent||'';activeProduct=title;document.getElementById('productImage').src=img?.src||'';document.getElementById('productImage').alt=img?.alt||title;document.getElementById('productTitle').textContent=title;document.getElementById('productPrice').textContent=price;document.getElementById('productDescription').textContent=(tag?tag+' · ':'')+description;renderReviews();const modal=document.getElementById('productModal');modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeProductModal(){const modal=document.getElementById('productModal');if(!modal)return;modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function getReviews(){try{return JSON.parse(localStorage.getItem('greenCafeReviews')||'{}')[activeProduct]||[]}catch(e){return []}}
function renderReviews(){const target=document.getElementById('reviewItems');if(!target)return;const reviews=getReviews();target.innerHTML=reviews.length?reviews.map(r=>`<div class="review-item"><strong>${escapeHTML(r.name)} <span style="color:var(--gold)">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></strong><p>${escapeHTML(r.text)}</p></div>`).join(''):'<p class="product-description">No reviews yet. Be the first to share your thoughts!</p>';}
function escapeHTML(text){return String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function submitReview(event){event.preventDefault();const form=event.currentTarget,name=form.elements.reviewer.value.trim(),text=form.elements.reviewText.value.trim(),rating=Number(form.elements.rating.value),msg=document.getElementById('reviewMessage');if(!name){msg.textContent='Please enter your name.';return}if(name.length<2){msg.textContent='Name should be at least 2 characters.';return}if(!text){msg.textContent='Please write your review.';return}try{const all=JSON.parse(localStorage.getItem('greenCafeReviews')||'{}');all[activeProduct]=all[activeProduct]||[];all[activeProduct].unshift({name,text,rating});localStorage.setItem('greenCafeReviews',JSON.stringify(all));form.reset();msg.textContent='Thank you! Your review has been added on this browser.';renderReviews()}catch(e){msg.textContent='Could not save review in this browser.'}}
document.addEventListener('click',event=>{const card=event.target.closest('.menu-card');if(card&&document.getElementById('menuCards'))openProductCard(card)});document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeLightbox();closeProductModal()}if((event.key==='Enter'||event.key===' ')&&event.target.matches('.menu-card')){event.preventDefault();openProductCard(event.target)}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox()});document.addEventListener('click',event=>{const nav=document.getElementById('nav'),button=document.querySelector('.menu-btn');if(nav&&button&&nav.classList.contains('open')&&!nav.contains(event.target)&&!button.contains(event.target)){nav.classList.remove('open');button.setAttribute('aria-expanded','false')}});


// Field-by-field validation for both registration and Welcome back forms.
function accountFieldMessage(input,type){
 const value=input.value.trim();
 if(input.name==='email') return !value?'You have not entered your email address.':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?'Please enter a valid email address.':'';
 if(input.name==='name') return !value?'You have not entered your name.':value.length<4?'Your name should be at least 4 characters long.':'';
 if(input.name==='mobile') return !value?'You have not entered your mobile number.':!/^\d{10}$/.test(value)?'Mobile number must contain exactly 10 digits.':'';
 if(input.name==='password'){
  if(!value)return 'You have not entered your password.';
  if(type==='register'&&(value.length<8||!/[A-Za-z]/.test(value)||!/[0-9]/.test(value)))return 'Password needs 8+ characters, including a letter and a number.';
 }
 return '';
}
function showAccountFieldError(input,type){
 const error=input.parentElement.querySelector('.field-error');
 if(!error)return true;
 const message=accountFieldMessage(input,type);
 error.textContent=message;
 input.setAttribute('aria-invalid',message?'true':'false');
 return !message;
}
function validateForm(form,type){
 const fields=(type==='register'?['name','email','mobile','password']:['email','password']).map(name=>form.elements[name]);
 let valid=true;
 fields.forEach(input=>{if(input&&!showAccountFieldError(input,type))valid=false;});
 // Keep feedback beside each input; do not show a combined error below the button.
 const msg=form.querySelector('.formmsg');
 if(msg){msg.textContent='';msg.classList.remove('error','success');}
 if(valid&&msg){msg.textContent=type==='register'?'Registration details look good! (Demo only.)':'Login details look good! (Demo only.)';msg.classList.add('success');}
 return false; // Demo form: validate locally without submitting to a server.
}
function handleAccountFieldEdit(input){
 const form=input.closest('form');
 if(!form)return;
 const type=form.getAttribute('onsubmit')?.includes("'register'")?'register':'login';
 // Once the user starts correcting a field, update that field's own message only.
 showAccountFieldError(input,type);
}
document.addEventListener('input',event=>{
 const input=event.target;
 if(input.matches('.forms form input[name]')&&input.parentElement.querySelector('.field-error'))handleAccountFieldEdit(input);
});
document.addEventListener('blur',event=>{
 const input=event.target;
 if(input.matches('.forms form input[name]')&&input.parentElement.querySelector('.field-error'))handleAccountFieldEdit(input);
},true);
