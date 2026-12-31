/* Bank soal Math Juice. SOAL[jenjang][level] berisi pembuat soal; angkanya diacak tiap kali main.
   Tambah soal: salin satu baris, ubah isinya. N = jawaban angka, O = pilihan ganda. */
const acak=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pilih=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=acak(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const uang=n=>'Rp'+Number(n).toLocaleString('id-ID'),rb=n=>Number(n).toLocaleString('id-ID');
const fpb=(a,b)=>b?fpb(b,a%b):a,kpk=(a,b)=>a*b/fpb(a,b),fak=n=>n<2?1:n*fak(n-1),komb=(n,k)=>Math.round(fak(n)/fak(k)/fak(n-k));
const pec=(a,b)=>{const f=fpb(a,b);return b/f===1?String(a/f):`${a/f}/${b/f}`};
const T=(t,b)=>(t?`<p class="tanya">${t}</p>`:'')+(b?`<p class="rumus">${b}</p>`:'');
const N=(q,a,e)=>({q,a,e});
const O=(q,a,lain,e)=>({q,a:String(a),e,p:kocok([String(a),...kocok([...new Set(lain.map(String))].filter(x=>x!==String(a))).slice(0,3)])});
const jamT=m=>String(Math.floor(m/60)%24).padStart(2,'0')+'.'+String(m%60).padStart(2,'0');
const pkt=(a,b)=>`${a}<sup>${b}</sup>`;

/* Gambar soal */
const gJam=(h,m)=>{const P=(s,r)=>[60+r*Math.sin(s*Math.PI/180),60-r*Math.cos(s*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');return `<svg class="gsoal" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#1F5E20" stroke-width="5"/>${[...Array(12)].map((_,i)=>{const [x,y]=P(i*30,42).split(' ');return `<text x="${x}" y="${+y+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#1F5E20">${i||12}</text>`}).join('')}<path d="M60 60L${P(h%12*30+m/2,24)}" stroke="#1F5E20" stroke-width="6" stroke-linecap="round"/><path d="M60 60L${P(m*6,37)}" stroke="#F98200" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#1F5E20"/></svg>`};
const gIsi=(n,d)=>`<svg class="gsoal" viewBox="0 0 90 120"><rect x="12" y="${112-100*n/d}" width="66" height="${100*n/d}" fill="#F98200"/>${[...Array(d-1)].map((_,i)=>`<path d="M12 ${112-100*(i+1)/d}h66" stroke="#1F5E20" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}<path d="M12 10v102h66V10" fill="none" stroke="#1F5E20" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const gKotak=(p,l)=>`<svg class="gsoal" viewBox="0 0 170 110"><rect x="12" y="10" width="110" height="70" fill="#FFD23F" stroke="#1F5E20" stroke-width="4"/><text x="67" y="102" text-anchor="middle" font-size="16" font-weight="800" fill="#1F5E20">${p} cm</text><text x="130" y="50" font-size="16" font-weight="800" fill="#1F5E20">${l} cm</text></svg>`;
const gSiku=(a,b,c)=>`<svg class="gsoal" viewBox="0 0 190 120"><path d="M46 92V14L160 92z" fill="#FFD23F" stroke="#1F5E20" stroke-width="4" stroke-linejoin="round"/><path d="M46 80h12v12" fill="none" stroke="#1F5E20" stroke-width="2.500"/><g font-size="16" font-weight="800" fill="#1F5E20"><text x="38" y="58" text-anchor="end">${a}</text><text x="100" y="112" text-anchor="middle">${b}</text><text x="112" y="46">${c}</text></g></svg>`;
const gBatang=(v,l)=>{const m=Math.max(...v);return `<svg class="gsoal lebar" viewBox="0 0 220 130">${v.map((x,i)=>`<rect x="${14+i*52}" y="${104-78*x/m}" width="36" height="${78*x/m}" fill="${['#B9D873','#FFB000','#E4442A','#F0809C'][i]}" stroke="#1F5E20" stroke-width="2.500"/><text x="${32+i*52}" y="${98-78*x/m}" text-anchor="middle" font-size="14" font-weight="800" fill="#1F5E20">${x}</text><text x="${32+i*52}" y="122" text-anchor="middle" font-size="13" fill="#1F5E20">${l[i]}</text>`).join('')}</svg>`};
const kf=n=>n===1?'':n;
const gMat=(m)=>`<span class="mat">${m.map(r=>`<span>${r.map(x=>`<i>${x}</i>`).join('')}</span>`).join('')}</span>`;
const TRIPEL=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]];

/* Soal yang dipakai beberapa jenjang */
const U={
 pola(){const a=acak(2,9),d=acak(3,9);return N(T('Angka ke-6 dari pola ini?',[0,1,2,3].map(i=>a+d*i).join(', ')+', …'),a+5*d,`Selalu bertambah ${d}.`)},
 lipat(){const a=acak(2,6),s=[0,1,2,3,4].map(i=>a*2**i);return N(T('Angka berikutnya?',s.slice(0,4).join(', ')+', ?'),s[4],'Selalu dikali 2.')},
 buah(){const m=acak(4,9),g=acak(2,9);return N(T('Berapa nilai dua mangga?',`🍈 + 🍈 = ${2*m}<br>🍈 + 🥭 = ${m+g}<br>🥭 + 🥭 = ?`),2*g,`🍈 = ${m}, jadi 🥭 = ${g}.`)},
 urut(){const a=acak(5,20),b=acak(3,9),c=acak(3,9),d=acak(1,5);return N(T('Hitung:',`${a} + ${b} × ${c} − ${d} = ?`),a+b*c-d,`Perkalian dulu: ${b} × ${c} = ${b*c}.`)},
 kembali(){const n=acak(2,4),h=pilih([10000,12000,15000]),u=n*h<50000?50000:100000;return N(T(`Beli ${n} botol jus @${uang(h)}, bayar ${uang(u)}. Kembaliannya berapa rupiah?`),u-n*h,`${n} × ${uang(h)} = ${uang(n*h)}.`)},
 diskon(){const p=pilih([10,20,25,30,50]),h=pilih([20000,40000,60000,80000]);return N(T(`Harga ${uang(h)}, diskon ${p}%. Jadi bayar berapa rupiah?`),h*(100-p)/100,`Diskonnya ${uang(h*p/100)}.`)},
 balik(){const p=pilih([20,25,50]),h=pilih([20000,40000,60000,80000]);return N(T(`Setelah diskon ${p}%, harganya ${uang(h*(100-p)/100)}. Berapa rupiah harga sebelum diskon?`),h,`${uang(h*(100-p)/100)} itu ${100-p}% dari harga awal.`)},
 gelas(){const g=pilih([200,250,500]),l=acak(2,5);return N(T(`${l} liter jus dituang ke gelas ${g} ml. Penuh berapa gelas?`),l*1000/g,`${rb(l*1000)} ml ÷ ${g} ml.`)},
 resep(){const b=acak(2,4),k=acak(5,9),g=pilih([100,150,200]);return N(T(`${b} botol jus butuh ${rb(b*g)} gram mangga. Kalau ${k} botol, butuh berapa gram?`),k*g,`Satu botol butuh ${g} gram.`)},
 naik(){const a=acak(1,5),d=acak(2,4),s=[a];for(let i=0;i<5;i++)s.push(s[i]+d+i);return N(T('Angka berikutnya?',s.slice(0,5).join(', ')+', ?'),s[5],`Bedanya naik terus: ${[0,1,2,3,4].map(i=>'+'+(d+i)).join(', ')}.`)},
 rata(){const n=acak(3,5),r=acak(70,82),t=acak(1,3),b=r+t*(n+1);return N(T(`Rata-rata ${n} nilai adalah ${r}. Setelah ditambah satu nilai, rata-ratanya jadi ${r+t}. Berapa nilai baru itu?`),b,`Total baru ${(r+t)*(n+1)} dikurangi total lama ${r*n}.`)},
 rasa(){const n=acak(5,8);return N(T(`Ada ${n} rasa jus. Pilih 2 rasa berbeda buat dicampur. Ada berapa campuran?`),n*(n-1)/2,`${n} × ${n-1} ÷ 2, karena urutan tidak dihitung.`)},
 blender(){const [a,b,c]=pilih([[3,6,2],[4,12,3],[6,12,4],[10,15,6],[20,30,12]]);return N(T(`Blender A selesai dalam ${a} menit, blender B ${b} menit. Kalau dipakai bersamaan, berapa menit selesainya?`),c,`1/${a} + 1/${b} = 1/${c}.`)},
 salam(){const n=acak(8,14);return N(T(`Semua orang di ruangan saling bersalaman tepat sekali. Total ada ${n*(n-1)/2} salaman. Berapa orangnya?`),n,`n(n − 1) ÷ 2 = ${n*(n-1)/2}, jadi n = ${n}.`)},
 bagi2(){const [p,q]=pilih([[2,3],[2,5],[3,4],[3,5],[4,5]]),n=pilih([60,120]),k=p*q;return N(T(`Dari 1 sampai ${n}, ada berapa bilangan yang habis dibagi ${p} atau ${q}?`),n/p+n/q-n/k,`${n/p} + ${n/q} − ${n/k}, karena kelipatan ${k} terhitung dua kali.`)},
 sisa(){const [m,n]=pilih([[3,4],[3,5],[4,5],[5,6],[4,7]]);const r=acak(1,m-1),t=acak(1,n-1);let x=10;while(x%m!==r||x%n!==t)x++;return N(T(`Bilangan dua angka terkecil yang bersisa ${r} jika dibagi ${m}, dan bersisa ${t} jika dibagi ${n}?`),x,`${x} = ${m} × ${(x-r)/m} + ${r} = ${n} × ${(x-t)/n} + ${t}.`)},
 ganjil(){const n=acak(12,30);return N(T('Hitung:',`1 + 3 + 5 + … + ${2*n-1} = ?`),n*n,`Jumlah ${n} bilangan ganjil pertama = ${n}².`)},
 satuan(){const b=pilih([2,3,7,8]),n=acak(20,60),c=[1,2,3,4].map(i=>b**i%10);return N(T('Apa angka satuan dari',`${pkt(b,n)} ?`),c[(n-1)%4],`Satuannya berulang tiap 4: ${c.join(', ')}.`)},
 jalan(){const r=acak(3,4),d=acak(3,5);return N(T(`Di kotak-kotak ${r} × ${d}, ada berapa jalan terpendek dari pojok kiri bawah ke pojok kanan atas?`),komb(r+d,r),`Pilih ${r} langkah naik dari ${r+d} langkah.`)}
};
/* Teka-teki logika: [soal, benar, pilihan lain, penjelasan]. Dipakai juga di halaman depan. */
const HARIAN=[
 ['Jus dan gelasnya Rp11.000. Jusnya Rp10.000 lebih mahal dari gelasnya. Harga gelasnya?','Rp500',['Rp1.000','Rp1.500'],'Gelas Rp500, jus Rp10.500. Selisihnya pas Rp10.000.'],
 ['5 blender membuat 5 botol jus dalam 5 menit. 100 blender membuat 100 botol dalam berapa menit?','5 menit',['100 menit','20 menit'],'Satu blender butuh 5 menit per botol, berapa pun jumlahnya.'],
 ['Harga naik 10%, lalu turun 10%. Dibanding harga awal?','Lebih murah',['Sama saja','Lebih mahal'],'100 naik jadi 110, lalu turun 11. Sisanya 99.'],
 ['Isi botol berlipat dua tiap menit dan penuh di menit ke-10. Setengah penuh di menit ke berapa?','Menit ke-9',['Menit ke-5','Menit ke-8'],'Satu menit sebelum penuh, isinya pasti setengah.'],
 ['Kamu menyalip orang di posisi kedua antrean jus. Kamu sekarang di posisi?','Kedua',['Pertama','Ketiga'],'Kamu mengambil posisinya, jadi kamu yang kedua.'],
 ['Semua mangga manis. Sebagian yang manis itu mahal. Pasti ada mangga yang mahal?','Belum tentu',['Pasti ada','Tidak mungkin'],'Yang mahal bisa saja semuanya bukan mangga.'],
 ['Berat melon = 1 kg ditambah setengah berat melon itu. Berat melonnya?','2 kg',['1,5 kg','1 kg'],'Setengah melon = 1 kg, jadi utuhnya 2 kg.'],
 ['Diskon 50% lalu diskon lagi 20%. Total diskonnya?','60%',['70%','65%'],'100 jadi 50, lalu jadi 40. Hematnya 60.'],
 ['Laci gelap berisi 10 sedotan merah dan 10 hijau. Minimal ambil berapa supaya pasti dapat 2 yang sewarna?','3',['2','11'],'Dua sedotan bisa beda warna. Yang ketiga pasti menyamai salah satunya.'],
 ['Koin adil sudah muncul angka 5 kali berturut-turut. Peluang angka di lemparan berikutnya?','1/2',['Kurang dari 1/2','Lebih dari 1/2'],'Koin tidak ingat lemparan sebelumnya.'],
 ['Ada 3 apel di meja. Kamu ambil 2. Kamu punya berapa apel?','2',['1','3'],'Yang kamu ambil 2, jadi yang kamu punya 2.'],
 ['Bulan apa yang punya 28 hari?','Semua bulan',['Hanya Februari','Tidak ada'],'Setiap bulan punya paling sedikit 28 hari.'],
 ['Siput naik 3 m tiap siang dan turun 2 m tiap malam. Sumurnya 10 m. Sampai atas di hari ke berapa?','Hari ke-8',['Hari ke-10','Hari ke-7'],'Setelah 7 hari ada di 7 m. Siang ke-8 naik 3 m dan keluar.'],
 ['Pilih satu: Rp1.000.000 sekarang, atau Rp1.000 yang berlipat dua tiap hari selama 15 hari. Mana lebih besar di hari ke-15?','Yang berlipat dua',['Rp1.000.000','Sama besar'],'Rp1.000 × 2¹⁴ = Rp16.384.000.']
];
const logika=()=>{const [q,b,s,e]=pilih(HARIAN);return O(T(q),b,s,e)};
const HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];

