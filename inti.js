/* ===== Dasar: pengaturan, penyimpanan, suara, voucher, nota ===== */
const $=s=>document.querySelector(s),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const aman=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const simpan=(k,v)=>{try{localStorage.setItem('mj3.'+k,JSON.stringify(v))}catch(e){}};
const ambil=(k,d)=>{try{return JSON.parse(localStorage.getItem('mj3.'+k))??d}catch(e){return d}};
const BAWAAN={api:'',wa:'',ig:'juice.math',harga:{melon:10000,mangga:10000,tomat:10000,alpukat:10000,jambu:10000},ada:{melon:true,mangga:true,tomat:true,alpukat:true,jambu:true},diskon:[[500,1000],[750,1500],[1250,2500]],diskonGame:1000,kuota:0,online:true,po:true,poMin:2,poMaks:30,tempat:['ITB Ganesha','ITB Jatinangor'],maks:50,pengumuman:''};
const P=window.PENGATURAN||{},L=ambil('atur',{}),C={...BAWAAN,...P,...L,harga:{...BAWAAN.harga,...P.harga,...L.harga},ada:{...BAWAAN.ada,...P.ada,...L.ada}};C.adaPO={melon:true,mangga:true,tomat:true,alpukat:true,jambu:true};
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const noHari=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const JAMBU='<svg class="emo" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#7DAA4B"/><circle cx="16" cy="16" r="11.500" fill="#FBD9DC"/><circle cx="16" cy="16" r="8" fill="#EE7F92"/><g fill="#FFF1BF"><circle cx="13" cy="13" r="1.200"/><circle cx="19" cy="13" r="1.200"/><circle cx="16" cy="16.500" r="1.200"/><circle cx="12.500" cy="18.500" r="1.200"/><circle cx="19.500" cy="18.500" r="1.200"/></g></svg>';
const RASA=[['melon','Melon','#B9D873','🍈'],['mangga','Mangga','#FFB000','🥭'],['tomat','Tomat','#E4442A','🍅'],['alpukat','Alpukat','#8DB34A','🥑'],['jambu','Jambu','#F0809C',JAMBU]];
const LEVEL=[['Melon','Pemanasan','🍈','#B85A00'],['Mangga','Mulai mikir','🥭','#7D6100'],['Alpukat','Level anak olim','🥑','#2B6B1F']];
const JENJANG=[['sd','SD','Hitung dasar, jam, pecahan',[35,60,90]],['smp','SMP','Aljabar, Pythagoras, peluang',[35,60,90]],['sma','SMA','Fungsi, limit, logaritma',[45,75,100]],['kuliah','Kuliah','Kalkulus, matriks, graf',[50,80,120]],['umum','Umum','Logika dan hitung harian',[35,60,90]]];
let jenjang=ambil('jenjang',null);if(!JENJANG.some(j=>j[0]===jenjang))jenjang=null;
const J=()=>JENJANG.find(j=>j[0]===jenjang);
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;

function botol(warna,isi){const id='b'+Math.random().toString(36).slice(2),d='M44 40h32v10c0 14 26 18 26 42v150c0 12-8 20-20 20H38c-12 0-20-8-20-20V92c0-24 26-28 26-42z';
 return `<svg class="botol" viewBox="0 0 120 268" aria-hidden="true"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fff"/><g clip-path="url(#${id})"><path transform="translate(0 ${258-166*isi})" d="M-10 6q17-10 35 0t35 0 35 0 35 0V270H-10z" fill="${warna}"/><path d="M28 98v120" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/></g><path d="${d}" fill="none" stroke="#1F5E20" stroke-width="4.500"/><rect x="36" y="12" width="48" height="26" rx="6" fill="#fff" stroke="#1F5E20" stroke-width="4.500"/><rect x="20" y="138" width="80" height="58" fill="#FFF1BF"/><g text-anchor="middle" font-family="Nunito Sans" font-weight="900" font-size="21"><text x="60" y="163" fill="#1F5E20">Math</text><text x="60" y="185" fill="#C45A00">Juice</text></g></svg>`}
