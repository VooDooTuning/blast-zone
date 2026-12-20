/* Blast Zone v3 - Procedural Canvas PBR Textures (BZ.Textures) */
(function(){
  'use strict';
  const BZ=(window.BZ=window.BZ||{});
  const THREE=window.__BZ_THREE__;
  let cachedTextures=null,cachedMaterials={},ownedMaterials=[],ownedTextures=[];
  const TAU=6.283185;
  const rngOf=(seed)=>{let a=seed>>>0;return()=>{a|=0;a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
  const rgb=(r,g,b)=>'rgb('+r+','+g+','+b+')';
  const rgba=(c,a)=>'rgba('+c+','+a+')';
  const mkt=(size,draw,isLin)=>{
    const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;
    if(!isLin&&THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;
    t.needsUpdate=true;return t;
  };
  const speck=(ctx,r,s,n,cl,cd,aM,szM)=>{for(let i=0;i<n;i++){ctx.fillStyle=rgba(r()>0.5?cl:cd,0.03+r()*aM);ctx.fillRect(r()*s,r()*s,1+r()*szM,1+r()*szM);}};
  const drips=(ctx,r,s,n,bh,c,a)=>{for(let i=0;i<n;i++){const x=r()*s,y=bh?Math.floor(r()*(s/bh))*bh:r()*s*0.5,h=16+r()*90,g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,rgba(c,a));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.fillRect(x,y,2+r()*5,h);}};
  const disc=(ctx,x,y,rad,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,rad,0,TAU);ctx.fill();};
  const line=(ctx,x0,y0,x1,y1)=>{ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);};
  const dConcrete=(ctx,s)=>{
    const r=rngOf(101),cols=2,rows=4,pw=s/cols,ph=s/rows;
    ctx.fillStyle='#aba79e';ctx.fillRect(0,0,s,s);
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const v=166+Math.round((r()-0.5)*14);ctx.fillStyle=rgb(v+3,v,v-7);ctx.fillRect(x*pw+1,y*ph+1,pw-2,ph-2);}
    speck(ctx,r,s,4200,'255,255,255','55,55,55',0.08,2);drips(ctx,r,s,26,ph,'65,62,56',0.18);
    ctx.strokeStyle=rgba('62,58,52',0.55);ctx.lineWidth=2;ctx.beginPath();
    for(let y=0;y<=rows;y++)line(ctx,0,y*ph,s,y*ph);for(let x=0;x<=cols;x++)line(ctx,x*pw,0,x*pw,s);ctx.stroke();
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)for(let t=0;t<2;t++){const dx=x*pw+pw*(t?0.78:0.22),dy=y*ph+ph*0.5;disc(ctx,dx,dy,3,rgba('55,52,46',0.6));disc(ctx,dx-0.7,dy-0.7,1.3,rgba('215,212,204',0.35));}
  };
  const dBrick=(ctx,s)=>{
    const r=rngOf(202),rows=16,cols=8,bh=s/rows,bw=s/cols,m=3;
    ctx.fillStyle='#9c968b';ctx.fillRect(0,0,s,s);
    for(let y=0;y<rows;y++){const o=(y%2)*bw*0.5;for(let x=-1;x<=cols;x++){const bx=x*bw+o,by=y*bh;ctx.fillStyle=rgb(138+Math.round((r()-0.5)*44),66+Math.round((r()-0.5)*26),48+Math.round((r()-0.5)*18));ctx.fillRect(bx+1.5,by+1.5,bw-m,bh-m);ctx.fillStyle=rgba('255,215,190',0.09);ctx.fillRect(bx+1.5,by+1.5,bw-m,3);ctx.fillStyle=rgba('30,14,10',0.18);ctx.fillRect(bx+1.5,by+bh-4.5,bw-m,3);for(let p=0;p<4;p++){ctx.fillStyle=r()>0.5?rgba('40,18,12',0.18):rgba('235,190,155',0.12);ctx.fillRect(bx+m+r()*(bw-2*m),by+m+r()*(bh-2*m),2,2);}}}
    speck(ctx,r,s,1600,'60,50,42','35,28,22',0.06,1.5);
  };
  const dCMU=(ctx,s)=>{
    const r=rngOf(303),rows=8,cols=4,bh=s/rows,bw=s/cols,m=4;
    ctx.fillStyle='#6f6d68';ctx.fillRect(0,0,s,s);
    for(let y=0;y<rows;y++){const o=(y%2)*bw*0.5;for(let x=-1;x<=cols;x++){const bx=x*bw+o,by=y*bh,v=138+Math.round((r()-0.5)*20);ctx.fillStyle=rgb(v+2,v,v-4);ctx.fillRect(bx+2,by+2,bw-m,bh-m);ctx.strokeStyle=rgba('220,218,210',0.16);ctx.lineWidth=1.5;ctx.strokeRect(bx+3,by+3,bw-6,bh-6);}}
    speck(ctx,r,s,5500,'235,232,225','40,39,36',0.12,2);
  };
  const dTimber=(ctx,s)=>{
    const r=rngOf(404),pl=8,ph=s/pl;
    for(let p=0;p<pl;p++){const y0=p*ph,fa=r()*TAU;ctx.fillStyle=rgb(166+Math.round((r()-0.5)*24),122+Math.round((r()-0.5)*20),76+Math.round((r()-0.5)*14));ctx.fillRect(0,y0,s,ph);
      for(let i=0;i<16;i++){const gy=y0+(i/16)*ph;ctx.strokeStyle=i%2?rgba('220,178,125',0.12):rgba('92,56,28',0.16);ctx.lineWidth=1+r()*1.2;ctx.beginPath();for(let x=0;x<=s;x+=16){const w=Math.sin(x*0.025+fa+i*0.5)*2.2;if(!x)ctx.moveTo(x,gy+w);else ctx.lineTo(x,gy+w);}ctx.stroke();}
      if(r()>0.35){ctx.fillStyle=rgba('72,44,22',0.42);ctx.beginPath();ctx.ellipse(40+r()*(s-80),y0+14+r()*(ph-28),9+r()*7,4+r()*3,0,0,TAU);ctx.fill();}
      ctx.fillStyle=rgba('42,26,14',0.68);ctx.fillRect(0,y0+ph-3,s,3);ctx.fillStyle=rgba('245,210,165',0.16);ctx.fillRect(0,y0,s,2);
    }
  };
  const dGlass=(ctx,s)=>{
    const g=ctx.createLinearGradient(0,0,s,s);g.addColorStop(0,'#729eb5');g.addColorStop(0.32,'#9bc2d4');g.addColorStop(0.55,'#4c758d');g.addColorStop(1,'#315166');
    ctx.fillStyle=g;ctx.fillRect(0,0,s,s);
    ctx.fillStyle=rgba('225,244,255',0.22);ctx.beginPath();ctx.moveTo(s*0.12,0);ctx.lineTo(s*0.36,0);ctx.lineTo(s*0.08,s);ctx.lineTo(0,s);ctx.closePath();ctx.fill();
    const b=ctx.createLinearGradient(0,s*0.68,0,s);b.addColorStop(0,rgba('18,30,40',0));b.addColorStop(1,rgba('18,30,40',0.42));ctx.fillStyle=b;ctx.fillRect(0,s*0.68,s,s*0.32);
    ctx.strokeStyle='#252c33';ctx.lineWidth=10;ctx.strokeRect(5,5,s-10,s-10);
    ctx.lineWidth=6;ctx.beginPath();line(ctx,s*0.5,0,s*0.5,s);line(ctx,0,s*0.52,s,s*0.52);ctx.stroke();
  };
  const dSteel=(ctx,s)=>{
    const r=rngOf(505),h=s*0.5;ctx.fillStyle='#5c646c';ctx.fillRect(0,0,s,s);
    for(let y=0;y<s;y+=2){ctx.fillStyle=rgba(r()>0.5?'220,232,244':'20,24,28',0.03+r()*0.05);ctx.fillRect(0,y,s,1+r());}
    drips(ctx,r,s,18,0,'24,26,28',0.22);
    ctx.strokeStyle=rgba('25,30,36',0.75);ctx.lineWidth=3;ctx.strokeRect(1.5,1.5,s-3,s-3);
    ctx.beginPath();line(ctx,h,0,h,s);line(ctx,0,h,s,h);ctx.stroke();
    [18,64,128,192,238].forEach((p)=>{[[p,12],[p,h-12],[p,h+12],[p,s-12],[12,p],[h-12,p],[h+12,p],[s-12,p]].forEach((q)=>{disc(ctx,q[0],q[1],2.6,rgba('30,34,38',0.75));disc(ctx,q[0]-0.6,q[1]-0.6,1.1,rgba('205,215,224',0.45));});});
  };
  const dRHA=(ctx,s)=>{
    const r=rngOf(606),c=s*0.5;ctx.fillStyle='#474c45';ctx.fillRect(0,0,s,s);
    for(let i=0;i<900;i++)disc(ctx,r()*s,r()*s,4+r()*16,rgba(r()>0.5?'98,104,92':'26,28,24',0.08));
    ctx.strokeStyle='#2d312b';ctx.lineWidth=10;ctx.strokeRect(5,5,s-10,s-10);
    ctx.strokeStyle=rgba('232,198,94',0.62);ctx.lineWidth=4;ctx.beginPath();ctx.arc(c,c,s*0.22,0,TAU);
    line(ctx,c-s*0.3,c,c-s*0.08,c);line(ctx,c+s*0.08,c,c+s*0.3,c);line(ctx,c,c-s*0.3,c,c-s*0.08);line(ctx,c,c+s*0.08,c,c+s*0.3);ctx.stroke();
    ctx.fillStyle=rgba('235,205,105',0.72);ctx.font='bold 24px monospace';ctx.fillText('RHA',24,42);
  };
  const dAsphalt=(ctx,s)=>{
    const r=rngOf(707);ctx.fillStyle='#333638';ctx.fillRect(0,0,s,s);
    speck(ctx,r,s,8000,'95,97,102','22,24,26',0.32,1.8);
    ctx.fillStyle=rgba('18,20,22',0.14);ctx.fillRect(s*0.18,0,s*0.16,s);ctx.fillRect(s*0.66,0,s*0.16,s);
    ctx.strokeStyle=rgba('18,18,20',0.65);ctx.lineWidth=1.5;
    for(let i=0;i<5;i++){let x=r()*s,y=r()*s;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<8;k++){x+=(r()-0.5)*36;y+=12+r()*24;ctx.lineTo(x,y);}ctx.stroke();}
  };
  const dDesert=(ctx,s)=>{
    const r=rngOf(808);ctx.fillStyle='#e8e4dc';ctx.fillRect(0,0,s,s);
    for(let y=0;y<s;y+=2){const w=Math.sin((y/s)*50.265);ctx.fillStyle=rgba(w>0?'255,252,244':'128,112,92',0.045*Math.abs(w));ctx.fillRect(0,y,s,2);}
    speck(ctx,r,s,7200,'255,252,246','148,132,108',0.14,2);
    for(let i=0;i<90;i++){ctx.fillStyle=rgba('120,106,88',0.22);ctx.beginPath();ctx.ellipse(r()*s,r()*s,2+r()*3.5,1.5+r()*2.2,r()*3.14,0,TAU);ctx.fill();}
  };
  const dScorch=(ctx,s)=>{
    const r=rngOf(909),c=s*0.5;ctx.clearRect(0,0,s,s);
    const g=ctx.createRadialGradient(c,c,s*0.05,c,c,s*0.48);g.addColorStop(0,rgba('12,10,8',0.92));g.addColorStop(0.42,rgba('24,20,16',0.72));g.addColorStop(0.76,rgba('42,35,28',0.28));g.addColorStop(1,rgba('42,35,28',0));
    ctx.fillStyle=g;ctx.fillRect(0,0,s,s);
    for(let i=0;i<38;i++){const a=r()*TAU,r0=s*(0.08+r()*0.12),r1=s*(0.28+r()*0.2);ctx.strokeStyle=rgba('18,14,10',0.14+r()*0.22);ctx.lineWidth=2+r()*5;ctx.beginPath();line(ctx,c+Math.cos(a)*r0,c+Math.sin(a)*r0,c+Math.cos(a)*r1,c+Math.sin(a)*r1);ctx.stroke();}
  };
  const dWoodDeck=(ctx,s)=>{
    const r=rngOf(1010),sl=6,sh=s/sl;
    for(let i=0;i<sl;i++){const y=i*sh;ctx.fillStyle=rgb(138+Math.round((r()-0.5)*26),104+Math.round((r()-0.5)*18),64+Math.round((r()-0.5)*14));ctx.fillRect(0,y,s,sh);
      for(let k=0;k<10;k++){ctx.fillStyle=k%2?rgba('220,185,130',0.1):rgba('65,42,20',0.12);ctx.fillRect(0,y+(k/10)*sh,s,2);}
      ctx.fillStyle=rgba('32,20,10',0.72);ctx.fillRect(0,y+sh-3,s,3);
      [16,s*0.5,s-16].forEach((nx)=>{disc(ctx,nx,y+sh*0.28,2.2,'#2e2924');disc(ctx,nx,y+sh*0.72,2.2,'#2e2924');});
    }
  };
  const dHazard=(ctx,s)=>{
    const r=rngOf(1111),st=s/4;ctx.fillStyle='#e0ad1e';ctx.fillRect(0,0,s,s);ctx.fillStyle='#1b1d1f';
    for(let i=-s;i<s*2;i+=st){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+st*0.5,0);ctx.lineTo(i+st*0.5-s,s);ctx.lineTo(i-s,s);ctx.closePath();ctx.fill();}
    speck(ctx,r,s,360,'255,255,255','255,255,255',0.04,3);
  };
  const dFuel=(ctx,s)=>{
    const r=rngOf(1212),c=s*0.5;ctx.fillStyle='#dfded6';ctx.fillRect(0,0,s,s);
    ctx.strokeStyle=rgba('92,90,82',0.45);ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<=s;i+=s/4){line(ctx,0,i,s,i);line(ctx,i,0,i,s);}ctx.stroke();
    ctx.fillStyle='#c83e26';ctx.fillRect(0,s*0.42,s,s*0.14);ctx.fillStyle='#f2f0e8';ctx.fillRect(0,s*0.41,s,5);ctx.fillRect(0,s*0.56,s,5);
    drips(ctx,r,s,24,s/4,'116,64,34',0.28);
    ctx.save();ctx.translate(c,s*0.49);ctx.rotate(0.7854);ctx.fillStyle='#d9281e';ctx.fillRect(-26,-26,52,52);ctx.strokeStyle='#f4f0e6';ctx.lineWidth=3;ctx.strokeRect(-22,-22,44,44);ctx.restore();
    ctx.fillStyle='#f4f0e6';ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillText('FLAM',c,s*0.49+5);ctx.textAlign='left';
  };
  const dContainer=(ctx,s)=>{
    const r=rngOf(1313),ribs=16,rw=s/ribs;
    for(let i=0;i<ribs;i++){const x=i*rw,g=ctx.createLinearGradient(x,0,x+rw,0);g.addColorStop(0,'#9ea2a6');g.addColorStop(0.24,'#eceef0');g.addColorStop(0.55,'#d2d5d8');g.addColorStop(0.82,'#868b90');g.addColorStop(1,'#9ea2a6');ctx.fillStyle=g;ctx.fillRect(x,0,rw,s);}
    ctx.fillStyle='#b4b8bc';ctx.fillRect(0,0,s,22);ctx.fillRect(0,s-22,s,22);ctx.strokeStyle=rgba('40,44,48',0.45);ctx.lineWidth=3;ctx.strokeRect(1.5,1.5,s-3,s-3);
    speck(ctx,r,s,800,'70,60,52','40,36,30',0.06,2);
  };
  const dRingPad=(ctx,s)=>{
    const r=rngOf(1414),c=s*0.5;ctx.fillStyle='#9e9a90';ctx.fillRect(0,0,s,s);
    speck(ctx,r,s,2400,'255,255,255','40,40,40',0.05,2);
    ctx.strokeStyle='#d4a31c';ctx.lineWidth=12;ctx.strokeRect(8,8,s-16,s-16);
    [[0.41,8,'#efeae0'],[0.3,10,'#e2ae1a'],[0.19,10,'#cf3822'],[0.09,6,'#efeae0']].forEach((k)=>{ctx.strokeStyle=k[2];ctx.lineWidth=k[1];ctx.beginPath();ctx.arc(c,c,s*k[0],0,TAU);ctx.stroke();});
    disc(ctx,c,c,s*0.045,'#cf3822');
  };
  const dWaterN=(ctx,s)=>{
    const h=new Float32Array(s*s);
    for(let y=0;y<s;y++){const v=(y/s)*TAU;for(let x=0;x<s;x++){const u=(x/s)*TAU;h[y*s+x]=Math.sin(u*2+v)*0.36+Math.sin(u*3-v*2+0.7)*0.26+Math.sin(u*5+v*4+1.9)*0.18+Math.cos(u*7-v*6+0.3)*0.12+Math.sin(u*11+v*9+2.4)*0.08;}}
    const img=ctx.createImageData(s,s),d=img.data;
    for(let y=0;y<s;y++){const yU=(y-1+s)%s,yD=(y+1)%s;for(let x=0;x<s;x++){const xL=(x-1+s)%s,xR=(x+1)%s,nx=-(h[y*s+xR]-h[y*s+xL])*2.6,ny=-(h[yD*s+x]-h[yU*s+x])*2.6,inv=1/Math.sqrt(nx*nx+ny*ny+1),i=(y*s+x)*4;d[i]=Math.round((nx*inv*0.5+0.5)*255);d[i+1]=Math.round((ny*inv*0.5+0.5)*255);d[i+2]=Math.round((inv*0.5+0.5)*255);d[i+3]=255;}}
    ctx.putImageData(img,0,0);
  };
  const dGravelRebar=(ctx,s)=>{
    const r=rngOf(1515);ctx.fillStyle='#5c5850';ctx.fillRect(0,0,s,s);
    for(let i=0;i<3600;i++){const v=58+Math.floor(r()*88);ctx.fillStyle=rgba((v+6)+','+(v+2)+','+(v-6),0.68);ctx.fillRect(r()*s,r()*s,2+r()*4,2+r()*4);}
    for(let i=0;i<22;i++){const ax=r()*s,ay=r()*s,rad=8+r()*16;ctx.fillStyle=rgba('34,36,38',0.82);ctx.beginPath();for(let k=0;k<5;k++){const a=(k/5)*TAU+r()*0.6,rr=rad*(0.6+r()*0.5);if(!k)ctx.moveTo(ax+Math.cos(a)*rr,ay+Math.sin(a)*rr);else ctx.lineTo(ax+Math.cos(a)*rr,ay+Math.sin(a)*rr);}ctx.closePath();ctx.fill();}
    ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.strokeStyle=i%2?'#6e3a20':'#4a2a19';const p=(i+0.5)*(s/6);ctx.beginPath();ctx.moveTo(0,p+(r()-0.5)*16);ctx.quadraticCurveTo(s*0.5,p+(r()-0.5)*30,s,p+(r()-0.5)*16);ctx.moveTo(p+(r()-0.5)*16,0);ctx.quadraticCurveTo(p+(r()-0.5)*30,s*0.5,p+(r()-0.5)*16,s);ctx.stroke();}
  };
  const dCharred=(ctx,s)=>{
    const r=rngOf(1616);ctx.fillStyle='#1f1d1b';ctx.fillRect(0,0,s,s);
    for(let i=0;i<380;i++){const k=r();disc(ctx,r()*s,r()*s,6+r()*22,k<0.45?rgba('14,12,11',0.35):k<0.78?rgba('84,42,20',0.22):rgba('92,88,82',0.16));}
    speck(ctx,r,s,2200,'120,108,96','8,7,6',0.2,2.2);
  };
  const dGlassed=(ctx,s)=>{
    const r=rngOf(1717);ctx.fillStyle='#25332b';ctx.fillRect(0,0,s,s);
    for(let i=0;i<160;i++){const x=r()*s,y=r()*s,rad=8+r()*32,g=ctx.createRadialGradient(x,y,1,x,y,rad);g.addColorStop(0,rgba('138,184,132',0.38));g.addColorStop(0.5,rgba(r()>0.45?'76,118,86':'46,66,52',0.32));g.addColorStop(1,rgba('22,30,26',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rad,0,TAU);ctx.fill();}
    ctx.strokeStyle=rgba('14,18,16',0.68);ctx.lineWidth=1.4;for(let i=0;i<18;i++){let x=r()*s,y=r()*s;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-0.5)*42;y+=(r()-0.5)*42;ctx.lineTo(x,y);}ctx.stroke();}
    for(let i=0;i<220;i++)disc(ctx,r()*s,r()*s,1+r()*2.4,r()>0.4?rgba('195,235,180',0.35):rgba('10,16,12',0.5));
  };
  const dBark=(ctx,s,seed,hex,rm,rs,gb,bb)=>{
    const r=rngOf(seed);ctx.fillStyle=hex;ctx.fillRect(0,0,s,s);
    for(let x=0;x<s;x+=6){const w=4+r()*8;ctx.fillStyle=rgb(rm+Math.floor(r()*rs),gb+Math.floor(r()*18),bb+Math.floor(r()*14));ctx.fillRect(x,0,w,s);ctx.fillStyle=rgba('20,14,10',0.28+r()*0.35);ctx.fillRect(x+w-1.5,0,2,s);}
    for(let i=0;i<80;i++){ctx.fillStyle=rgba('18,12,8',0.32);ctx.fillRect(r()*s,r()*s,2+r()*4,18+r()*46);}
  };
  const dFoliage=(ctx,s,seed,hex,pal,pine)=>{
    const r=rngOf(seed);ctx.fillStyle=hex;ctx.fillRect(0,0,s,s);
    for(let i=0;i<900;i++){const x=r()*s,y=r()*s;ctx.fillStyle=pal[Math.floor(r()*pal.length)];if(pine){ctx.save();ctx.translate(x,y);ctx.rotate(r()*TAU);ctx.fillRect(-7,-2,14,4);ctx.restore();}else{ctx.beginPath();ctx.ellipse(x,y,5+r()*8,4+r()*6,r()*3.14,0,TAU);ctx.fill();}}
  };
  const dHesco=(ctx,s)=>{
    const r=rngOf(1919),n=4,cw=s/n;ctx.fillStyle='#a89674';ctx.fillRect(0,0,s,s);
    speck(ctx,r,s,2800,'218,200,165','92,76,54',0.14,2);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const g=ctx.createRadialGradient((x+0.5)*cw,(y+0.5)*cw,cw*0.1,(x+0.5)*cw,(y+0.5)*cw,cw*0.65);g.addColorStop(0,rgba('235,218,185',0.2));g.addColorStop(1,rgba('65,54,38',0.24));ctx.fillStyle=g;ctx.fillRect(x*cw,y*cw,cw,cw);}
    ctx.strokeStyle=rgba('130,136,138',0.82);ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=16;i++){const p=i*(s/16);line(ctx,p,0,p,s);line(ctx,0,p,s,p);}ctx.stroke();
    ctx.strokeStyle='#4e5254';ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=2;i++)line(ctx,i*s*0.5,0,i*s*0.5,s);ctx.stroke();
  };
  function createAll(){
    if(cachedTextures)return cachedTextures;
    cachedTextures={
      concrete:mkt(256,dConcrete),brick:mkt(256,dBrick),cmu:mkt(256,dCMU),timber:mkt(256,dTimber),
      glass:mkt(256,dGlass),steel:mkt(256,dSteel),rha:mkt(256,dRHA),asphalt:mkt(256,dAsphalt),
      desert:mkt(256,dDesert),scorch:mkt(256,dScorch),woodDeck:mkt(256,dWoodDeck),hazardStripe:mkt(256,dHazard),
      fuelTank:mkt(256,dFuel),shippingContainer:mkt(256,dContainer),ringPad:mkt(256,dRingPad),waterNormal:mkt(256,dWaterN,true),
      roadGravelRebar:mkt(256,dGravelRebar),charredMetal:mkt(256,dCharred),glassedCrater:mkt(256,dGlassed),
      pineBark:mkt(256,(c,s)=>dBark(c,s,1801,'#4c3424',64,34,42,26)),
      pineFoliage:mkt(256,(c,s)=>dFoliage(c,s,1802,'#1f3b26',['#18301e','#26492d','#2f5834','#1d3622','#3a663b'],true)),
      decidBark:mkt(256,(c,s)=>dBark(c,s,1803,'#5c544a',76,30,68,56)),
      decidFoliage:mkt(256,(c,s)=>dFoliage(c,s,1804,'#365a28',['#2d4d20','#44702f','#528036','#3d6329','#649240'],false)),
      hesco:mkt(256,dHesco),
    };
    return cachedTextures;
  }
  const PRESETS={
    concrete:['concrete',0xffffff,0.88,0.04],rc_heavy:['concrete',0x9b978e,0.92,0.06],
    brick:['brick',0xffffff,0.9,0.02],cmu:['cmu',0xffffff,0.92,0.02],
    timber:['timber',0xffffff,0.84,0],steel:['steel',0xffffff,0.44,0.74],
    rha:['rha',0xffffff,0.48,0.78],asphalt:['asphalt',0xffffff,0.94,0.02],
    desert:['desert',0xffffff,0.96,0],woodDeck:['woodDeck',0xffffff,0.86,0],
    hazardStripe:['hazardStripe',0xffffff,0.62,0.18],fuelTank:['fuelTank',0xffffff,0.46,0.42],
    fuel:['fuelTank',0xffffff,0.46,0.42],ammo:['woodDeck',0x6f7444,0.82,0.08],
    shippingContainer:['shippingContainer',0xffffff,0.56,0.46],ringPad:['ringPad',0xffffff,0.88,0.04],
    roadGravelRebar:['roadGravelRebar',0xffffff,0.95,0.12],charredMetal:['charredMetal',0xffffff,0.86,0.35],
    glassedCrater:['glassedCrater',0xffffff,0.28,0.22],pineBark:['pineBark',0xffffff,0.92,0],
    pineFoliage:['pineFoliage',0xffffff,0.86,0],decidBark:['decidBark',0xffffff,0.92,0],
    decidFoliage:['decidFoliage',0xffffff,0.84,0],hesco:['hesco',0xffffff,0.9,0.08],
  };
  function getBasePreset(name,tex){
    if(name==='glass')return{map:tex.glass,color:0xd4eef9,roughness:0.14,metalness:0.35,transparent:true,opacity:0.72};
    if(name==='scorch')return{map:tex.scorch,color:0xffffff,roughness:1,metalness:0,transparent:true,opacity:0.9,depthWrite:false};
    const p=PRESETS[name];
    return p?{map:tex[p[0]],color:p[1],roughness:p[2],metalness:p[3]}:{map:tex.concrete,color:0xbcb8ae,roughness:0.88,metalness:0.04};
  }
  const OPTS=['color','roughness','metalness','transparent','opacity','side','emissive','emissiveIntensity','depthWrite','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','vertexColors'];
  function getMaterial(name,opts){
    const tex=createAll(),hasOpts=opts&&Object.keys(opts).length>0;
    if(!hasOpts&&cachedMaterials[name])return cachedMaterials[name];
    const params=Object.assign({},getBasePreset(name,tex));
    if(opts){
      for(let i=0;i<OPTS.length;i++){const k=OPTS[i];if(opts[k]!==undefined)params[k]=opts[k];}
      if(opts.map===null)delete params.map;
      if((opts.repeatX!==undefined||opts.repeatY!==undefined)&&params.map){
        const cl=params.map.clone();cl.image=params.map.image;cl.wrapS=cl.wrapT=THREE.RepeatWrapping;cl.colorSpace=params.map.colorSpace;
        cl.repeat.set(opts.repeatX!==undefined?opts.repeatX:1,opts.repeatY!==undefined?opts.repeatY:1);cl.needsUpdate=true;
        ownedTextures.push(cl);params.map=cl;
      }
    }
    const mat=new THREE.MeshStandardMaterial(params);ownedMaterials.push(mat);
    if(!hasOpts)cachedMaterials[name]=mat;return mat;
  }
  function disposeAll(){
    for(let i=0;i<ownedMaterials.length;i++)if(ownedMaterials[i]&&ownedMaterials[i].dispose)ownedMaterials[i].dispose();
    ownedMaterials=[];cachedMaterials={};
    for(let i=0;i<ownedTextures.length;i++)if(ownedTextures[i]&&ownedTextures[i].dispose)ownedTextures[i].dispose();
    ownedTextures=[];
    if(cachedTextures){Object.keys(cachedTextures).forEach((k)=>{if(cachedTextures[k]&&cachedTextures[k].dispose)cachedTextures[k].dispose();});cachedTextures=null;}
  }
  BZ.Textures={createAll,getMaterial,disposeAll};
})();
