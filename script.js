// Bilder fra Wikimedia Commons (NASA/ESA/ESO, fri bruk)
const W=(f,w=800)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=${w}`;
const $=s=>document.querySelector(s);
const img=(f,alt)=>`<img src="${W(f)}" alt="${alt}" loading="lazy" onerror="this.classList.add('noimg');this.removeAttribute('src')">`;

// Meny: marker aktiv side + mobilmeny
document.querySelectorAll('nav a[data-p]').forEach(a=>{if(a.dataset.p===document.body.dataset.page)a.classList.add('on')});
$('.burger').onclick=()=>$('nav').classList.toggle('vis');

const shows=[
 {n:'Reisen til Mars',k:['12:00','16:00'],t:'30 min',f:'OSIRIS_Mars_true_color.jpg',d:'Fly fra Jorda til Olympus Mons, den høyeste vulkanen i solsystemet.',tid:'Hver dag kl. 12 og 16'},
 {n:'Stjernenes fødsel',k:['14:00'],t:'40 min',f:'Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',d:'Se hvordan stjerner blir til i gass- og støvskyer, med bilder fra Hubble.',tid:'Hver dag kl. 14'},
 {n:'Måneferden 1969',helg:1,k:['11:00','17:00'],t:'25 min',f:'Aldrin_Apollo_11_original.jpg',d:'Bli med Apollo 11 fra oppskyting til de første skrittene på Månen.',tid:'Helg kl. 11 og 17'}];
const priser={'Voksen':179,'Barn (4–15 år)':99,'Student':139,'Familie (2+2)':449};

const planets=[
 ['Merkur','Mercury_in_true_color.jpg','Nærmest sola. Et år varer bare 88 døgn, men en dag er lengre enn et år.','4 879 km',58,'0'],
 ['Venus','Venus-real_color.jpg','Den varmeste planeten, rundt 465 °C, fordi den tykke atmosfæren holder på varmen.','12 104 km',108,'0'],
 ['Jorden','The_Earth_seen_from_Apollo_17.jpg','Bildet «Blue Marble» ble tatt av Apollo 17 i 1972. Den eneste kjente planeten med liv.','12 742 km',150,'1'],
 ['Mars','OSIRIS_Mars_true_color.jpg','Rød på grunn av rust i jorda. Olympus Mons er nesten tre ganger så høy som Mount Everest.','6 779 km',228,'2'],
 ['Jupiter','Jupiter_and_its_shrunken_Great_Red_Spot.jpg','Den største planeten. Den røde flekken er en storm som er større enn Jorda.','139 820 km',778,'over 90'],
 ['Saturn','Saturn_during_Equinox.jpg','Ringene består av is og stein. Planeten har lavere tetthet enn vann.','116 460 km',1434,'over 270'],
 ['Uranus','Uranus2.jpg','Ligger nesten på siden og ruller rundt sola.','50 724 km',2871,'over 25'],
 ['Neptun','Neptune_Full.jpg','Har de kraftigste vindene i solsystemet, over 2 000 km/t.','49 244 km',4495,'16']];
const gravity={Månen:.165,Mars:.38,Jupiter:2.53,Saturn:1.06,Neptun:1.14,Pluto:.063};
// Bestillinger lagres i nettleseren (localStorage)
const KEY='stjerne-bestillinger';
const lesB=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const lagreB=b=>{try{localStorage.setItem(KEY,JSON.stringify(b))}catch{}};
const facts=['Lyset fra sola bruker rundt 8 minutter og 20 sekunder til Jorda.','Fotsporene på Månen kan bli liggende i millioner av år, fordi det ikke er vind der.','En teskje med materie fra en nøytronstjerne ville veid milliarder av tonn.','Melkeveien har mellom 100 og 400 milliarder stjerner.','Venus snurrer motsatt vei av de fleste planeter, så sola står opp i vest.','Nordlyset over Hamar er partikler fra sola som treffer atmosfæren.'];

// HJEM
if($('#next')){const s=shows[0];$('#next').innerHTML=`${img(s.f,s.n)}<div><h3>${s.n}</h3><p>Planetarieshow, ${s.t}. ${s.tid}.</p><p class="price">Fra ${priser['Barn (4–15 år)']} kr</p></div>`;
 $('#factbtn').onclick=()=>{const p=$('#fact');p.style.opacity=0;setTimeout(()=>{let f;do f=facts[Math.floor(Math.random()*facts.length)];while(f===p.textContent);p.textContent=f;p.style.opacity=1},300)};
 const vekt=()=>{const kg=+$('#kg').value||0;$('#wout').innerHTML=Object.entries(gravity).map(([k,g])=>`<div>${k}<b>${(kg*g).toFixed(1)} kg</b></div>`).join('')};
 $('#kg').oninput=vekt;vekt();}

// SHOW + BILLETTER
if($('#shows')){$('#shows').innerHTML=shows.map(s=>`<article class="show">${img(s.f,s.n)}<div><h3>${s.n}</h3><p>${s.d}</p><p>${s.t} · ${s.tid}</p><a href="#billett" class="btn small" data-s="${s.n}">Kjøp billett</a></div></article>`).join('');
 $('#valg').innerHTML=shows.map(s=>`<option>${s.n}</option>`).join('');
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>$('#valg').value=b.dataset.s);
 const ant={};Object.keys(priser).forEach(k=>ant[k]=0);
 const tegn=()=>{$('#types').innerHTML=Object.entries(priser).map(([k,p])=>`<div class="trow"><span>${k}<br><small>${p} kr</small></span><span><button data-k="${k}" data-d="-1" aria-label="Færre">−</button><span class="q">${ant[k]}</span><button data-k="${k}" data-d="1" aria-label="Flere">+</button></span></div>`).join('');
  $('#total').textContent=Object.entries(ant).reduce((s,[k,n])=>s+n*priser[k],0)+' kr';
  document.querySelectorAll('.trow button').forEach(b=>b.onclick=()=>{ant[b.dataset.k]=Math.max(0,ant[b.dataset.k]+ +b.dataset.d);tegn()})};
 tegn();
 const iDag=new Date().toISOString().slice(0,10);$('#dato').min=iDag;$('#dato').value=iDag;
 const tider=()=>{const s=shows.find(x=>x.n===$('#valg').value);$('#tid').innerHTML=s.k.map(k=>`<option>${k}</option>`).join('')};
 $('#valg').onchange=tider;document.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',tider));tider();
 $('#buy').onclick=()=>{const sum=Object.entries(ant).reduce((s,[k,n])=>s+n*priser[k],0),s=shows.find(x=>x.n===$('#valg').value),
  d=$('#dato').value,dag=new Date(d+'T12:00').getDay(),navn=$('#navn').value.trim(),ep=$('#epost').value.trim();
  const feil=!sum?'Velg minst én billett.':!d||d<iDag?'Velg en dato fra i dag og framover.':dag===1?'Vi har stengt på mandager. Velg en annen dag.':
   s.helg&&dag%6?`«${s.n}» vises bare i helgene.`:!navn?'Skriv inn navnet ditt.':!/^\S+@\S+\.\S+$/.test(ep)?'Skriv inn en gyldig e-post.':'';
  if(feil){$('#msg').textContent=feil;return}
  const b=lesB();b.push({id:Date.now(),laget:new Date().toISOString(),navn,epost:ep,show:s.n,dato:d,tid:$('#tid').value,
   billetter:Object.fromEntries(Object.entries(ant).filter(([,n])=>n)),sum});lagreB(b);
  $('#msg').textContent=`Takk, ${navn}! Billetter til «${s.n}» ${new Date(d+'T12:00').toLocaleDateString('no-NO')} kl. ${$('#tid').value} er reservert. Totalt ${sum} kr. Betal i kassen.`;
  Object.keys(ant).forEach(k=>ant[k]=0);tegn();}}

// UTSTILLING
if($('#planets')){$('#planets').innerHTML=planets.map((p,i)=>`<button class="planet" data-i="${i}">${img(p[1],p[0])}<h3>${p[0]}</h3><span>${p[4]} mill. km fra sola</span></button>`).join('');
 const d=$('#pd');document.querySelectorAll('.planet').forEach(b=>b.onclick=()=>{const p=planets[b.dataset.i];
  $('#pimg').src=W(p[1]);$('#pimg').alt=p[0];$('#pname').textContent=p[0];$('#ptext').textContent=p[2];
  $('#pstats').innerHTML=`<li>Diameter: ${p[3]}</li><li>Avstand fra sola: ${p[4]} mill. km</li><li>Måner: ${p[5]}</li>`;d.showModal()});
 $('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
 $('#dist').innerHTML=planets.map(p=>`<div><span>${p[0]}</span><i style="width:${p[4]/4495*80}%"></i></div>`).join('');}

// BESØK
if($('#open')){const n=new Date(),dag=n.getDay(),t=n.getHours();const [a,b]=dag===1?[0,0]:(dag===0||dag===6)?[11,19]:[10,18];
 $('#open').textContent=t>=a&&t<b?`Åpent nå, til kl. ${b}.`:'Stengt nå. Se åpningstidene over.';
 $('#form').onsubmit=e=>{e.preventDefault();const f=e.target;$('#fmsg').textContent=f.checkValidity()?`Takk, ${f.n.value}! Vi svarer innen to dager.`:'Fyll inn navn, en gyldig e-post og en melding.';if(f.checkValidity())f.reset()};}

// ADMIN (passord: stjerne2026). Merk: dette er en skoleløsning, ikke ekte sikkerhet.
if($('#login')){const PASS='stjerne2026',vis=()=>{$('#login').classList.add('hidden');$('#panel').classList.remove('hidden');tegnA()};
 if(sessionStorage.getItem('admin')==='1')vis();
 $('#login').onsubmit=e=>{e.preventDefault();if($('#pw').value===PASS){sessionStorage.setItem('admin','1');vis()}else $('#lmsg').textContent='Feil passord. Prøv igjen.'};
 $('#logout').onclick=()=>{sessionStorage.removeItem('admin');location.reload()};
 $('#fshow').innerHTML='<option value="">Alle show</option>'+shows.map(s=>`<option>${s.n}</option>`).join('');
 const fmt=d=>new Date(d+'T12:00').toLocaleDateString('no-NO');
 function tegnA(){const fs=$('#fshow').value,fd=$('#fdato').value,q=$('#fsok').value.toLowerCase();
  const b=lesB().filter(x=>(!fs||x.show===fs)&&(!fd||x.dato===fd)&&(!q||(x.navn+x.epost).toLowerCase().includes(q))).sort((a,c)=>(a.dato+a.tid).localeCompare(c.dato+c.tid));
  const ant=b.reduce((s,x)=>s+Object.values(x.billetter).reduce((a,n)=>a+n,0),0);
  $('#stats').innerHTML=`<div>Bestillinger<b>${b.length}</b></div><div>Billetter<b>${ant}</b></div><div>Inntekt<b>${b.reduce((s,x)=>s+x.sum,0)} kr</b></div>`;
  $('#rows').innerHTML=b.length?b.map(x=>`<tr><td>${new Date(x.laget).toLocaleString('no-NO',{dateStyle:'short',timeStyle:'short'})}</td><td>${x.navn}<br><small>${x.epost}</small></td><td>${x.show}</td><td>${fmt(x.dato)} kl. ${x.tid}</td><td>${Object.entries(x.billetter).map(([k,n])=>n+' × '+k).join('<br>')}</td><td>${x.sum} kr</td><td><button class="del" data-id="${x.id}">Slett</button></td></tr>`).join(''):'<tr><td colspan="7">Ingen bestillinger passer filteret.</td></tr>';
  document.querySelectorAll('.del').forEach(k=>k.onclick=()=>{lagreB(lesB().filter(x=>x.id!=k.dataset.id));tegnA()})}
 ['#fshow','#fdato','#fsok'].forEach(id=>$(id).oninput=tegnA);
 $('#nullstill').onclick=()=>{$('#fshow').value='';$('#fdato').value='';$('#fsok').value='';tegnA()};
 $('#test').onclick=()=>{const n=['Emma Hansen','Jonas Berg','Sara Ali','Lukas Nilsen'],b=lesB();n.forEach((x,i)=>{const d=new Date(Date.now()+(i+1)*864e5*2).toISOString().slice(0,10),s=shows[i%3];
  b.push({id:Date.now()+i,laget:new Date().toISOString(),navn:x,epost:x.split(' ')[0].toLowerCase()+'@eksempel.no',show:s.n,dato:d,tid:s.k[0],billetter:{'Voksen':1,'Barn (4–15 år)':i},sum:179+99*i})});lagreB(b);tegnA()};}