const gelas=isi=>`<svg class="gelas" viewBox="0 0 130 176" aria-hidden="true"><defs><linearGradient id="gj" x2="0" y2="1"><stop stop-color="#FFD23F"/><stop offset="1" stop-color="#F98200"/></linearGradient><clipPath id="gc"><path d="M8 4v130a34 34 0 0 0 34 34h46a34 34 0 0 0 34-34V4z"/></clipPath></defs><rect clip-path="url(#gc)" x="0" y="${168-150*isi}" width="130" height="170" fill="url(#gj)"/><path d="M5 5v129a37 37 0 0 0 37 37h46a37 37 0 0 0 37-37V5" fill="none" stroke="#1F5E20" stroke-width="7" stroke-linecap="round"/></svg>`;

/* Suara: rekaman tepuk tangan untuk menang, tawa untuk kalah */
let bunyi=ambil('bunyi',true),ac;const klip={};
for(const k of ['menang','kalah','salah']){klip[k]=new Audio((window.SUARA||{})[k]||`aset/${k}.mp3`);klip[k].preload='auto'}
const diam=()=>{for(const k in klip){klip[k].pause();try{klip[k].currentTime=0}catch(e){}}};
const putar=k=>{diam();if(bunyi)klip[k].play().catch(()=>{})};
function nada(f,t=0,d=.12,v=.12){if(!bunyi)return;try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}}
const ding=()=>[660,880,1175].forEach((f,i)=>nada(f,i*.08,.22));
function gambarSuara(){$('#suara').innerHTML=(bunyi?'🔊':'🔇')+'<span> Suara</span>';$('#suara').setAttribute('aria-label',bunyi?'Matikan suara':'Nyalakan suara')}
$('#suara').onclick=()=>{bunyi=!bunyi;simpan('bunyi',bunyi);bunyi?ding():diam();gambarSuara()};gambarSuara();

function toast(t){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;($('dialog[open]')||document.body).append(d);setTimeout(()=>d.remove(),3200)}
function konfeti(){if(tenang)return;const c=document.createElement('canvas');c.className='kon';document.body.append(c);const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext('2d'),w=['#F98200','#1F5E20','#E00000','#FFD23F','#8FDB70'];const p=Array.from({length:120},()=>({x:W/2+(Math.random()-.5)*W*.4,y:H*.45,a:(Math.random()-.5)*W/55,b:-Math.random()*H/42-3,r:Math.random()*6,s:5+Math.random()*7,w:pilih(w)}));let n=0;(function f(){x.clearRect(0,0,W,H);for(const q of p){q.x+=q.a;q.y+=q.b;q.b+=.42;q.r+=.12;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.w;x.fillRect(-q.s/2,-q.s/2,q.s,q.s*.65);x.restore()}if(++n<130)requestAnimationFrame(f);else c.remove()})()}

/* ===== Voucher. Kode memuat hasil, hari, jenjang, dan angka cek. ===== */
const HRF='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const cekAngka=s=>{let h=5381;for(const c of 'jus'+s+new Date().getFullYear())h=(h*33^c.charCodeAt(0))>>>0;return HRF[h&31]+HRF[(h>>>7)&31]};
const nilaiKode=i=>i===6?C.diskonGame:C.diskon[i>>1][i&1];
function buatKode(i){const s=HRF[i+7*acak(0,3)]+HRF[noHari()%32]+HRF[JENJANG.findIndex(j=>j[0]===jenjang)+5*acak(0,5)]+HRF[acak(0,31)]+HRF[acak(0,31)]+HRF[acak(0,31)];return 'MJ-'+s+cekAngka(s)}
function bacaKode(t){const k=t.toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^MJ/,'');if(k.length!==8||[...k].some(c=>!HRF.includes(c)))return{ok:false,ket:'Kode harus 8 huruf atau angka setelah MJ.'};
 if(cekAngka(k.slice(0,6))!==k.slice(6))return{ok:false,ket:'Kode tidak dikenal. Cek lagi ketikannya.'};if(HRF.indexOf(k[1])!==noHari()%32)return{ok:false,ket:'Voucher ini bukan untuk hari ini.'};
 const i=HRF.indexOf(k[0])%7;return{ok:true,kode:'MJ-'+k,nilai:nilaiKode(i),dari:(i===6?'Menang game':`Kuis level ${LEVEL[i>>1][0]}`)+', jenjang '+JENJANG[HRF.indexOf(k[2])%5][1]}}
