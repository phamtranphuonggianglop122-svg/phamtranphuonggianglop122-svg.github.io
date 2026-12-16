/* Thu Hà — Portfolio 2026 · Cosmos */
const DIM={"avatar": [480, 720], "d_arch": [720, 520], "d_chair": [560, 760], "d_chin": [520, 600], "d_collar": [560, 760], "d_double": [720, 620], "d_ear": [520, 600], "d_eyes": [720, 480], "d_face": [600, 600], "d_full": [560, 760], "d_lace": [560, 520], "d_lineup": [900, 560], "d_wide": [900, 560], "e_chair": [480, 600], "e_face": [400, 420], "e_full": [560, 760], "e_hair": [560, 760], "e_half": [760, 560], "e_lace": [560, 480], "e_red": [560, 700], "e_shoulder": [560, 760], "e_wide": [900, 560], "g1_bw_button": [420, 560], "g1_bw_chin": [560, 760], "g1_bw_lace": [480, 420], "g1_bw_silk": [560, 760], "g1_chin": [540, 480], "g1_collar": [760, 560], "g1_ear": [520, 600], "g1_eyes": [720, 480], "g1_face": [600, 600], "g1_full": [560, 760], "g1_hair": [560, 760], "g1_lace": [600, 520], "g1_mirror": [560, 760], "g1_motion": [560, 760], "g1_shoulder": [560, 700], "g1_wrist": [600, 460], "n_chair": [480, 600], "n_face": [360, 400], "n_full": [560, 760], "n_hair": [560, 760], "n_lace": [560, 460], "n_land": [760, 560], "n_silk": [560, 560], "n_wide": [900, 560], "n_wrist": [560, 700], "p1_paint": [760, 560], "petal_red": [760, 560], "sw_lace": [300, 300], "sw_organza": [300, 300], "sw_silk": [300, 300], "sw_tweed": [300, 300]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const MOB=()=>innerWidth<760;
/* ================= DATA ================= */
const COVER={
 p1:()=>`<div class="cov cov1"><i class="ph I-p1_paint bg"></i><i class="ph I-g1_motion ins"></i><div class="t">Crimson Bloomyard</div><div class="pn">Project 1</div></div>`,
 p2:()=>`<div class="cov cov2"><i class="ph I-e_half bg"></i><div class="t">ECHO</div><div class="s">SS · 26</div><div class="pn">Project 2</div></div>`,
 p3:()=>`<div class="cov cov3"><i class="ph I-n_land bg"></i><div class="t">Adri.ft</div><div class="s">The Unhidden Layer</div><div class="pn">Project 3</div></div>`,
 p4:()=>`<div class="cov cov4"><i class="ph I-d_lineup bg"></i><div class="box">DREAMTONGUE</div><div class="pr">Project 4</div></div>`
};
const P=[
 {id:'p1',no:'01',vi:'Huyết Hoa',en:'Crimson Bloomyard',ar:'4/3',note:'#d8acbd',nt:'#5a2c40',nk:'#3b2430',kick:'Đồ án tốt nghiệp · Thiết kế thời trang',
  desc:'Cơ thể như một khu vườn đang nở. Lace, organza và những mảng đỏ son mô phỏng cánh hoa bung ra theo từng chuyển động.',
  acc:'#c0283c',pal:['#3b0a10','#c23a26','#e8826a','#f6cdb4','#f3ece4','#8a8a52'],
  gal:['g1_motion','g1_full','g1_face','g1_hair','g1_lace','g1_chin','g1_mirror','g1_shoulder','g1_ear','g1_wrist','g1_collar','g1_eyes','p1_paint'],
  gcap:'Cơ thể con người không phải một khối lạnh lẽo, mà là một mảnh đất đang thở. Da, xương và vải cùng nở ra như một khu vườn.',
  pages:['cover','concept','mind','mood','research','material','sketch','color','process','fitting','final1','final2']},
 {id:'p2',no:'02',vi:'Tiếng Vọng',en:'ECHO',ar:'3/4',note:'#e9b9a8',nt:'#7a2414',nk:'#3a1a14',kick:'BST Xuân Hè 2026',
  desc:'Một bộ sưu tập về chuyển động: vải xếp ly và cắt laser để mỗi bước đi để lại một “dư ảnh”, như tiếng vọng còn ngân lại.',
  acc:'#e2321f',pal:['#140306','#5a0a0e','#e2321f','#ff8a5c','#ffd9c0','#f4efe7'],
  gal:['e_half','e_red','e_face','e_full','e_wide','e_lace','e_shoulder','e_hair','e_chair'],
  gcap:'Chuyển động được giữ lại trên bề mặt vải: mỗi đường xếp ly là một nhịp vọng của cơ thể.',
  pages:['cover','concept','mood','research','sketch','color','process','final1']},
 {id:'p3',no:'03',vi:'Trôi',en:'Adri.ft',ar:'4/3',note:'#b8c4c8',nt:'#24404a',nk:'#1f2c31',kick:'Dự án cá nhân · Fashion film',
  desc:'Lớp áo thứ hai của cơ thể: lụa ngủ, lace và dạ kể câu chuyện về một người trôi giữa giấc ngủ và tỉnh thức.',
  acc:'#2f5560',pal:['#05090c','#1d3640','#2f5560','#8fa7ab','#f5c9d6','#efe6e2'],
  gal:['n_land','n_full','n_face','n_wide','n_hair','n_lace','n_wrist','n_chair','n_silk'],
  gcap:'Giữa hai giấc mơ là một lớp vải mỏng — nơi cơ thể vừa được che giấu, vừa được phơi bày.',
  pages:['cover','concept','mind','research','sketch','color','fitting','final1']},
 {id:'p4',no:'04',vi:'Mộng Ngữ',en:'Dreamtongue',ar:'4/3',note:'#aec4e6',nt:'#23406e',nk:'#1d2a44',kick:'Thiết kế nhân vật số · 3D',video:true,
  desc:'Thế giới ngọt ngào và kỳ quái của ngôn ngữ trong mơ: màu kẹo, gương soi và những nhân vật được dựng bằng CLO3D & Blender.',
  acc:'#ff3d8f',pal:['#7a0a3c','#ff5fa2','#ffd36b','#bff7e6','#21c6a8','#5fb6ff'],
  gal:['d_lineup','d_full','d_face','d_double','d_arch','d_eyes','d_wide','d_lace','d_chin','d_collar','d_ear','d_chair'],
  gcap:'Những nhân vật nói bằng màu sắc thay vì ngôn từ — mỗi bộ trang phục là một “từ” trong giấc mơ.',
  pages:['cover','theme','mood','scene','sketch','color','scene2','grid']}
];
const LABEL={cover:'Trang bìa',concept:'Ý tưởng · Concept',mind:'Bản đồ cảm hứng',mood:'Moodboard',research:'Nghiên cứu · Research',material:'Chất liệu & màu sắc',sketch:'Phác thảo · Fashion illustration',color:'Lineup màu',process:'Quy trình sản xuất',fitting:'Fitting · Chỉnh sửa',final1:'Thành phẩm (1)',final2:'Thành phẩm (2)',theme:'Chủ đề · Theme',scene:'Bối cảnh · Scene inspiration',scene2:'Dựng cảnh · Scene display',grid:'Thành phẩm · Lookbook'};
const NOTEPL={cover:'Bìa dự án',concept:'Ý tưởng chủ đạo',mind:'Từ khoá & cảm hứng',mood:'Không khí bộ sưu tập',research:'Tư liệu tham khảo',material:'Vải, chất liệu, bảng màu',sketch:'Phác thảo dáng',color:'Phối màu lineup',process:'Từ rập đến may',fitting:'Thử đồ & chỉnh form',final1:'Hình ảnh hoàn thiện',final2:'Hình ảnh hoàn thiện',theme:'Trình bày chủ đề',scene:'Cảm hứng bối cảnh',scene2:'Dựng cảnh 3D',grid:'Lookbook'};

/* ================= CROQUIS (fashion illustration) ================= */
function croquis(p,filled,n){
  const R=(s=>()=>(s=(s*9301+49297)%233280)/233280)(p.no*7+3);
  const W=n*100,out=[];
  for(let i=0;i<n;i++){
    const cx=50+i*100, lean=(R()-.5)*5, sw=15+R()*8, hl=70+R()*150, hw=18+R()*40, puff=R()>.5, ruf=R()>.45, coat=R()>.7;
    const hemY=150+hl, c1=p.pal[(i+1)%p.pal.length], c2=p.pal[(i+3)%p.pal.length], stroke='#2a2326';
    const fill=filled?c1:'none', f2=filled?c2:'none';
    let g=`<g transform="rotate(${lean.toFixed(1)} ${cx} 380)">`;
    // legs
    const step=(R()-.5)*16;
    g+=`<path d="M${cx-5} 150 L${cx-7+step} 372 l-5 8 M${cx+5} 150 L${cx+7} 372 l6 7" stroke="${stroke}" stroke-width="1.1" fill="none" opacity=".75"/>`;
    if(filled) g+=`<path d="M${cx-8+step} 340 L${cx-12+step} 381 L${cx-1+step} 381 L${cx-3+step} 338Z M${cx+4} 340 L${cx+5} 380 L${cx+14} 380 L${cx+10} 338Z" fill="${p.pal[0]}" opacity=".85"/>`;
    // arms
    const ax=sw+3;
    g+=`<path d="M${cx-ax} 66 Q${cx-ax-8} 110 ${cx-ax-2} 160 M${cx+ax} 66 Q${cx+ax+10} 105 ${cx+ax+18} 150" stroke="${stroke}" stroke-width="1.1" fill="none" opacity=".7"/>`;
    // garment
    let hem='';
    if(ruf){const k=6;for(let j=0;j<=k;j++){const x=cx+hw-(2*hw*j/k);hem+=` Q${(x+hw/k).toFixed(1)} ${hemY+8} ${x.toFixed(1)} ${hemY}`}}
    else hem=` Q${cx} ${hemY+6} ${cx-hw} ${hemY}`;
    const body=`M${cx-sw} 64 Q${cx-sw+2} 95 ${cx-9} 122 Q${cx-hw*.55} ${150+hl*.35} ${cx-hw} ${hemY} L${cx+hw} ${hemY}`;
    const dress=`M${cx-sw} 64 L${cx+sw} 64 Q${cx+sw-2} 95 ${cx+9} 122 Q${cx+hw*.55} ${150+hl*.35} ${cx+hw} ${hemY}${hem.replace(/^ Q/,' Q')} Q${cx-hw*.55} ${150+hl*.35} ${cx-9} 122 Q${cx-sw+2} 95 ${cx-sw} 64Z`;
    g+=`<path d="${dress}" fill="${fill}" fill-opacity=".9" stroke="${stroke}" stroke-width="1.15"/>`;
    if(coat) g+=`<path d="M${cx-sw-3} 62 L${cx-sw-6} ${150+hl*.5} L${cx-4} ${150+hl*.5} L${cx-2} 70Z M${cx+sw+3} 62 L${cx+sw+6} ${150+hl*.5} L${cx+4} ${150+hl*.5} L${cx+2} 70Z" fill="${f2}" fill-opacity=".85" stroke="${stroke}" stroke-width="1"/>`;
    if(puff) g+=`<ellipse cx="${cx-sw-2}" cy="70" rx="9" ry="11" fill="${f2}" stroke="${stroke}" stroke-width="1"/><ellipse cx="${cx+sw+2}" cy="70" rx="9" ry="11" fill="${f2}" stroke="${stroke}" stroke-width="1"/>`;
    for(let j=0;j<4;j++){const y=130+j*hl/5;g+=`<path d="M${cx-6-j*hw/8} ${y} q${4+j*2} ${10+j*4} ${2+j} ${20+j*6}" stroke="${stroke}" stroke-width=".6" fill="none" opacity=".45"/>`}
    // head/neck/hair
    g+=`<path d="M${cx-3} 50 L${cx-3} 62 M${cx+3} 50 L${cx+3} 62" stroke="${stroke}" stroke-width="1"/>`;
    g+=`<ellipse cx="${cx}" cy="40" rx="8" ry="11" fill="${filled?'#f3dccf':'none'}" stroke="${stroke}" stroke-width="1.1"/>`;
    g+=`<path d="M${cx-9} 40 Q${cx-12} 22 ${cx} 26 Q${cx+13} 24 ${cx+10} 46 Q${cx+14} 60 ${cx+8} 70" fill="${filled?'#2a1a1c':'none'}" stroke="${stroke}" stroke-width="1"/>`;
    g+='</g>';out.push(g)}
  return `<svg viewBox="0 0 ${W} 400" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%">${filled?'':'<g opacity=".95" style="filter:url(#pencil)">'}${out.join('')}${filled?'':'</g>'}</svg>`;
}

/* ================= PAGES ================= */
function im(k,x,y,w,h,d=0,rot=0,extra=''){return `<i class="im I-${k} rv" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--d:${d};${rot?`transform:rotate(${rot}deg);`:''}${extra}"></i>`}
function rvA(html,st,d=0,cls=''){return `<div class="a rv ${cls}" style="${st};--d:${d}">${html}</div>`}
function page(p,type){
  const g=p.gal, acc=p.acc;
  const t=type;
  if(t==='cover') return `<div class="a rv" style="inset:0;--d:0">${COVER[p.id]()}</div>`;
  if(t==='concept'){
    const bw=p.id==='p1'?['g1_bw_silk','g1_bw_chin','g1_bw_lace','g1_bw_button']:[g[1],g[2],g[4],g[5]];
    return im(bw[0],0,0,52,100,0)+im(bw[1],8,14,26,44,120,-3,'border:6px solid #fbf8f1;border-bottom-width:18px')+`<i class="tp rv" style="left:17%;top:11%;transform:rotate(-8deg);--d:200"></i>`+
     im(bw[2],32,64,18,32,240)+im(bw[3],52,0,48,100,60)+
     `<div class="h rv" style="right:2%;top:5%;font-size:2.1em;color:${acc};--d:300">Concept · Ý tưởng</div>`+
     `<div class="pp rv" style="left:62%;top:20%;width:30%;transform:rotate(2deg);--d:380">${p.desc}<br><br>Chất liệu chính được chọn để giữ lại “dấu vết” của chuyển động và nhiệt độ cơ thể.</div>`+
     `<i class="tp rv" style="left:73%;top:17%;transform:rotate(5deg);--d:420"></i>`;
  }
  if(t==='mind'){
    const nodes=[[6,6],[38,2],[72,6],[4,58],[40,66],[74,60]];
    const words=p.id==='p1'?['nở rộ','da thịt','cánh hoa','đỏ son','vườn','hơi thở']:['giấc ngủ','lụa','bóng tối','trôi','gương','lớp áo'];
    let s=`<svg class="a rv" style="inset:0;--d:100" viewBox="0 0 100 100" preserveAspectRatio="none">`+nodes.map(n=>`<path d="M50 48 Q${(50+n[0]+10)/2} ${(48+n[1]+14)/2+6} ${n[0]+10} ${n[1]+14}" stroke="${acc}" stroke-width=".25" fill="none" stroke-dasharray="1 1"/>`).join('')+`</svg>`;
    s+=nodes.map((n,i)=>im(g[i+1],n[0],n[1],20,28,150+i*80,(i%2?3:-3))+`<div class="lb rv" style="left:${n[0]}%;top:${n[1]+30}%;--d:${300+i*80}">0${i+1} · ${words[i]}</div>`).join('');
    s+=`<div class="a rv" style="left:34%;top:34%;width:32%;height:30%;border-radius:50%;background:#fbf3ee;box-shadow:0 0 0 1px ${acc}55;display:grid;place-items:center;--d:50"><div class="sc" style="position:static;font-size:2.6em;text-align:center;line-height:.9">${p.en}</div></div>`;
    return s+`<div class="h rv" style="right:0;bottom:-2%;font-size:1.05em;color:#6f6862;font-weight:600;--d:600">Inspiration map · Bản đồ cảm hứng</div>`;
  }
  if(t==='mood'){
    let s=im(g[0],0,4,44,62,0,-2)+im(g[2],36,0,30,48,120,3)+im(g[3],62,10,38,56,200,-2)+im(g[4],24,48,28,46,280,2)+im(g[5],54,60,24,38,340,-4);
    s+=`<i class="tp rv" style="left:44%;top:-2%;transform:rotate(4deg);--d:400"></i><i class="tp rv" style="left:78%;top:7%;transform:rotate(-6deg);--d:420"></i>`;
    s+=p.pal.map((c,i)=>`<i class="dot rv" style="left:${80+(i%3)*6.5}%;top:${74+Math.floor(i/3)*11}%;width:5.2%;aspect-ratio:1;background:${c};--d:${450+i*50}"></i>`).join('');
    return s+`<div class="sc rv" style="left:2%;bottom:-3%;font-size:3.2em;--d:500">Mood Board</div>`;
  }
  if(t==='research'){
    let s=`<div class="h rv" style="left:0;top:0;font-size:1.9em;color:${acc}">Research</div><div class="lb rv" style="left:0;top:11%;width:30%;--d:80">Tư liệu về hình khối, chuyển động và chất liệu — ghi chép từ bảo tàng, phim và thiên nhiên.</div>`;
    const ks=[g[1],g[6]||g[2],g[7]||g[3],g[8]||g[4],g[2],g[5]];
    ks.forEach((k,i)=>{const x=34+(i%3)*22.5,y=(i<3?0:50);s+=im(k,x,y,21,37,100+i*70)+`<div class="lb rv" style="left:${x}%;top:${y+39}%;--d:${200+i*70}"><span class="num">R0${i+1}</span> &nbsp;${['Hình khối','Chuyển động','Bề mặt','Ánh sáng','Cấu trúc','Chi tiết'][i]}</div>`});
    return s+im(g[0],0,34,30,62,60,-2);
  }
  if(t==='material'){
    const sw=[['sw_lace','Lace hoa hồng','Pháp · 100% cotton'],['sw_organza','Organza','Lụa tơ tằm 8mm'],['sw_silk','Lụa satin','19mm · hồng phấn'],['sw_tweed','Tweed','Len pha · đỏ rượu']];
    let s=`<div class="h rv" style="left:0;top:0;font-size:1.9em;color:${acc}">Chất liệu &amp; màu sắc</div>`;
    sw.forEach((w,i)=>{s+=im(w[0],i*25,16,22,46,100+i*90,(i%2?2:-2),'box-shadow:0 6px 14px -6px rgba(0,0,0,.35)')+`<div class="lb rv" style="left:${i*25}%;top:66%;--d:${200+i*90}"><b>${w[1]}</b><br>${w[2]}</div>`});
    s+=p.pal.map((c,i)=>`<div class="a rv" style="left:${i*16.6}%;top:82%;width:15%;height:14%;background:${c};--d:${500+i*60}"></div><div class="lb rv" style="left:${i*16.6}%;top:97%;font-family:var(--mono);font-size:.62em;--d:${520+i*60}">${c.toUpperCase()}</div>`).join('');
    return s;
  }
  if(t==='sketch') return `<div class="a rv" style="left:0;top:6%;width:100%;height:90%;--d:100">${croquis(p,false,8)}</div><div class="sc rv" style="left:0;top:-4%;font-size:2.6em;--d:0">Fashion Illustration</div><div class="lb rv" style="right:0;top:2%;--d:200">Phác thảo dáng · 8 looks</div>`;
  if(t==='color') return `<div class="a rv" style="left:0;top:6%;width:100%;height:90%;--d:100">${croquis(p,true,8)}</div><div class="h rv" style="left:0;top:-2%;font-size:1.7em;color:${acc};--d:0">Lineup màu</div>`+p.pal.map((c,i)=>`<i class="dot rv" style="right:${i*4.2}%;top:0;width:3.4%;aspect-ratio:1;background:${c};--d:${200+i*40}"></i>`).join('');
  if(t==='process'){
    const st=['Dựng rập','Cắt vải','May & ráp','Hoàn thiện'];
    let s=`<div class="h rv" style="left:0;top:0;font-size:1.9em;color:${acc}">Quy trình sản xuất</div><svg class="a rv" style="left:0;top:20%;width:100%;height:4%;--d:80" viewBox="0 0 100 4" preserveAspectRatio="none"><path d="M2 2 H98" stroke="${acc}" stroke-width=".3" stroke-dasharray="1 1"/></svg>`;
    [g[4],g[5],g[2],g[1]].forEach((k,i)=>{s+=`<div class="a rv" style="left:${i*25+1}%;top:18%;--d:${120+i*90}"><span style="display:inline-grid;place-items:center;width:2.2em;height:2.2em;border-radius:50%;background:${acc};color:#fff;font-size:.8em;font-weight:700">0${i+1}</span></div>`+im(k,i*25,30,23,52,160+i*90)+`<div class="lb rv" style="left:${i*25}%;width:23%;top:85%;--d:${220+i*90}"><b>${st[i]}</b><br>${['Rập giấy 1:1, dựng form trên ma-nơ-canh','Cắt theo canh xéo để vải rủ mềm','Ráp lớp lót, lộn viền, đính kết','Là hơi, thử đồ, chỉnh độ dài'][i]}</div>`});
    return s;
  }
  if(t==='fitting') return im(g[1],0,0,36,92,0,-1)+im(g[2],38,8,28,56,120,2)+im(g[3],68,0,32,70,200,-2)+
    `<div class="sc rv" style="left:40%;top:70%;font-size:2.4em;--d:300">fitting notes</div><div class="pp rv" style="left:68%;top:74%;width:30%;transform:rotate(-2deg);--d:380">Nâng eo 1.5cm · cắt bớt tầng bèo thứ 3 · thêm dây chun ở cổ tay.</div>`+
    `<svg class="a rv" style="left:30%;top:20%;width:14%;height:20%;--d:420" viewBox="0 0 40 40"><path d="M2 30 Q18 2 38 8" stroke="${acc}" stroke-width="1" fill="none"/><path d="M33 4 L38 8 L32 11" stroke="${acc}" stroke-width="1" fill="none"/></svg>`;
  if(t==='final1') return im(g[0],0,0,52,100,0)+im(g[1],54,0,46,100,140);
  if(t==='final2') return im(g[6],0,0,30,100,0)+im(g[2],32,0,36,49,120)+im(g[3],32,51,36,49,200)+im(g[9]||g[4],70,0,30,100,260);
  if(t==='theme') return im('d_arch',0,0,50,100,0)+`<div class="a rv" style="left:50%;top:0;width:50%;height:100%;background:linear-gradient(160deg,#ffe3f0,#f3e8ff);--d:60"></div>`+
     `<div class="a rv" style="left:56%;top:6%;font-family:'Unbounded',var(--disp);font-weight:300;font-size:2.4em;letter-spacing:.14em;color:#3a2230;--d:120">Tongue.</div>`+im('d_eyes',80,4,18,22,200,8,'border-radius:50%')+
     `<div class="lb rv" style="left:56%;top:30%;width:40%;font-size:.8em;line-height:1.85;--d:260"><b style="color:${acc}">Trình bày chủ đề · Theme presentation</b><br>Mộng Ngữ bắt đầu từ những âm tiết vô nghĩa ta nói trong mơ. Mỗi nhân vật là một “từ”: một màu kẹo, một chất liệu bóng, một dáng hình hơi méo mó.<br><br>Bộ sưu tập được dựng hoàn toàn trên CLO3D, render trong Blender, kết hợp ảnh chụp thật để giữ độ “người”.</div>`;
  if(t==='scene') return `<div class="sc rv" style="left:0;top:-4%;font-size:2.6em;--d:0">Scene Inspiration</div>`+im('d_arch',0,12,40,52,80)+im('d_chair',41,12,20,52,140,2)+im('d_wide',62,8,38,40,200,-2)+im('d_double',0,66,48,32,260)+im('d_ear',50,52,22,44,320,3)+im('d_lace',74,50,26,46,380,-3);
  if(t==='scene2') return `<div class="a rv" style="inset:0;background:linear-gradient(135deg,#bff2df,#ffd1e6);--d:0"></div>`+`<div class="h rv" style="left:3%;top:4%;font-size:1.5em;color:#7a0a3c;--d:80">Scene Display · Dựng cảnh</div>`+im('d_wide',3,16,56,50,140)+im('d_double',62,10,35,40,200,3)+im('d_face',62,54,17,42,260,-2)+im('d_eyes',80,56,17,26,300,4)+im('d_lineup',3,70,56,26,360);
  if(t==='grid'){let s='';const ks=['d_lineup','d_face','d_double','d_arch','d_eyes','d_wide','d_lace','d_chin','d_collar'];ks.forEach((k,i)=>{s+=im(k,(i%3)*33.6,Math.floor(i/3)*33.6,32.8,32.8,i*60)});return s}
  return '';
}
function noteHTML(p,i){
  return `<div class="note" style="background:${p.note};--nt:${p.nt};--nk:${p.nk}"><i class="clip"></i>
   <div class="k">${p.kick}</div><div class="st">${p.en}</div><div class="vn">${p.vi}</div><div class="ds">${p.desc}</div>
   <a class="go" data-act="gal">Xem thành phẩm${p.video?' &nbsp;·&nbsp; <span data-act="vid">Xem phim dự án</span>':''}</a>
   <div class="pl">— ${NOTEPL[p.pages[i]]}</div>
   <div class="ft"><a data-act="home">Về trang chủ</a><span>${String(i+1).padStart(2,'0')} / ${String(p.pages.length).padStart(2,'0')} ●</span></div></div>`;
}
function rightHTML(p,i){
  return `<div class="rc">${page(p,p.pages[i])}</div><div class="rf"><span>${LABEL[p.pages[i]]}</span><span class="pdf">PDF ${String(i+2).padStart(2,'0')}</span></div>`;
}



/* ===== Project sections ===== */
const PAGES={p1:['cover','concept','mood','color','process','final2'],p2:['cover','concept','mood','sketch','color','final1'],p3:['cover','concept','mind','sketch','fitting','final1'],p4:['cover','theme','mood','scene','color','scene2','grid']};
const TAGS={p1:['Đồ án tốt nghiệp','Lace & Organza','Womenswear','12 looks'],p2:['SS 2026','Xếp ly','Cắt laser','Chuyển động'],p3:['Fashion film','Lụa ngủ','Ánh sáng đêm','Layering'],p4:['CLO3D','Blender','Digital character','Pop color']};
const GLOW={p1:'#ff5a5a',p2:'#ff4a2a',p3:'#4fb3c4',p4:'#ff5fd0'};
const TINT={p1:[.95,.25,.22],p2:[1,.25,.08],p3:[.18,.6,.7],p4:[1,.35,.85]};
function buildProjects(){
  const host=$('#projects');
  P.forEach((p,k)=>{
    const pages=PAGES[p.id];
    const s=document.createElement('section');s.className='sec proj';s.id='proj'+(k+1);s.dataset.name=p.en;s.dataset.pi=k;
    s.style.setProperty('--acc',p.acc);s.style.setProperty('--glow',GLOW[p.id]);
    s.innerHTML=`<div class="pin"><div class="pl"><div class="no">0${k+1}</div><div class="en">${p.en}</div><div class="vi">${p.vi}</div><div class="ds">${p.desc}</div>
      <div class="tags">${TAGS[p.id].map(t=>`<span>${t}</span>`).join('')}</div>
      <div class="now mono"><span class="ct">01 / 0${pages.length}</span><div class="bar"><i></i></div><b class="lb2">${LABEL[pages[0]]}</b></div></div>
      <div class="pr"><div class="ring"></div><div class="ring r2"></div><div class="cyl">${pages.map((t,i)=>`<div class="panel" data-i="${i}"><div class="rc noanim">${page(Object.assign({},p,{pages}),t)}</div><span class="lbl">${LABEL[t]}</span><span class="pg">PDF ${String(i+1).padStart(2,'0')}</span><i class="shade"></i></div>`).join('')}</div></div></div>`;
    host.appendChild(s);
  });
}

/* ===== Warp title ===== */
const WL=[{t:'THU HÀ',chip:['g1_motion','d_lineup','e_half','n_land']},{t:'NGUYỄN',chip:['d_face','g1_face','e_wide','n_wide'],pre:1},{t:'PORTFOLIO',it:1,chip:['p1_paint','d_arch','g1_collar','e_full']},{t:'2026',chip:null}];
function buildWarp(){
  $('#wt').innerHTML=WL.map((l,i)=>`<div class="wl" data-i="${i}">${l.pre&&l.chip?`<span class="chip I-${l.chip[0]}"></span>`:''}<span class="${l.it?'it':''}">${[...l.t].map(c=>c===' '?'&nbsp;':`<span class="gl" data-c="${c}">${c}</span>`).join('')}</span>${!l.pre&&l.chip?`<span class="chip I-${l.chip[0]}"></span>`:''}</div>`).join('');
}
let scrT=0;
function scramble(){const G=$$('#wt .gl'),pool='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦ÀĐƠƯ';for(let k=0;k<2;k++){const g=G[Math.random()*G.length|0];if(g._t)continue;g.textContent=pool[Math.random()*pool.length|0];g._t=setTimeout(()=>{g.textContent=g.dataset.c;g._t=0},70+Math.random()*130)}
  $$('#wt .chip').forEach((c,i)=>{if(Math.random()<.12){const L=WL[+c.parentElement.dataset.i].chip;c._k=((c._k||0)+1)%L.length;c.className='chip I-'+L[c._k]}})}

/* ===== Galaxy ===== */
const GX=[];
function buildGalaxy(){
  const d=$('#disk');let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  P.forEach((p,k)=>{const ks=p.gal.slice(0,10);
    ks.forEach((key,j)=>{const t=(j+.5)/ks.length;const el=document.createElement('div');el.className='gc';el.innerHTML=`<i class="ph I-${key}"></i>`;d.appendChild(el);
      const [w,h]=DIM[key];GX.push({el,ar:w/h,a:k*Math.PI/2+t*2.6+(r()-.5)*.25,rad:.12+t*.88+(r()-.5)*.05,z:(r()-.5)*60,s:.7+r()*.6,k})});
    const lab=document.createElement('div');lab.className='arm';lab.innerHTML=`0${k+1} · ${p.vi}<small>${p.en}</small>`;d.appendChild(lab);GX.push({el:lab,lab:1,a:k*Math.PI/2+2.85,rad:1.06,z:0,k});
  });
}

/* ===== About orbits ===== */
function buildOrbits(){$$('.orbit').forEach(o=>{const sk=o.dataset.sk.split(',');o.innerHTML=sk.map((t,i)=>`<span class="pl2" data-i="${i}">${t}</span>`).join('')})}

/* ===== Sections / rail ===== */
let SECS=[];
function measure(){SECS=$$('.sec').map(s=>({el:s,top:s.offsetTop,h:s.offsetHeight,id:s.id,name:s.dataset.name}))}
function buildRail(){$('#rail').innerHTML=$$('.sec').map(s=>`<a data-to="${s.id}"><span>${s.dataset.name}</span><i></i></a>`).join('')}
function goTo(id){const s=document.getElementById(id);const extra=(id==='galaxy'||id.startsWith('proj'))?innerHeight*.35:id==='about'?innerHeight*.8:id==='contact'?innerHeight*.5:0;scrollTo({top:s.offsetTop+extra,behavior:'smooth'})}
document.addEventListener('click',e=>{const a=e.target.closest('[data-to]');if(a){e.preventDefault();goTo(a.dataset.to)}});
$('#toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
const prog=id=>{const s=SECS.find(x=>x.id===id);if(!s)return 0;return cl((scrollY-s.top)/(s.h-innerHeight))};

/* ===== WebGL cosmos ===== */
const GLS={ok:false,warp:0,warpT:0,tint:[.85,.3,.75],tintT:[.85,.3,.75],col:0,colT:0,mx:0,my:0};
function initGL(){
  const c=$('#gl');const gl=c.getContext('webgl',{antialias:true,alpha:false,premultipliedAlpha:false});if(!gl)return;
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(s));return s};
  const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
  const neb=prog(`attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}`,`precision highp float;uniform vec2 R;uniform float T,W,C;uniform vec3 tint;uniform vec2 M;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
   void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;uv+=M*.03;float r=length(uv);
     vec2 q=uv*(1.+C*1.5);q*=1.+W*.25*r;float a=atan(q.y,q.x);q+=vec2(cos(a),sin(a))*C*.25*(1.-r);
     float t=T*.02;float f1=fbm(q*1.6+vec2(t,-t*.6)+fbm(q*2.2-t)*1.2);float f2=fbm(q*3.1-vec2(t*1.3,t)+3.7);
     vec3 col=vec3(.012,.008,.03);
     vec3 c1=mix(vec3(.45,.12,.55),tint,.55),c2=mix(vec3(.12,.18,.55),tint*vec3(.6,.7,1.),.35),c3=vec3(1.,.55,.75);
     float m1=smoothstep(.35,.95,f1),m2=smoothstep(.45,1.,f2);
     col+=c1*m1*.85+c2*m2*.6+c3*pow(m1*m2,2.)*.9;
     col*=1.-smoothstep(.35,1.25,r)*.75;
     col+=vec3(1.,.6,.85)*exp(-r*r*18.)*C*.55;
     col+=(h(gl_FragCoord.xy+T)-.5)*.025;
     gl_FragColor=vec4(col,1.);}`);
  const st=prog(`attribute vec3 a;uniform float S;varying float v;void main(){gl_Position=vec4(a.xy,0,1);gl_PointSize=S*a.z;v=a.z;}`,
   `precision mediump float;varying float v;uniform vec3 tint;uniform float L;void main(){vec2 d=gl_PointCoord-.5;float k=L>.5?1.:smoothstep(.5,0.,length(d));gl_FragColor=vec4(mix(vec3(1.),tint+.4,.25)*k*v,k*v);}`);
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const N=MOB()?900:1800,S=new Float32Array(N*3);for(let i=0;i<N;i++){S[i*3]=(Math.random()-.5)*2;S[i*3+1]=(Math.random()-.5)*2;S[i*3+2]=Math.random()}
  const pts=new Float32Array(N*3),lines=new Float32Array(N*6),sb=gl.createBuffer();
  let dpr=Math.min(devicePixelRatio,1.6);
  function rs(){dpr=Math.min(devicePixelRatio,MOB()?1.25:1.6);c.width=innerWidth*dpr;c.height=innerHeight*dpr;gl.viewport(0,0,c.width,c.height)}rs();addEventListener('resize',rs);
  const U=(p,n)=>gl.getUniformLocation(p,n);
  let last=performance.now(),T=0;
  GLS.ok=true;document.querySelector('.fallbg').style.display='none';
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
    GLS.warp=lerp(GLS.warp,GLS.warpT,.06);GLS.col=lerp(GLS.col,GLS.colT,.06);for(let i=0;i<3;i++)GLS.tint[i]=lerp(GLS.tint[i],GLS.tintT[i],.03);
    const W=GLS.warp,C=GLS.col,asp=c.width/c.height;
    gl.disable(gl.BLEND);gl.useProgram(neb);gl.bindBuffer(gl.ARRAY_BUFFER,quad);let l=gl.getAttribLocation(neb,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    gl.uniform2f(U(neb,'R'),c.width,c.height);gl.uniform1f(U(neb,'T'),T);gl.uniform1f(U(neb,'W'),W);gl.uniform1f(U(neb,'C'),C);gl.uniform3fv(U(neb,'tint'),GLS.tint);gl.uniform2f(U(neb,'M'),GLS.mx,GLS.my);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    const sp=.04+W*1.6,f=.55;
    for(let i=0;i<N;i++){let x=S[i*3],y=S[i*3+1],z=S[i*3+2];z-=sp*dt*.5;if(z<.02){z=1;x=(Math.random()-.5)*2;y=(Math.random()-.5)*2}S[i*3+2]=z;
      const k=1-C*.85;const px=x*f/z*k/asp-GLS.mx*.02*(1-z),py=y*f/z*k-GLS.my*.02*(1-z);const z2=Math.min(1,z+.02+W*.25),qx=x*f/z2*k/asp,qy=y*f/z2*k;
      const b=Math.min(1,(1-z)*1.3)*(.55+.45*Math.sin(T*2+i));
      pts[i*3]=px;pts[i*3+1]=py;pts[i*3+2]=b;lines.set([qx,qy,0,px,py,b*Math.min(1,W*1.8)],i*6)}
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.useProgram(st);gl.bindBuffer(gl.ARRAY_BUFFER,sb);l=gl.getAttribLocation(st,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,0,0);gl.uniform3fv(U(st,'tint'),GLS.tint);
    gl.bufferData(gl.ARRAY_BUFFER,pts,gl.DYNAMIC_DRAW);gl.uniform1f(U(st,'S'),4.2*dpr);gl.uniform1f(U(st,'L'),0);gl.drawArrays(gl.POINTS,0,N);
    if(W>.03){gl.bufferData(gl.ARRAY_BUFFER,lines,gl.DYNAMIC_DRAW);gl.uniform1f(U(st,'L'),1);gl.drawArrays(gl.LINES,0,N*2)}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
}

/* ===== Comet cursor ===== */
const FX={p:[],mx:-99,my:-99};
function initFX(){const c=$('#fx'),x=c.getContext('2d');const rs=()=>{c.width=innerWidth;c.height=innerHeight};rs();addEventListener('resize',rs);
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const dx=e.clientX-FX.mx,dy=e.clientY-FX.my;FX.mx=e.clientX;FX.my=e.clientY;GLS.mx=e.clientX/innerWidth-.5;GLS.my=.5-e.clientY/innerHeight;
    const n=Math.min(4,1+Math.hypot(dx,dy)/12|0);for(let i=0;i<n;i++)FX.p.push({x:e.clientX-dx*i/n,y:e.clientY-dy*i/n,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,l:1,s:1+Math.random()*2.2,h:Math.random()<.5?330:280})});
  addEventListener('pointerdown',e=>{for(let i=0;i<26;i++){const a=Math.random()*6.28,v=1+Math.random()*3.5;FX.p.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,s:1+Math.random()*2.5,h:300+Math.random()*60})}});
  (function f(){x.clearRect(0,0,c.width,c.height);x.globalCompositeOperation='lighter';
    for(let i=FX.p.length-1;i>=0;i--){const p=FX.p[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.96;p.vy*=.96;p.l-=.022;if(p.l<=0){FX.p.splice(i,1);continue}
      x.fillStyle=`hsla(${p.h},100%,${70+p.l*20}%,${p.l*.9})`;x.beginPath();x.arc(p.x,p.y,p.s*p.l,0,6.28);x.fill()}
    if(FX.mx>0){const g=x.createRadialGradient(FX.mx,FX.my,0,FX.mx,FX.my,16);g.addColorStop(0,'rgba(255,230,245,.95)');g.addColorStop(.3,'rgba(255,95,168,.5)');g.addColorStop(1,'rgba(255,95,168,0)');x.fillStyle=g;x.beginPath();x.arc(FX.mx,FX.my,16,0,6.28);x.fill()}
    requestAnimationFrame(f)})();
  // magnetic
  const m=$('#mail');m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${cl((e.clientX-r.left-r.width/2)*.3,-24,24)}px,${cl((e.clientY-r.top-r.height/2)*.4,-16,16)}px)`});m.addEventListener('pointerleave',()=>{m.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';m.style.transform='';setTimeout(()=>m.style.transition='',600)});
}

/* ===== Main scroll loop ===== */
let SM={};const smooth=(k,v,a=.12)=>(SM[k]=SM[k]===undefined?v:lerp(SM[k],v,a));
function loop(t){
  const vh=innerHeight,vw=innerWidth,mob=MOB(),T=t/1000;
  const total=document.documentElement.scrollHeight-vh;$('#prog').style.width=(scrollY/total*100)+'%';
  // active rail
  let act=SECS[0];SECS.forEach(s=>{if(scrollY>=s.top-vh*.4)act=s});$$('#rail a').forEach(a=>a.classList.toggle('on',a.dataset.to===act.id));
  // hero
  const ph=smooth('h',prog('hero'));
  $('#sig').style.transform=`translate3d(0,${-ph*8}vh,0) scale(${1+ph*1.6})`;$('#sig').style.opacity=1-sm(.25,.85,ph);
  $('#hero .sub').style.opacity=1-sm(0,.4,ph);$('#hero .scroll').style.opacity=1-sm(0,.2,ph);
  // warp
  const pw=smooth('w',prog('warp'),.1);
  const W=document.getElementById('warp'),wvis=scrollY>W.offsetTop-vh&&scrollY<W.offsetTop+W.offsetHeight;
  if(wvis){const fs=mob?vw*.15:Math.min(vw*.1,vh*.17);
    $$('#wt .wl').forEach((el,i)=>{const s0=.04+i*.13,local=cl((pw-s0)/.42);const z=lerp(-3200,0,ease(cl(local*1.6)))+sm(.62,1,pw)*1400;
      const y=(i-1.5)*fs*1.06,x=(i%2?.06:-.06)*vw*(mob?.2:1);const w=el.offsetWidth;
      el.style.fontSize=fs+'px';el.style.transform=`translate3d(${x-w/2}px,${y-fs/2}px,${z}px)`;el.style.opacity=cl(local*3)*(1-sm(.78,.95,pw))});
    $('#wcap').style.opacity=sm(.5,.62,pw)*(1-sm(.82,.95,pw));if(Math.random()<.35)scramble()}
  // galaxy
  const pg=smooth('g',prog('galaxy'),.1),G=document.getElementById('galaxy');
  if(scrollY>G.offsetTop-vh&&scrollY<G.offsetTop+G.offsetHeight){
    const R=Math.min(vw*(mob?.9:.62),vh*1.05),tilt=lerp(72,18,ease(cl(pg*1.25))),rot=pg*150+T*3,zoom=lerp(-500,260,ease(pg));
    $('#disk').style.transform=`translateZ(${zoom}px) rotateX(${tilt}deg) rotateZ(${rot}deg)`;
    GX.forEach((g,i)=>{const a=g.a,r=g.rad*R,x=Math.cos(a)*r,y=Math.sin(a)*r,bob=Math.sin(T*.8+i)*6;
      if(g.lab){g.el.style.transform=`translate3d(${x}px,${y}px,40px) rotateZ(${-rot}deg) rotateX(${-tilt}deg) translate(-50%,-50%)`;g.el.style.opacity=sm(.15,.35,pg);return}
      const h=(mob?52:Math.min(110,vh*.13))*g.s,w=h*g.ar;const lift=sm(.55+g.k*.06,.95,pg)*180*(1-g.rad*.5);
      g.el.style.width=w+'px';g.el.style.height=h+'px';
      g.el.style.transform=`translate3d(${x-w/2}px,${y-h/2}px,${g.z+bob+lift}px) rotateZ(${-rot}deg) rotateX(${-tilt}deg)`;g.el.style.opacity=cl(pg*5-g.rad*1.5+.6)});
    $('#galaxy .head').style.opacity=sm(0,.12,pg)*(1-sm(.6,.8,pg));$('#galaxy .head').style.transform=`translateY(${(1-sm(0,.15,pg))*30}px)`;
    $('#galaxy .stats').style.opacity=sm(.1,.25,pg)*(1-sm(.75,.9,pg));
    if(pg>.12&&!G._cnt){G._cnt=1;$$('.cnt').forEach(c=>{const n=+c.dataset.n;let k=0;const iv=setInterval(()=>{k++;c.textContent=Math.round(n*k/30);if(k>=30)clearInterval(iv)},33)})}
  }
  // projects
  let warpT=sm(.02,.3,pw)*(1-sm(.62,.9,pw))*1.0, tintT=[.85,.3,.75],colT=0;
  $$('.proj').forEach(s=>{const k=+s.dataset.pi,p=P[k],top=s.offsetTop,h=s.offsetHeight;if(scrollY<top-vh||scrollY>top+h)return;
    const pp=smooth('p'+k,cl((scrollY-top)/(h-vh)),.12);const panels=[...s.querySelectorAll('.panel')],n=panels.length;
    const enter=cl((scrollY-(top-vh))/vh);warpT+=(1-sm(0,.12,pp))*sm(.2,.9,enter)*.7+sm(.9,1,pp)*.5;
    if(scrollY>top-vh*.5&&scrollY<top+h-vh*.5)tintT=TINT[p.id];
    const pw2=mob?Math.min(vw*.72,vh*.34*1.25):Math.min(vw*.36,vh*.54*1.25),ph2=pw2/1.25,step=mob?55:50,Rc=pw2*(mob?.78:.9);
    const raw=pp*(n-1),fi=Math.floor(raw),cur=Math.min(n-1,fi+sm(.25,.75,raw-fi));const cyl=s.querySelector('.cyl');cyl.style.transform=`translate3d(${-pw2/2}px,${-ph2/2}px,${-Rc}px) rotateY(${-cur*step}deg) rotateX(${Math.sin(T*.5)*2}deg)`;
    panels.forEach((el,i)=>{el.style.width=pw2+'px';el.style.height=ph2+'px';el.style.fontSize=(pw2*.0205)+'px';
      el.style.transform=`rotateY(${i*step}deg) translateZ(${Rc}px)`;const d=Math.abs(i-cur);el.querySelector('.shade').style.opacity=cl(d*.55,0,.9).toFixed(3);el.style.opacity=cl(2.3-d).toFixed(3)});
    const ci=Math.round(cur);s.querySelector('.ct').textContent=`0${ci+1} / 0${n}`;s.querySelector('.lb2').textContent=LABEL[PAGES[p.id][ci]];s.querySelector('.now .bar i').style.width=(pp*100)+'%';
    const pl=s.querySelector('.pl');const io=sm(0,.12,pp)*(1-sm(.9,1,pp));pl.style.opacity=.15+.85*io;pl.style.transform=`translateX(${(1-io)*-30}px)`;
  });
  // about
  const pa=smooth('a',prog('about'),.1),A=document.getElementById('about');
  if(scrollY>A.offsetTop-vh&&scrollY<A.offsetTop+A.offsetHeight){
    const ent=cl((scrollY-(A.offsetTop-vh))/vh);const sc=lerp(.35,1,ease(ent));
    $('#portal').style.transform=`scale(${sc}) rotate(${(1-ent)*-40}deg)`;$('#portal').style.opacity=sm(.1,.6,ent);
    const P0=$('#portal').offsetWidth;
    $$('.orbit').forEach((o,j)=>{const r=+o.dataset.r,sz=P0*r*.72*lerp(.6,1,ent);o.style.width=o.style.height=sz+'px';o.style.margin=`${-sz/2}px 0 0 ${-sz/2}px`;o.style.transform=`rotateX(${66-j*6}deg) rotateZ(${T*(360/+o.dataset.t)*(j%2?-1:1)}deg)`;
      [...o.children].forEach((c,i)=>{const a=i/o.children.length*360;c.style.transform=`rotateZ(${a}deg) translateY(${-sz/2}px) rotateZ(${-a-T*(360/+o.dataset.t)*(j%2?-1:1)}deg) rotateX(${-(66-j*6)}deg) translate(-50%,-50%)`;c.style.left='50%';c.style.top='50%'});o.style.opacity=sm(.25+j*.1,.7+j*.1,ent)});
    $$('#about .rw').forEach((r,i)=>r.classList.toggle('in',ent>.45+i*.025||pa>.02));
    colT=0;
  }
  // contact
  const pc=smooth('c',prog('contact'),.1),Cs=document.getElementById('contact');
  if(scrollY>Cs.offsetTop-vh){const ent=cl((scrollY-(Cs.offsetTop-vh))/vh);colT=sm(.3,1,ent)*.9;$('#contact .pin').style.opacity=sm(.35,.9,ent);tintT=[1,.4,.8]}
  $('#coord').style.opacity=scrollY>Cs.offsetTop-vh*.5?0:.75;
  GLS.warpT=warpT;GLS.tintT=tintT;GLS.colT=colT;
  const cy=document.getElementById('coord');if(cy)cy.textContent=`RA 14h 07m · DEC +20° 04′ · ${String(Math.round(scrollY/total*100)).padStart(3,'0')}%`;
  requestAnimationFrame(loop);
}

/* ===== Boot ===== */
async function boot(){
  buildProjects();buildWarp();buildGalaxy();buildOrbits();buildRail();measure();
  addEventListener('resize',measure);
  initGL();initFX();
  const t0=performance.now();
  await new Promise(r=>{(function f(){const k=cl((performance.now()-t0)/1500);$('#ldN').textContent=String(Math.round(ease(k)*100)).padStart(3,'0');$('#ldB').style.transform=`scaleX(${ease(k)})`;k<1?requestAnimationFrame(f):r()})()});
  $('#loader').classList.add('done');document.body.classList.remove('lock');scrollTo(0,0);
  await sleep(350);
  const R=$('#wipeR'),t1=performance.now();
  (function f(){const k=cl((performance.now()-t1)/2600);R.setAttribute('width',(1-Math.pow(1-k,1.7))*1300);if(k<1)requestAnimationFrame(f)})();
  setTimeout(()=>document.body.classList.add('ready'),1500);
  requestAnimationFrame(loop);
}
boot();
window.__T={GLS,measure,get secs(){return SECS}};
