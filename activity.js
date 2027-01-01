const activityCategories=[["tree", "Tree maintenance", "Penyelenggaraan pokok"], ["clean", "Landscape & cleaning", "Landskap & pembersihan"], ["site", "Machinery & site works", "Jentera & kerja tapak"], ["contracts", "Contracts & ceremonies", "Kontrak & majlis"], ["outreach", "Exhibitions & training", "Pameran & latihan"]];
const activities=[
{"n":2027010206,"file":"20270102-0006","cat":"clean","en":"Grass cutting","bm":"Pemotongan rumput","w":480,"h":360,"fw":1080,"fh":810},
{"n":2027010211,"file":"20270102-0011","cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":640,"fw":900,"fh":1200},
{"n":2027010200,"file":"20270102-0000","cat":"clean","en":"Watering park plants","bm":"Menyiram tanaman di taman","w":480,"h":360,"fw":1080,"fh":810},
{"n":54,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":2027010202,"file":"20270102-0002","cat":"clean","en":"Mopping washroom floor","bm":"Mengepel lantai tandas","w":480,"h":640,"fw":780,"fh":1040},
{"n":2027010210,"file":"20270102-0010","cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":640,"fw":900,"fh":1200},
{"n":2027010208,"file":"20270102-0008","cat":"clean","en":"Lakeside cleaning","bm":"Pembersihan tepi tasik","w":480,"h":360,"fw":1080,"fh":810},
{"n":11,"cat":"contracts","en":"Official ceremony","bm":"Majlis rasmi","w":480,"h":320,"fw":1080,"fh":719},
{"n":2027010204,"file":"20270102-0004","cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":640,"fw":900,"fh":1200},
{"n":2027010201,"file":"20270102-0001","cat":"clean","en":"Garden bed maintenance","bm":"Penyelenggaraan batas tanaman","w":480,"h":360,"fw":1080,"fh":810},
{"n":2027010207,"file":"20270102-0007","cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":853,"fw":675,"fh":1200},
{"n":2027010205,"file":"20270102-0005","cat":"clean","en":"Park waste collection","bm":"Pengumpulan sampah di taman","w":480,"h":360,"fw":1024,"fh":768},
{"n":2027010203,"file":"20270102-0003","cat":"clean","en":"Cleaning washroom sink","bm":"Membersihkan sinki tandas","w":480,"h":640,"fw":780,"fh":1040},
{"n":2027010209,"file":"20270102-0009","cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":853,"fw":675,"fh":1200},
{"n":2027010212,"file":"20270102-0012","cat":"site","en":"Skylift equipment","bm":"Peralatan Skylift","w":480,"h":640,"fw":900,"fh":1200},
{"n":17,"cat":"outreach","en":"SHB exhibition booth","bm":"Reruai pameran SHB","w":480,"h":360,"fw":1080,"fh":810},
{"n":37,"cat":"site","en":"Shelter construction","bm":"Pembinaan struktur teduhan","w":480,"h":360,"fw":1080,"fh":810},
{"n":46,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":30,"cat":"outreach","en":"Team at a training programme","bm":"Pasukan dalam program latihan","w":480,"h":360,"fw":1080,"fh":810},
{"n":61,"cat":"site","en":"Skylift equipment","bm":"Peralatan Skylift","w":480,"h":360,"fw":1080,"fh":810},
{"n":62,"cat":"tree","en":"Landscape waste cleanup","bm":"Pembersihan sisa landskap","w":480,"h":360,"fw":1080,"fh":810},
{"n":8,"cat":"contracts","en":"Official ceremony","bm":"Majlis rasmi","w":480,"h":320,"fw":1080,"fh":719},
{"n":9,"cat":"contracts","en":"Contract signing ceremony","bm":"Majlis menandatangani kontrak","w":480,"h":320,"fw":1080,"fh":719},
{"n":10,"cat":"site","en":"Commercial truck support","bm":"Sokongan lori komersial","w":480,"h":640,"fw":810,"fh":1080},
{"n":12,"cat":"outreach","en":"SHB exhibition booth","bm":"Reruai pameran SHB","w":480,"h":360,"fw":1080,"fh":810},
{"n":14,"cat":"outreach","en":"SHB exhibition booth","bm":"Reruai pameran SHB","w":480,"h":360,"fw":1080,"fh":810},
{"n":18,"cat":"outreach","en":"Industry fair","bm":"Pesta industri","w":480,"h":270,"fw":1080,"fh":607},
{"n":20,"cat":"tree","en":"Tree removal with a crane","bm":"Penebangan pokok menggunakan kren","w":480,"h":854,"fw":607,"fh":1080},
{"n":21,"cat":"tree","en":"Fallen tree and timber removal","bm":"Pengurusan pokok tumbang dan sisa kayu","w":480,"h":854,"fw":607,"fh":1080},
{"n":22,"cat":"tree","en":"Tree removal with a crane","bm":"Penebangan pokok menggunakan kren","w":480,"h":640,"fw":744,"fh":992},
{"n":23,"cat":"outreach","en":"Training workshop","bm":"Bengkel latihan","w":480,"h":640,"fw":810,"fh":1080},
{"n":24,"cat":"outreach","en":"Training workshop","bm":"Bengkel latihan","w":480,"h":360,"fw":1080,"fh":810},
{"n":26,"cat":"outreach","en":"Training workshop","bm":"Bengkel latihan","w":480,"h":640,"fw":810,"fh":1080},
{"n":27,"cat":"outreach","en":"Training workshop","bm":"Bengkel latihan","w":480,"h":360,"fw":1080,"fh":810},
{"n":29,"cat":"outreach","en":"Training workshop","bm":"Bengkel latihan","w":480,"h":360,"fw":1080,"fh":810},
{"n":33,"cat":"site","en":"Skylift work at height","bm":"Kerja di tempat tinggi menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":35,"cat":"site","en":"Shelter construction","bm":"Pembinaan struktur teduhan","w":480,"h":270,"fw":1080,"fh":607},
{"n":38,"cat":"site","en":"Concrete delivery on site","bm":"Penghantaran konkrit di tapak","w":480,"h":854,"fw":607,"fh":1080},
{"n":39,"cat":"site","en":"Shelter construction","bm":"Pembinaan struktur teduhan","w":480,"h":640,"fw":810,"fh":1080},
{"n":41,"cat":"contracts","en":"Appreciation ceremony","bm":"Majlis penghargaan","w":480,"h":320,"fw":1080,"fh":720},
{"n":45,"cat":"site","en":"Shelter construction","bm":"Pembinaan struktur teduhan","w":480,"h":640,"fw":810,"fh":1080},
{"n":48,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":49,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":51,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":52,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":56,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":57,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":58,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":59,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":60,"cat":"tree","en":"Landscape waste cleanup","bm":"Pembersihan sisa landskap","w":480,"h":360,"fw":1080,"fh":810},
{"n":63,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":64,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":66,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080},
{"n":67,"cat":"tree","en":"Tree pruning with a skylift","bm":"Pemangkasan pokok menggunakan Skylift","w":480,"h":640,"fw":810,"fh":1080}
];
const activityFilters=document.querySelector('#activity-filters'),activityGrid=document.querySelector('#activity-grid'),activityMore=document.querySelector('#activity-more');
let activityFilter='all',activityLimit=matchMedia('(max-width:600px)').matches?4:8;
function renderActivities(){
 const pair=c=>Array.isArray(c)?(lang==='bm'?c[2]:c[1]):c[lang];
 activityFilters.setAttribute('aria-label',phrase('Filter activities','Tapis aktiviti'));
 activityFilters.innerHTML=[['all','All activities','Semua aktiviti'],...activityCategories].map(c=>`<button type="button" data-activity-filter="${c[0]}" aria-pressed="${activityFilter===c[0]}" data-en="${c[1]}" data-bm="${c[2]}">${pair(c)}</button>`).join('');
 const list=activities.filter(a=>activityFilter==='all'||a.cat===activityFilter);
 activityGrid.innerHTML=list.slice(0,activityLimit).map(a=>{
  const id=a.file||String(a.n).padStart(4,'0'),c=activityCategories.find(c=>c[0]===a.cat);
  return `<figure><button type="button" class="project-photo activity-photo" data-activity="${a.n}" aria-label="${phrase('View photo','Lihat foto')}: ${pair(a)}"><img src="assets/activity/activity-${id}-thumb.webp" alt="${pair(a)}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async"></button><figcaption><b data-en="${a.en}" data-bm="${a.bm}">${pair(a)}</b><span data-en="${c[1]}" data-bm="${c[2]}">${pair(c)}</span></figcaption></figure>`;
 }).join('');
 activityMore.hidden=activityLimit>=list.length;
 activityMore.textContent=activityMore.dataset[lang];
}
activityFilters.addEventListener('click',e=>{
 const btn=e.target.closest('[data-activity-filter]');if(!btn)return;
 activityFilter=btn.dataset.activityFilter;
 activityLimit=matchMedia('(max-width:600px)').matches?4:8;
 renderActivities();
 activityFilters.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});
activityGrid.addEventListener('click',e=>{
 const btn=e.target.closest('[data-activity]');if(!btn)return;
 const a=activities.find(a=>a.n===Number(btn.dataset.activity));
 openPhoto('assets/activity/activity-'+(a.file||String(a.n).padStart(4,'0'))+'.webp',lang==='bm'?a.bm:a.en,a.fw,a.fh);
});
activityMore.addEventListener('click',()=>{
 const previous=activityLimit;
 activityLimit+=matchMedia('(max-width:600px)').matches?4:8;
 renderActivities();
 const next=activityGrid.querySelectorAll('.activity-photo')[previous];
 if(next)next.focus({preventScroll:true});
});
document.addEventListener('shb-language',renderActivities);
renderActivities();