const modeBooth=()=>ambil('booth',false);
const jatah=()=>{const j=ambil('jatah',{});return j.hari===hariIni()?j:{hari:hariIni(),main:{}}};
const voucher=()=>{const v=jatah().voucher;return v&&!v.pakai?v:null};
const terbit=()=>{const t=ambil('terbit',{});return t.hari===hariIni()?t.n:0};
/* Alasan ronde ini tanpa diskon, atau '' kalau masih berhadiah */
function alasanLatihan(g){if(C.kuota>0&&terbit()>=C.kuota)return 'Kuota voucher hari ini sudah habis.';if(modeBooth())return '';if(jatah().voucher)return 'Voucher hari ini sudah kamu dapat.';if(jatah().main[g])return 'Kesempatan diskon di permainan ini sudah dipakai hari ini.';return ''}
const catatMain=g=>{if(!modeBooth()){const j=jatah();j.main[g]=1;simpan('jatah',j)}};
function terbitkan(i){const v={kode:buatKode(i),nilai:nilaiKode(i)};if(!modeBooth()){const j=jatah();j.voucher=v;simpan('jatah',j)}simpan('terbit',{hari:hariIni(),n:terbit()+1});return v}

/* ===== Pesanan: hari ini atau PO ===== */
let ker=ambil('ker',{}),jenis=ambil('jenis','online');
const ada=k=>jenis==='po'?C.adaPO[k]:C.ada[k];
const jumlah=()=>RASA.reduce((n,[k])=>n+(ada(k)?ker[k]||0:0),0),sub=()=>RASA.reduce((n,[k])=>n+(ada(k)?(ker[k]||0)*C.harga[k]:0),0);
const potong=()=>voucher()&&jumlah()?Math.min(voucher().nilai,sub()):0;
const tglISO=n=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const tglBaca=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
function ubah(k,d){if(d>0&&jumlah()>=C.maks){toast(`Maksimal ${C.maks} botol per pesanan.`);return false}ker[k]=Math.max(0,(ker[k]||0)+d);simpan('ker',ker);nada(d>0?620:420,0,.09);gambarNota(k,d);return true}
function gambarRak(){const buka=RASA.filter(([k])=>C.ada[k]),h=(buka.length?buka:RASA).map(([k])=>C.harga[k]),lo=Math.min(...h);$('#harga').textContent=`1 Liter ${h.every(x=>x===lo)?'cuma':'mulai'} ${rp(lo)}`;
 $('#menu').innerHTML='<span>Menu hari ini:</span>'+(buka.length?buka.map(([k,n,,e])=>`<button data-m="${k}" aria-label="Tambah ${n} ke nota">${e} ${n}</button>`).join(''):'<a href="#pesan">sedang habis, tapi bisa PO</a>');
 $('#menu').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(ubah(b.dataset.m,1))toast(`${b.textContent.trim()} masuk nota.`)});
 if(jenis==='online'&&!C.online&&C.po)jenis='po';if(jenis==='po'&&!C.po)jenis='online';const tutupSemua=!C.online&&!C.po;
 $('#jenisP').innerHTML=[['online','Buat hari ini',C.online],['po','Pre-order (PO)',C.po]].map(([k,n,b])=>`<button type="button" role="radio" aria-checked="${k===jenis&&b}" data-p="${k}" ${b?'':'disabled'}>${n}${b?'':' (tutup)'}</button>`).join('');
 $('#jenisP').querySelectorAll('button').forEach(b=>b.onclick=()=>{jenis=b.dataset.p;simpan('jenis',jenis);gambarRak();gambarNota();$(`#jenisP [data-p=${jenis}]`).focus({preventScroll:true})});
 $('#jenisKet').textContent=tutupSemua?'Pesanan sedang ditutup. Pantau Instagram kami untuk jadwal berikutnya.':jenis==='po'?`Pesan sekarang, ambil di tanggal yang kamu pilih. Paling cepat ${C.poMin} hari lagi.`:'Diambil hari ini, selama persediaan masih ada.';
 $('#umum').textContent=C.pengumuman;$('#umum').hidden=!C.pengumuman;
 $('#papan').innerHTML=RASA.map(([k,n,w])=>`<li data-k="${k}" class="${ada(k)?'':'habis'}">${botol(w,.97)}<p class="nm">${n}</p><p>${rp(C.harga[k])}</p><div class="jml"></div></li>`).join('');
 const t=$('#tgl');t.min=tglISO(C.poMin);t.max=tglISO(C.poMaks);if(t.value&&(t.value<t.min||t.value>t.max))t.value='';$('#kTgl').hidden=jenis!=='po';t.required=jenis==='po';
 const p=$('#tempat').value;$('#tempat').innerHTML='<option value="">Pilih tempat</option>'+C.tempat.map(x=>`<option>${aman(x)}</option>`).join('');$('#tempat').value=C.tempat.includes(p)?p:C.tempat.length===1?C.tempat[0]:'';$('#kTempat').hidden=!C.tempat.length;$('#tempat').required=!!C.tempat.length}
