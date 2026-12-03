const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const text=(x,y,s,size=20,color='#c3e2ef',bold=500,spacing=1,family='Consolas, monospace')=>`<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${bold}" letter-spacing="${spacing}">${esc(s)}</text>`;
const path=(d,fill='none',stroke='none',sw=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line=(x,y,a,b,c,sw=1)=>path(`M${x} ${y}L${a} ${b}`,'none',c,sw);
function art(i){
 const h=[1080,1350,1920][i],accent=['#64ffdf','#bb9dff','#65ffcf'][i],cy=[393,842,720][i];
 const defs=`<defs><radialGradient id="sky" cx="58%" cy="${cy/h*100}%" r="72%"><stop stop-color="${['#164561','#312e65','#10535b'][i]}"/><stop offset=".66" stop-color="#0a182d"/><stop offset="1" stop-color="#070e1d"/></radialGradient><linearGradient id="face" x2=".85" y2="1"><stop stop-color="${accent}"/><stop offset=".4" stop-color="${['#38aede','#9c88ff','#33cbc1'][i]}"/><stop offset="1" stop-color="#2052ac"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#4d94da"/><stop offset=".42" stop-color="#1d426a"/><stop offset="1" stop-color="#111d41"/></linearGradient><pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#a3e9ff" stroke-opacity=".072"/></pattern><linearGradient id="fade" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".2" stop-color="white"/><stop offset=".8" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><mask id="gridmask"><rect x="0" y="${cy-310}" width="1080" height="620" fill="url(#fade)"/></mask></defs>`;
 let out=rect(0,0,1080,h,'url(#sky)')+`<g mask="url(#gridmask)">${rect(0,cy-310,1080,620,'url(#grid)')}</g>`;
 // Recurring masthead, registration marks, and footer.
 out+=path('M64 69l15-26h10L74 69zm19 0 15-26h10L93 69z',accent)+text(123,64,'MIXLAB',30,'#f3f8ff',800,0,'Arial')+text(721,62,'AI × CYBERSECURITY',23,'#d3deeb',600,1)+line(64,93,1016,93,'#4a5c72');
 const titles=['THINK BEFORE YOU CLICK','LOCK YOUR DIGITAL LIFE','TRUST LESS. VERIFY MORE.'];
 const codes=['PHISHING PREVENTION','PASSWORD SECURITY','AI VERIFICATION'];
 out+=line(64,h-87,1016,h-87,'#516176')+text(64,h-42,codes[i],20,'#a9c4d7',500,2)+text(857,h-42,'0'+(i+1)+' / 03',21,accent);
 const labelY=[709,171,1365][i];out+=rect(64,labelY-17,24,4,accent)+text(105,labelY,titles[i],23,accent,600,2);
 // Measure marks surrounding the illustration.
 for(const x of [65,1015])for(let k=-3;k<=3;k++)out+=line(x,cy+k*39,x+(x<100?1:-1)*(k===0?19:7),cy+k*39,'#64849a');
 if(i===0){
 let g='';for(let n=3;n>=0;n--){const dx=n*13,dy=-n*16;g+=`<g transform="translate(${dx},${dy})">${path('M-224 -108 L194 -108 Q213 -108 213 -89 V119 Q213 138 194 138 H-225 Q-244 138 -244 119 V-89 Q-244 -108 -224 -108Z',n?'#122e50':'url(#glass)',n?'#3f80a6':'#8ce9f6',n?2:4)}${n?'':path('M-236 -95L-42 38Q-21 51 -2 38L204 -95','none','#8df5ee',7)+path('M-235 123l137-113 M203 124L66 12','none','#559cc4',3)}</g>`}
 out+=`<g transform="translate(499,385) rotate(-12) skewX(-4)">${g}</g>`;
 const shield='M0 -83Q39 -56 74 -52L68 14Q61 60 0 91Q-61 60 -68 14L-74 -52Q-34 -58 0 -83Z';
 out+=`<g transform="translate(687,461) rotate(7)">${path(shield,'#246ab2','#90fff1',4)}${path('M0 -64Q31 -44 55 -41L50 11Q45 43 0 68Q-45 43 -50 11L-55 -41Q-29 -47 0 -64Z','url(#face)')}${path('M-24 2l17 17 34-43','none','#092940',12)}</g>`;
 out+=path('M237 460H174v72h-49 M754 273h104l35-35h57','none','#579baf',2)+circle(125,532,5,accent)+text(121,574,'LINK INSPECTION',18,'#88b4c7')+text(810,213,'MAIL / 01',18,'#88b4c7');
 }else if(i===1){
 // Offset arcs build a polished shackle and a faceted solid body.
 for(let n=0;n<3;n++)out+=`<ellipse cx="540" cy="1095" rx="${187+n*78}" ry="${30+n*14}" fill="none" stroke="#806cb7" opacity="${.8-n*.18}"/>`;
 out+=path('M213 937h93l67-67M740 862h100l70-70h60','none','#917fb7',2)+circle(213,937,5,accent)+circle(970,792,5,accent);
 out+=`<g transform="translate(548,839) rotate(-8) skewX(-6)">`;
 const sh='M-86 -21v-116a90 90 0 01180 0v116';
 out+=path(sh,'none','#413d80',47)+path(sh,'none','#b5a6fb',34)+path(sh,'none','#ded9ff',8);
 out+=path('M-161 -53L-117 -83H161L193 -58V113L156 153H-135L-161 125Z','#382a75','#9684e4',3)+path('M-161 -53H156V153H-135L-161 125Z','url(#face)','#d0c1ff',3)+path('M156 -53L193 -58V113L156 153Z','#5143a4')+path('M-161 -53l44-30h278l32 25-37 5Z','#ccb9ff');
 out+=circle(0,28,26,'#172344')+path('M-8 39l-10 41h36L8 39Z','#172344')+'</g>';
 out+=text(120,1070,'KEY / 02',18,'#ad9ed0')+text(784,719,'ENCRYPTED',18,'#ad9ed0');
 }else{
 // Procedural two-hemisphere neural surface. Depth-sorted projected latitude curves.
 const segs=[];for(const side of [-1,1])for(let j=0;j<53;j++){
 let prior;for(let k=0;k<=84;k++){const u=(j+.45)/53*Math.PI,v=k/84*Math.PI*2;
 const a=Math.sin(u)*Math.cos(v),b=Math.cos(u),z=Math.sin(u)*Math.sin(v);
 const ridge=1+.058*Math.sin(12*u+2.7*Math.sin(3*v))+.045*Math.cos(9*v+4*u);
 const X=side*(146+128*a*ridge+15*Math.sin(3*u)*z),Y=224*b*ridge+12*Math.sin(4*v)*a,Z=156*z*ridge;
 const xx=.95*X+.31*Z,zz=Z*.95-X*.31,yy=Y*.90+zz*.34;
 const pt=[540+xx*1.2,cy+yy*1.35];if(prior){const intensity=(zz+245)/490;
 segs.push([zz,line(...prior,...pt,`rgb(${Math.round(25+110*intensity)},${Math.round(84+166*intensity)},${Math.round(105+143*intensity)})`,1.2+1.7*intensity)])}prior=pt;
 if(k%14===0&&j%6===0&&zz>20)segs.push([zz+2,circle(...pt,3.5,'#a0ffed')]);
 }}
 out+=segs.sort((a,b)=>a[0]-b[0]).map(s=>s[1]).join('');
 out+=path('M230 640H162l-44-44H90M804 790h88l50 50h49M460 991v74l-43 43v32M540 1006v129M609 980v67l46 46v50','none','#5eb8b2',3);
 for(const x of [417,540,655])out+=circle(x,1142,6,accent);
 out+=text(99,560,'INPUT',18,'#89c2be')+text(861,883,'VERIFY',18,'#89c2be')+text(420,1203,'INFERENCE / 03',22,'#9ce2dc');
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${h}" viewBox="0 0 1080 ${h}">${defs}${out}</svg>`;
}
module.exports=art;
