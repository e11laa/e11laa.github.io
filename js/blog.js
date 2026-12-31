/* Copy footnotes into the right margin, level with their references. The list at the end stays for narrow screens. */
(function(){
 var post=document.querySelector('.post'), list=post&&post.querySelector('.footnotes');
 if(!list)return;
 var box=document.createElement('div'); box.className='sidenotes'; box.setAttribute('aria-hidden','true');
 var notes=[].map.call(post.querySelectorAll('.post-body a.footnote'),function(ref){
  var li=document.getElementById(ref.getAttribute('href').slice(1)); if(!li)return null;
  var n=document.createElement('div'); n.className='sidenote';
  var c=li.cloneNode(true); [].forEach.call(c.querySelectorAll('.reversefootnote'),function(a){a.remove();});
  [].forEach.call(c.querySelectorAll('[id]'),function(e){e.removeAttribute('id');});
  [].forEach.call(c.querySelectorAll('a'),function(a){a.tabIndex=-1;});
  n.innerHTML='<b>'+ref.textContent+'</b>'+c.querySelector('p').innerHTML; box.appendChild(n);
  return {ref:ref,el:n};
 }).filter(Boolean);
 post.appendChild(box); post.classList.add('has-sidenotes');
 function place(){
  var top=post.getBoundingClientRect().top, floor=0;
  notes.forEach(function(o){var y=Math.max(o.ref.getBoundingClientRect().top-top-6,floor);o.el.style.top=y+'px';floor=y+o.el.offsetHeight+12;});
 }
 place(); window.addEventListener('load',place); window.addEventListener('resize',place);
 if(document.fonts)document.fonts.ready.then(place);
 if(window.ResizeObserver)new ResizeObserver(place).observe(post.querySelector('.post-body'));
})();