function gambarNota(fokus,arah){RASA.forEach(([k,n])=>{const e=$(`[data-k="${k}"] .jml`),q=ker[k]||0,f=e.contains(document.activeElement);e.innerHTML=!ada(k)?'Habis':q?`<button data-d="-1" aria-label="Kurangi ${n}">−</button><b>${q}</b><button data-d="1" aria-label="Tambah ${n}">+</button>`:`<button class="tambah" data-d="1" aria-label="Tambah ${n} ke nota">Tambah</button>`;e.querySelectorAll('button').forEach(b=>b.onclick=()=>ubah(k,+b.dataset.d));if(fokus===k&&f)(e.querySelector(`[data-d="${arah}"]`)||e.querySelector('button')).focus({preventScroll:true})});
 const n=jumlah(),t=sub()-potong(),v=voucher();$('#hit').textContent=n?` (${n})`:'';$('#bilahTeks').textContent=`${n} botol, ${rp(t)}`;aturBilah();
 $('#isiNota').innerHTML=n?`<table>${RASA.filter(([k])=>ada(k)&&ker[k]).map(([k,nm])=>`<tr><td>${ker[k]} × ${nm} 1 liter</td><td>${rp(ker[k]*C.harga[k])}</td></tr>`).join('')}${v?`<tr class="hem"><td>Voucher ${v.kode}</td><td>−${rp(potong())}</td></tr>`:''}<tr class="tot"><td>Total</td><td>${rp(t)}</td></tr></table>${v?'':'<p class="kecil">Belum pakai voucher. <a href="#main">Main dulu</a>, siapa tahu lebih murah.</p>'}`:'<p class="kosong">Belum ada botol. Tekan Tambah di salah satu rasa.</p>';
 const b=$('#kirim');if(!b.dataset.sibuk){b.disabled=!n||(!C.online&&!C.po);b.textContent=C.api?(jenis==='po'?'Kirim PO':'Kirim pesanan'):C.wa?'Kirim lewat WhatsApp':'Salin pesanan, buka DM'}
 $('#ketKirim').textContent=C.api?'Kamu langsung dapat nomor pesanan untuk mengecek statusnya.':C.wa?'WhatsApp terbuka dengan pesanan yang sudah tertulis. Kamu tinggal menekan kirim.':`Pesanan disalin, lalu DM Instagram @${C.ig} terbuka. Kamu tinggal menempel dan mengirim.`}
let notaTampak=false;const aturBilah=()=>{$('#bilah').hidden=!jumlah()||notaTampak};
new IntersectionObserver(e=>{notaTampak=e[0].isIntersecting;aturBilah()},{threshold:.05}).observe($('#pesan'));
const isian=()=>({nama:$('#nama').value.trim(),wa:$('#wa').value.trim(),tanggal:jenis==='po'?$('#tgl').value:'',jam:$('#jam').value,tempat:$('#tempat').value,bayar:$('[name=bayar]:checked').value,catatan:$('#catat').value.trim()});
const waToko=()=>C.wa.replace(/\D/g,'').replace(/^0/,'62');
const teksPesan=()=>{const v=voucher(),i=isian(),b=[`Halo Math Juice, aku mau ${jenis==='po'?'PO':'pesan buat hari ini'}:`];RASA.forEach(([k,n])=>{if(ada(k)&&ker[k])b.push(`- ${ker[k]} botol ${n} 1 liter (${rp(ker[k]*C.harga[k])})`)});if(v)b.push(`Voucher ${v.kode}: -${rp(potong())}`);b.push(`Total: ${rp(sub()-potong())}`,'');for(const [l,x] of [['Nama',i.nama],['WhatsApp',i.wa],['Ambil',[i.tanggal&&tglBaca(i.tanggal),i.jam&&'jam '+i.jam,i.tempat].filter(Boolean).join(', ')],['Bayar',i.bayar==='qris'?'QRIS':'Tunai saat ambil'],['Catatan',i.catatan]])if(x)b.push(`${l}: ${x}`);return b.join('\n').trim()};
async function salin(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}