const SOAL={
sd:[[
 ()=>{const r=acak(3,5),c=acak(4,7),b=pilih(['🍈','🥭','🍅','🥑']);return N(T('Ada berapa buah?',`<span class="petak">${Array(r).fill(b.repeat(c)).join('<br>')}</span>`),r*c,`${r} baris, masing-masing ${c} buah. ${r} × ${c}.`)},
 ()=>{const a=acak(18,59),b=acak(13,38);return N(T(`Pagi laku ${a} botol, sore laku ${b} botol. Semuanya laku berapa?`),a+b,`${a} + ${b}.`)},
 ()=>{const a=acak(45,95),b=acak(12,39);return N(T(`Di rak ada ${a} botol. Laku ${b} botol. Tinggal berapa?`),a-b,`${a} − ${b}.`)},
 ()=>{const h=acak(1,12),m=pilih([0,15,30,45]),f=(h,m)=>`${h}.${String(m).padStart(2,'0')}`;return O(T('Jam berapa ini?')+gJam(h,m),f(h,m),[f(h%12+1,m),f(h,(m+30)%60),f((h+5)%12+1,m)],'Jarum pendek menunjuk jam, jarum panjang menunjuk menit.')},
 ()=>{const [n,d]=pilih([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5]]);return O(T('Gelas ini terisi berapa bagian?')+gIsi(n,d),`${n}/${d}`,[`${d-n}/${d}`,`${n}/${d+1}`,`${n+1}/${d+2}`,'5/6'].filter(x=>{const [p,q]=x.split('/');return p/q!==n/d}),`Dibagi ${d} sama besar, terisi ${n}.`)},
 ()=>{const a=acak(3,9),b=acak(4,9);return N(T('Hitung:',`${a} × ${b} = ?`),a*b,`${b} sebanyak ${a} kali.`)},
 ()=>{const u=pilih([20000,50000]),h=pilih([8000,12000,15000,17000]);return N(T(`Harga jus ${uang(h)}. Kamu bayar ${uang(u)}. Kembaliannya berapa rupiah?`),u-h,`${uang(u)} − ${uang(h)}.`)},
 ()=>{const a=acak(2,8),b=kocok([1,5,9]),x=b.map((_,i)=>a*1000+b[i]*100+b[(i+1)%3]*10+b[(i+2)%3]),m=Math.max(...x);return O(T('Mana yang paling besar?'),rb(m),x.map(rb),'Bandingkan angka ratusannya dulu.')},
 ()=>{const a=acak(3,9),b=acak(3,9);return N(T('Angka yang hilang?',`? × ${b} = ${a*b}`),a,`${a*b} ÷ ${b} = ${a}.`)},
 U.pola
],[
 U.urut,U.buah,U.gelas,
 ()=>{const b=acak(4,8),k=acak(4,9),s=acak(1,b-1);return N(T(`${b*k+s} mangga dimasukkan ke kantong isi ${b}. Sisanya berapa mangga?`),s,`${b} × ${k} = ${b*k}, sisa ${s}.`)},
 ()=>{const [n,d]=pilih([[2,3],[3,4],[2,5],[3,5],[5,6]]),k=acak(3,8);return N(T(`${n}/${d} dari ${d*k} botol sudah laku. Laku berapa botol?`),n*k,`${d*k} ÷ ${d} × ${n}.`)},
 ()=>{const p=acak(8,18),l=acak(3,7);return N(T('Berapa keliling bangun ini (cm)?')+gKotak(p,l),2*(p+l),`2 × (${p} + ${l}).`)},
 ()=>{const m=acak(7,15)*60+pilih([25,35,40,45,50]),d=pilih([25,30,35,45,50,55]);return N(T(`Mulai membuat jus jam ${jamT(m)}, selesai jam ${jamT(m+d)}. Berapa menit lamanya?`),d,`${60-m%60} menit ke jam berikutnya, lalu lanjut hitung sisanya.`)},
 ()=>{const r=acak(12,25),d=acak(1,6),k=acak(1,5);return N(T(`Tiga hari laku ${r-d}, ${r+d+k}, dan ${r-k} botol. Rata-ratanya berapa?`),r,`Jumlahnya ${3*r}, dibagi 3.`)},
 ()=>{const v=kocok([acak(4,8),acak(9,13),acak(14,18),acak(19,24)]);return N(T('Selisih botol terlaris dan paling sepi?')+gBatang(v,['Melon','Mangga','Tomat','Jambu']),Math.max(...v)-Math.min(...v),`${Math.max(...v)} − ${Math.min(...v)}.`)}
],[
 U.diskon,U.resep,
 ()=>{const [a,b]=pilih([[4,6],[6,8],[6,9],[8,12],[10,15],[9,12]]),k=kpk(a,b);return N(T(`Blender A berbunyi tiap ${a} menit, blender B tiap ${b} menit. Baru saja berbunyi bareng. Berapa menit lagi bareng lagi?`),k,`KPK dari ${a} dan ${b} adalah ${k}.`)},
 ()=>{const v=pilih([30,40,60]),t=pilih([90,120,150]);return N(T(`Motor pengantar jus melaju ${v} km/jam selama ${t} menit. Jaraknya berapa km?`),v*t/60,`${t} menit = ${String(t/60).replace('.',',')} jam.`)},
 ()=>{const k=acak(3,5),x=acak(7,12);return N(T(`Umur Ibu ${k} kali umur Ani. Jumlah umur mereka ${(k+1)*x} tahun. Umur Ani berapa?`),x,`Totalnya ${k+1} bagian, satu bagian ${x}.`)},
 ()=>{const p=acak(5,12),l=acak(3,8),t=acak(3,8);return N(T(`Kotak es ukuran ${p} × ${l} × ${t} dm. Volumenya berapa liter?`),p*l*t,'1 dm³ = 1 liter.')},
 ()=>{const p=acak(9,15),l=acak(6,8),s=acak(2,4);return N(T(`Karton ${p} × ${l} cm dipotong persegi sisi ${s} cm di pojoknya. Luas sisanya berapa cm²?`),p*l-s*s,`${p*l} − ${s*s}.`)},
 ()=>{const x=acak(4,15),k=acak(3,6),t=acak(2,9);return N(T(`Sebuah bilangan dikali ${k}, lalu ditambah ${t}, hasilnya ${x*k+t}. Bilangan apa itu?`),x,`Mundur: (${x*k+t} − ${t}) ÷ ${k}.`)},
 ()=>{const f=pilih([6,8,12]),[a,b]=pilih([[2,3],[3,4],[3,5]]);return N(T(`${a*f} mangga dan ${b*f} jambu dibagi ke parsel yang isinya sama, tanpa sisa. Paling banyak jadi berapa parsel?`),f,`FPB dari ${a*f} dan ${b*f}.`)}
]],
smp:[[
 ()=>{const a=acak(2,9),x=acak(3,12),b=acak(2,15);return N(T('Berapa nilai x?',`${a}x + ${b} = ${a*x+b}`),x,`${a}x = ${a*x}.`)},
 ()=>{const a=acak(4,15),b=a+acak(3,20);return N(T('Hitung:',`−${a} + ${b} = ?`),b-a,`Sama dengan ${b} − ${a}.`)},
 ()=>{const a=acak(3,9),b=acak(3,9),c=acak(2,9);return N(T('Hitung:',`(−${a}) × (−${b}) − ${c} = ?`),a*b-c,`Negatif kali negatif = positif ${a*b}.`)},
 ()=>{const a=acak(4,12),b=acak(5,15);return N(T('Hitung:',`${pkt(a,2)} + √${b*b} = ?`),a*a+b,`${a*a} + ${b}.`)},
 ()=>{const a=acak(35,75),b=acak(35,75);return N(T(`Dua sudut segitiga besarnya ${a}° dan ${b}°. Sudut ketiganya berapa derajat?`),180-a-b,'Jumlah sudut segitiga 180°.')},
 ()=>{const k=acak(4,9),a=k+acak(6,12),b=k+acak(5,11);return N(T(`${a+b-k} anak ditanya. ${a} suka mangga, ${b} suka jambu, semua suka paling sedikit satu. Yang suka keduanya berapa?`),k,`${a} + ${b} − ${a+b-k}.`)},
 ()=>{const p=pilih([5,15,20,35,45]),n=pilih([40,60,80,120,200]);return N(T('Hitung:',`${p}% × ${n} = ?`),p*n/100,`${p} × ${n} ÷ 100.`)},
 ()=>{const [a,m,b]=pilih([[6,10,4],[8,15,10],[5,12,6],[4,18,6],[9,8,6]]);return N(T(`${a} orang selesai mengupas buah dalam ${m} menit. Kalau ${b} orang, berapa menit?`),a*m/b,`Total kerja ${a*m} menit-orang, dibagi ${b}.`)},
 ()=>{const s=pilih([25,50,100]),c=2*acak(2,6);return N(T(`Skala peta 1 : ${rb(s*10000)}. Jarak di peta ${c*2} cm. Jarak aslinya berapa km?`),c*2*s/10,`1 cm mewakili ${String(s/10).replace('.',',')} km.`)}
],[
 U.rata,
 ()=>{const x=acak(5,14),y=acak(2,x-1);return N(T('Berapa nilai x?',`x + y = ${x+y}<br>x − y = ${x-y}`),x,`Jumlahkan kedua baris: 2x = ${2*x}.`)},
 ()=>{const t=pilih(TRIPEL),k=t[0]<6?acak(1,3):1,[a,b,c]=t.map(v=>v*k),m=acak(0,2),v=[a,b,c];const s=v.map((z,i)=>i===m?'?':z);return N(T('Berapa panjang sisi yang ditanya?')+gSiku(...s),v[m],`${a}² + ${b}² = ${c}².`)},
 ()=>{const k=acak(1,4);return O(T(`Satu dadu dilempar. Peluang muncul angka lebih dari ${k}?`),pec(6-k,6),['1/6','1/3','1/2','2/3','5/6'],`Ada ${6-k} dari 6 kemungkinan.`)},
 ()=>{const m=acak(2,5),x=acak(1,4),d=acak(2,4),y=acak(1,6);return N(T(`Gradien garis yang melalui (${x}, ${y}) dan (${x+d}, ${y+m*d})?`),m,`${m*d} ÷ ${d}.`)},
 ()=>{const a=acak(3,9),d=acak(3,8),n=pilih([10,12,15,20]);return N(T(`Suku ke-${n} dari barisan ini?`,`${a}, ${a+d}, ${a+2*d}, …`),a+(n-1)*d,`${a} + ${n-1} × ${d}.`)},
 ()=>{const s=kocok([...Array(15)].map((_,i)=>i+3)).slice(0,7),u=s.slice().sort((a,b)=>a-b);return N(T('Median data ini?',s.join(', ')),u[3],`Setelah diurutkan: ${u.join(', ')}.`)},
 ()=>{const r=pilih([7,14,21]);return N(T(`Luas lingkaran berjari-jari ${r} cm (π = 22/7)?`),22*r*r/7,`22/7 × ${r} × ${r}.`)},
 ()=>{const a=acak(2,5),b=acak(a+1,9);return O(T('Faktor dari',`x² + ${a+b}x + ${a*b}`),`(x + ${a})(x + ${b})`,[`(x + 1)(x + ${a*b})`,`(x − ${a})(x − ${b})`,`(x + ${a+1})(x + ${b-1})`].filter(z=>!(b-a===1&&z.includes(`(x + ${a+1})(x + ${b-1})`))),`${a} + ${b} = ${a+b} dan ${a} × ${b} = ${a*b}.`)}
],[
 U.rasa,U.balik,U.blender,U.bagi2,U.sisa,
 ()=>{const n=acak(6,12);return N(T(`Segi-${n} punya berapa diagonal?`),n*(n-3)/2,`${n} × ${n-3} ÷ 2.`)},
 ()=>{const k=acak(1,2);return N(T(`Persegi bersisi ${14*k} cm berisi lingkaran yang menyentuh keempat sisinya. Luas persegi di luar lingkaran berapa cm² (π = 22/7)?`),42*k*k,`${196*k*k} − ${154*k*k}.`)},
 ()=>{const s=acak(4,10);return N(T(`Dua dadu berbeda warna dilempar. Ada berapa cara mendapat jumlah ${s}?`),6-Math.abs(7-s),'Daftar pasangannya satu per satu, urutan dihitung.')},
 ()=>{const m=pilih([40,50,60,100]),d=acak(1,4);return N(T('Hitung tanpa kalkulator:',`${pkt(m+d,2)} − ${pkt(m-d,2)} = ?`),4*m*d,`(a − b)(a + b) = ${2*d} × ${2*m}.`)}
]],
sma:[[
 ()=>{const b=pilih([2,3,5]),n=b===2?acak(4,8):acak(2,4);return N(T('Berapa nilainya?',`<sup>${b}</sup>log ${b**n}`),n,`${b} pangkat ${n} = ${b**n}.`)},
 ()=>{const a=acak(2,5),b=acak(1,7),c=acak(2,6),x=acak(1,4);return N(T(`f(x) = ${a}x + ${b} dan g(x) = x² + ${c}. Berapa f(g(${x}))?`),a*(x*x+c)+b,`g(${x}) = ${x*x+c}.`)},
 ()=>{const a=acak(2,5),r=pilih([2,3]),n=r===2?acak(5,7):5;return N(T(`Suku ke-${n} dari barisan ini?`,`${a}, ${a*r}, ${a*r*r}, …`),a*r**(n-1),`${a} × ${r} pangkat ${n-1}.`)},
 ()=>{const p=acak(2,9),q=acak(2,9);return N(T('Jumlah kedua akar persamaan ini?',`x² − ${p+q}x + ${p*q} = 0`),p+q,`Jumlah akar = −b/a. Akarnya ${p} dan ${q}.`)},
 ()=>{const [s,v]=pilih([['sin 30°','1/2'],['cos 60°','1/2'],['tan 45°','1'],['sin 90°','1'],['cos 0°','1'],['cos 30°','½√3'],['sin 60°','½√3'],['sin 45°','½√2'],['cos 90°','0']]);return O(T('Berapa nilainya?',s),v,['1/2','1','0','½√3','½√2'],'Nilai sudut istimewa.')},
 ()=>{const a=acak(2,5),b=acak(1,9),c=acak(1,4);return N(T(`f(x) = ${a}x² + ${kf(b)}x. Berapa f′(${c})?`),2*a*c+b,`f′(x) = ${2*a}x + ${b}.`)},
 ()=>{const a=acak(1,5),x=acak(2,6);return N(T('Berapa nilai x?',`2<sup>x + ${a}</sup> = ${2**(x+a)}`),x,`${2**(x+a)} = 2 pangkat ${x+a}.`)},
 ()=>{const a=acak(4,9),d=acak(3,8),b=acak(1,3),c=acak(1,3);return N(T('Determinan matriks ini?')+gMat([[a,b],[c,d]]),a*d-b*c,`${a} × ${d} − ${b} × ${c}.`)},
 ()=>{const [a,b,c,d]=[acak(1,6),acak(1,6),acak(1,6),acak(1,6)];return N(T(`Hasil kali titik vektor (${a}, ${b}) dan (${c}, ${d})?`),a*c+b*d,`${a*c} + ${b*d}.`)}
],[
 ()=>{const a=acak(3,12);return N(T('Berapa limitnya?',`lim<sub>x→${a}</sub> (x² − ${a*a}) / (x − ${a})`),2*a,`Sederhanakan jadi x + ${a}.`)},
 ()=>{const a=acak(1,4),b=acak(2,4),c=acak(1,6);return N(T('Hitung integralnya:',`∫<sub>0</sub><sup>${b}</sup> (${2*a}x + ${c}) dx`),a*b*b+c*b,`${a===1?'':a}x² + ${c===1?'':c}x, dari 0 sampai ${b}.`)},
 ()=>{const n=acak(5,9);return N(T(`${n} orang lomba minum jus. Ada berapa susunan juara 1, 2, dan 3?`),n*(n-1)*(n-2),`${n} × ${n-1} × ${n-2}.`)},
 ()=>{const n=acak(6,10);return N(T(`Dari ${n} buah berbeda dipilih 3 untuk satu jus campur. Ada berapa pilihan?`),komb(n,3),`${n} × ${n-1} × ${n-2} ÷ 6.`)},
 ()=>{const r=pilih([2,3,4]),k=acak(2,8),a=k*(r-1);return N(T('Jumlah deret tak hingga ini?',`${a*r*r} + ${a*r} + ${a} + …`),a*r*r*r/(r-1),`a ÷ (1 − 1/${r}).`)},
 ()=>{const k=4*acak(5,12);return N(T(`Pagar ${k} m dibentuk jadi persegi panjang. Luas terbesarnya berapa m²?`),k*k/16,`Paling luas saat jadi persegi bersisi ${k/4} m.`)},
 ()=>{const k=acak(1,2);return O(T(`Tiga koin dilempar. Peluang tepat ${k} angka?`),'3/8',['1/8','1/4','1/2','1/3'],'3 dari 8 kemungkinan.')},
 ()=>{const [a,b,n]=pilih([[25,4,2],[125,8,3],[50,20,3],[40,25,3],[5,2,1],[500,20,4]]);return N(T('Berapa nilainya?',`log ${a} + log ${b}`),n,`log ${rb(a*b)}.`)},
 ()=>{const s=acak(8,14),p=acak(12,30);return N(T('Diketahui',`a + b = ${s}, ab = ${p}<br>a² + b² = ?`),s*s-2*p,`(a + b)² − 2ab = ${s*s} − ${2*p}.`)}
],[
 U.satuan,U.salam,U.sisa,U.jalan,U.ganjil,
 ()=>{const [x,y,z]=[acak(2,9),acak(2,9),acak(2,9)];return N(T('Berapa 🍈 + 🥭 + 🥑?',`🍈 + 🥭 = ${x+y}<br>🥭 + 🥑 = ${y+z}<br>🍈 + 🥑 = ${x+z}`),x+y+z,`Jumlahkan ketiganya, ${2*(x+y+z)}, lalu bagi 2.`)},
 ()=>{const k=acak(3,9);return N(T('Diketahui',`a + 1/a = ${k}<br>a² + 1/a² = ?`),k*k-2,`Kuadratkan: ${k*k} = a² + 2 + 1/a².`)},
 ()=>{const [x,d,n]=pilih([[4,2,3],[8,4,5],[4,3,2],[8,6,4],[16,8,7],[8,7,3]]);return N(T('Berapa nilai x?',`<sup>2</sup>log x + <sup>2</sup>log (x − ${d}) = ${n}`),x,`x(x − ${d}) = ${2**n}, dan x harus lebih dari ${d}.`)},
 ()=>{const k=pilih([3,4,5]);return N(T(`Sisi-sisi segitiga ${3*k}, ${4*k}, dan ${5*k} cm. Jari-jari lingkaran dalamnya berapa cm?`),k,`Luas ${6*k*k} ÷ setengah keliling ${6*k}.`)}
]],
kuliah:[[
 ()=>{const a=acak(1,4),b=acak(1,5),c=acak(1,3);return N(T(`f(x) = ${kf(a)}x³ + ${kf(b)}x². Berapa f″(${c})?`),6*a*c+2*b,`f″(x) = ${6*a}x + ${2*b}.`)},
 ()=>{const b=acak(2,4),k=acak(2,6);return N(T('Berapa limitnya?',`lim<sub>x→0</sub> sin(${b*k}x) / ${b}x`),k,`${b*k} ÷ ${b}.`)},
 ()=>{const n=acak(17,63);return N(T('Ubah ke desimal:',`${n.toString(2)}<sub>2</sub>`),n,'Jumlahkan pangkat dua di posisi angka 1.')},
 ()=>{const a=acak(2,9),n=acak(3,5),m=pilih([5,7,9,11]);return N(T('Hitung:',`${pkt(a,n)} mod ${m}`),a**n%m,`${pkt(a,n)} = ${rb(a**n)}.`)},
 ()=>{const [a,b,c]=[acak(2,6),acak(2,5),acak(2,5)];return N(T('Determinan matriks ini?')+gMat([[a,acak(1,9),acak(1,9)],[0,b,acak(1,9)],[0,0,c]]),a*b*c,'Matriks segitiga: kalikan diagonalnya.')},
 ()=>{const n=acak(6,15);return N(T(`Graf lengkap dengan ${n} simpul punya berapa sisi?`),n*(n-1)/2,`${n} × ${n-1} ÷ 2.`)},
 ()=>{const c=acak(1,7),b=acak(2,3);return N(T('Hitung integralnya:',`∫<sub>0</sub><sup>${b}</sup> (3x² + ${c}) dx`),b**3+c*b,`x³ + ${kf(c)}x di x = ${b}.`)},
 ()=>{const p=acak(2,5),k=2*acak(1,4);return N(T(`Dadu dilempar. Kamu dapat ${k} poin × angka yang muncul, dikurangi ${p}. Nilai harapannya?`),k*3.5-p,`${k} × 3,5 − ${p}.`)},
 ()=>O(T('Turunan dari',pilih(['ln x','ln 5x'])),'1/x',['5/x','e<sup>x</sup>','x ln x'],'Konstanta di dalam ln hilang saat diturunkan.')
],[
 ()=>{const a=acak(3,9),b=acak(1,a);return N(T('Nilai eigen terbesar matriks ini?')+gMat([[a,b],[b,a]]),a+b,`Nilai eigennya ${a+b} dan ${a-b}.`)},
 ()=>{const [x,y,k]=[acak(1,4),acak(1,4),acak(2,5)];return N(T(`f(x, y) = x²y + ${k}x. Berapa ∂f/∂x di (${x}, ${y})?`),2*x*y+k,`∂f/∂x = 2xy + ${k}.`)},
 ()=>{const p=pilih([20,25,40,50]),n=pilih([20,40,60,100]);return N(T(`Peluang pembeli memilih mangga ${p}%. Dari ${n} pembeli, harapan yang memilih mangga berapa?`),n*p/100,'Binomial: E(X) = np.')},
 ()=>{const a=acak(2,5),v=acak(2,9),b=acak(1,9);return N(T(`Var(X) = ${v}. Berapa Var(${a}X + ${b})?`),a*a*v,`a² Var(X) = ${a*a} × ${v}. Tambahan ${b} tidak berpengaruh.`)},
 ()=>{const f=pilih([12,17,21,24]),[a,b]=pilih([[5,8],[7,11],[8,13],[9,14]]);return N(T(`FPB dari ${a*f} dan ${b*f}?`),f,'Pakai algoritma Euclid: ambil sisa bagi berulang.')},
 ()=>{const [s,o]=pilih([['Pencarian biner di n data','O(log n)'],['Dua perulangan bersarang, masing-masing n','O(n²)'],['Merge sort','O(n log n)'],['Mencari nilai terbesar di larik acak','O(n)']]);return O(T(`Kompleksitas waktunya? ${s}.`),o,['O(1)','O(log n)','O(n)','O(n log n)','O(n²)'],'Hitung berapa kali data disentuh.')},
 ()=>{const m=pilih([7,11,13]),a=acak(2,m-2);let x=1;while(a*x%m!==1)x++;return N(T(`Invers dari ${a} modulo ${m} (antara 1 dan ${m-1})?`),x,`${a} × ${x} = ${a*x} ≡ 1.`)},
 ()=>{const k=acak(2,6),n=acak(5,12);return N(T(`Elemen kanan atas dari matriks ini dipangkatkan ${n}?`)+gMat([[1,k],[0,1]]),k*n,`Tiap perkalian menambah ${k}.`)},
 ()=>{const n=pilih([25,30,50,75,100]);const z=Math.floor(n/5)+Math.floor(n/25);return N(T(`Ada berapa angka nol di belakang ${n}! ?`),z,'Hitung faktor 5 di dalamnya.')}
],[
 U.satuan,U.jalan,
 ()=>{const n=pilih([20,30,36,45,60,72,84,100]);let c=0;for(let i=1;i<=n;i++)if(fpb(i,n)===1)c++;return N(T(`Berapa φ(${n}), banyak bilangan 1 sampai ${n} yang relatif prima dengan ${n}?`),c,'Kalikan n dengan (1 − 1/p) untuk tiap faktor prima p.')},
 ()=>{const [n,d]=pilih([[4,9],[5,44]]);return N(T(`${n} orang menukar botolnya secara acak. Ada berapa cara sehingga tidak ada yang dapat botolnya sendiri?`),d,`Derangemen ${n} benda.`)},
 ()=>{const n=acak(4,6);return N(T(`Ada berapa pohon berlabel dengan ${n} simpul?`),n**(n-2),`Rumus Cayley: n pangkat (n − 2).`)},
 ()=>{const n=acak(5,9),k=acak(3,4);return N(T(`${n} botol yang sama dibagi ke ${k} orang, boleh ada yang tidak dapat. Ada berapa cara?`),komb(n+k-1,k-1),`C(${n+k-1}, ${k-1}).`)},
 ()=>{const n=acak(3,7);return N(T('Hitung integralnya:',`∫<sub>0</sub><sup>∞</sup> x<sup>${n}</sup> e<sup>−x</sup> dx`),fak(n),`Fungsi gamma: ${n}!.`)},
 ()=>{const a=acak(1,3),b=acak(2,4),n=acak(3,4);return N(T(`Matriks A punya nilai eigen ${a} dan ${b}. Berapa trace dari A${'<sup>'+n+'</sup>'}?`),a**n+b**n,`${pkt(a,n)} + ${pkt(b,n)}.`)},
 ()=>{const n=acak(4,6);return N(T(`Ada berapa fungsi onto dari ${n} orang ke 2 rasa jus?`),2**n-2,`2 pangkat ${n}, dikurangi 2 yang memakai satu rasa saja.`)}
]],
umum:[[
 U.kembali,U.diskon,U.gelas,U.pola,U.lipat,U.buah,
 ()=>{const h=acak(0,6),n=acak(9,40);return O(T(`Sekarang hari ${HARI[h]}. ${n} hari lagi hari apa?`),HARI[(h+n)%7],HARI,`${n} dibagi 7 bersisa ${n%7}.`)},
 ()=>{const n=acak(3,6),k=acak(8,20)*1000;return N(T(`Patungan ${n} orang, totalnya ${uang(n*k)}. Masing-masing bayar berapa rupiah?`),k,`${uang(n*k)} ÷ ${n}.`)},
 ()=>{const a=acak(6,12),b=acak(4,9);return N(T('Angka yang hilang?',`? × ${b} = ${a*b}`),a,`${a*b} ÷ ${b}.`)}
],[
 logika,logika,U.naik,U.rata,U.rasa,U.balik,U.resep,
 ()=>{const a=pilih([20000,40000,50000]),p=pilih([10,20,50]);return O(T(`Omzet naik dari ${uang(a)} jadi ${uang(a*(100+p)/100)}. Naiknya berapa persen?`),p+'%',['5%','10%','15%','20%','25%','50%'],`Kenaikan ${uang(a*p/100)} dari ${uang(a)}.`)},
 ()=>{const x=acak(8,15),d=acak(3,6),t=acak(4,8);return N(T(`Kakak ${d} tahun lebih tua dari adik. ${t} tahun lagi jumlah umur mereka ${2*x+d+2*t}. Umur adik sekarang?`),x,`Sekarang jumlahnya ${2*x+d}.`)},
 ()=>{const h=acak(3,11),b=30*h>180?360-30*h:30*h;return N(T(`Jam ${h}.00 tepat. Sudut kecil antara dua jarumnya berapa derajat?`)+gJam(h,0),b,'Jarak antar angka jam 30°.')}
],[
 logika,U.salam,U.bagi2,U.sisa,U.blender,U.ganjil,U.jalan,
 ()=>{const h=acak(1,10);let b=Math.abs(30*h+15-180);if(b>180)b=360-b;return N(T(`Jam ${h}.30 tepat. Sudut kecil antara dua jarumnya berapa derajat?`)+gJam(h,30),b,'Jarum pendek sudah bergeser setengah angka.')},
 ()=>{const a=acak(3,8),b=acak(2,6);return N(T(`Uang di toples: ${a+b} lembar, campuran Rp5.000 dan Rp2.000, total ${uang(a*5000+b*2000)}. Lembaran Rp5.000 ada berapa?`),a,`Kalau semua Rp2.000, kurang ${uang(a*3000)}. Bagi Rp3.000.`)},
 ()=>{const n=acak(4,6);return N(T(`${n} orang duduk melingkar minum jus. Ada berapa susunan duduk berbeda?`),fak(n-1),`(${n} − 1)! karena putaran dianggap sama.`)}
]]};
if(typeof module!=='undefined')module.exports={SOAL,HARIAN,U,fpb};