/* Hubungan ke Google Sheet lewat Apps Script. text/plain supaya browser tidak memblokir. */
async function api(isi){const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);try{const r=await fetch(isi.aksi&&['pesan','pakaiVoucher'].includes(isi.aksi)?C.api:C.api+'?'+new URLSearchParams(isi),['pesan','pakaiVoucher'].includes(isi.aksi)?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(isi),signal:c.signal}:{signal:c.signal});return await r.json()}finally{clearTimeout(t)}}
function pakaiToko(t){for(const k of ['harga','ada','adaPO','online','po','poMin','poMaks','tempat','maks','pengumuman','diskon','diskonGame'])if(t[k]!==undefined)C[k]=t[k];if(t.wa)C.wa=t.wa;gambarRak();gambarDepan()}
/* QRIS statis: pembeli mengetik nominalnya sendiri, jadi totalnya ditulis jelas */
const kartuQris=(t,ket)=>`<div class="qris"><p>Scan, lalu ketik nominal</p><p class="kd">${rp(t)}</p><img src="${window.QRIS||'aset/qris.jpg'}" width="900" height="1040" alt="QRIS atas nama Math Juice"><p>Pastikan nama penerimanya <b>Math Juice</b>. ${ket}</p><a class="tbl h" href="${window.QRIS||'aset/qris.jpg'}" download="qris-math-juice.jpg">Simpan gambar QRIS</a></div>`;
let idKirim='';
$('#nota').onsubmit=async e=>{e.preventDefault();if(!jumlah())return;const i=isian(),S=$('#salinan');S.innerHTML='';
 if(!C.api){const t=teksPesan();const bq=i.bayar==='qris'?`<details class="bq"><summary>Tampilkan QRIS</summary>${kartuQris(sub()-potong(),'Bayar setelah pesananmu kami konfirmasi.')}</details>`:'';if(C.wa){window.open(`https://wa.me/${waToko()}?text=${encodeURIComponent(t)}`,'_blank','noopener');S.innerHTML=bq;return}
  const p=salin(t);window.open(`https://ig.me/m/${C.ig}`,'_blank','noopener');const ok=await p;S.innerHTML=`<p class="kecil">${ok?'Pesanan sudah tersalin. Tempel di DM Instagram.':'Salin teks ini, lalu tempel di DM Instagram.'}</p><div class="salinan">${aman(t)}</div>${bq}`;return}
 const b=$('#kirim');b.dataset.sibuk=1;b.disabled=true;b.textContent='Mengirim...';const v=voucher(),n={};RASA.forEach(([k])=>{if(ada(k)&&ker[k])n[k]=ker[k]});idKirim=idKirim||Date.now().toString(36)+Math.random().toString(36).slice(2,10);let r;
 try{r=await api({aksi:'pesan',id:idKirim,jenis,isi:n,voucher:v?v.kode:'',total:sub()-potong(),situs:$('#situs').value,...i})}catch(x){r={ok:false,ket:'Belum ada jawaban dari toko. Cek sinyalmu lalu kirim lagi, pesanan yang sama tidak akan tercatat dua kali.',putus:true}}
 delete b.dataset.sibuk;if(!r.putus)idKirim='';
 if(!r.ok){if(r.voucherGagal){const j=jatah();if(j.voucher)j.voucher.pakai='x';simpan('jatah',j)}if(r.toko)pakaiToko(r.toko);gambarDepan();S.innerHTML=`<p class="gagal" role="alert">${aman(r.ket)}</p>`;S.scrollIntoView({block:'nearest'});return}
 if(v){const j=jatah();if(j.voucher)j.voucher.pakai=r.no;simpan('jatah',j)}const rinci=Object.entries(n).map(([k,q])=>`${q} ${RASA.find(x=>x[0]===k)[1]}`).join(', ');ker={};simpan('ker',ker);simpan('akhir',{no:r.no,akhir:i.wa.replace(/\D/g,'').slice(-4)});simpan('pemesan',{nama:i.nama,wa:i.wa});$('#catat').value='';gambarDepan();isiCek();
 const po=jenis==='po',d=$('#dpesan'),wt=`Halo Math Juice, aku ${i.nama}. Pesananku ${r.no}: ${rinci}, total ${rp(r.total)}.`;
 d.innerHTML=`<h2>${po?'PO':'Pesanan'} diterima 🍹</h2><p>Simpan nomor ini:</p><p class="kd">${aman(r.no)}</p><table class="rin"><tr><td>Isi</td><td>${rinci}</td></tr><tr><td>Total</td><td>${rp(r.total)}</td></tr><tr><td>Ambil</td><td>${po?tglBaca(i.tanggal):'Hari ini'}${i.jam?', jam '+i.jam:''}${i.tempat?'<br>'+aman(i.tempat):''}</td></tr><tr><td>Bayar</td><td>${i.bayar==='qris'?'QRIS':'Tunai saat ambil'}</td></tr></table><div id="qr"></div><div class="tum2">${C.wa?`<a class="tbl o" target="_blank" rel="noopener" href="https://wa.me/${waToko()}?text=${encodeURIComponent(wt)}">Kabari lewat WhatsApp</a>`:''}<button class="tbl h" id="dt">Tutup</button></div>`;
 if(i.bayar==='qris')$('#qr').innerHTML=kartuQris(r.total,'Kirim bukti bayarnya ke kami, sertakan nomor '+aman(r.no)+'.');
 $('#dt').onclick=()=>d.close();d.showModal();d.scrollTop=0;putar('menang');konfeti()};

/* Cek pesanan */
function isiCek(){const a=ambil('akhir',null);document.querySelectorAll('#cek,a[href="#cek"]').forEach(e=>e.hidden=!C.api);if(a){$('#cno').value=a.no;$('#cak').value=a.akhir}const p=ambil('pemesan',null);if(p){$('#nama').value=$('#nama').value||p.nama;$('#wa').value=$('#wa').value||p.wa}}
$('#fcek').onsubmit=async e=>{e.preventDefault();const h=$('#hcek'),b=$('#fcek button');b.disabled=true;h.innerHTML='<p>Mengecek...</p>';let r;try{r=await api({aksi:'status',no:$('#cno').value.trim(),akhir:$('#cak').value.trim()})}catch(x){r={ok:false,ket:'Belum ada jawaban. Cek sinyalmu lalu coba lagi.'}}b.disabled=false;
 if(!r.ok){h.innerHTML=`<p class="gagal">${aman(r.ket)}</p>`;return}const L=['Baru','Diproses','Siap diambil','Selesai'],x=L.indexOf(r.status);h.innerHTML=`${x<0?`<p class="gagal">Status: ${aman(r.status)}</p>`:`<ol class="lkh">${L.map((s,i)=>`<li class="${i<=x?'ya':''}"${i===x?' aria-current="step"':''}>${s==='Baru'?'Diterima':s}</li>`).join('')}</ol>`}<p>${r.isi.map(([n,q])=>`${q} ${aman(n)}`).join(', ')}. Total <b>${rp(r.total)}</b>, ${r.bayar==='QRIS'?'QRIS':'tunai saat ambil'}, <b>${r.lunas?'sudah lunas':'belum lunas'}</b>.</p><p>Ambil ${tglBaca(r.tanggal)}${r.jam?', jam '+aman(r.jam):''}${r.tempat?', '+aman(r.tempat):''}.</p>${r.bayar==='QRIS'&&!r.lunas&&['Baru','Diproses','Siap diambil'].includes(r.status)?`<details class="bq"><summary>Bayar pakai QRIS</summary>${kartuQris(r.total,'Sudah bayar? Kami tandai lunas setelah uangnya masuk.')}</details>`:''}`};
