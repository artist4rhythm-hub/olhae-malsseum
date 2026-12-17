// 올해의 말씀 v1.2 — 말씀 카드 그리기 (v1.2: 옛 폰에서 도장 모양을 못 그리면 네모 도장만 그림)
// 처음 v1 — (수묵화 윗그림 + 한지 바탕 + 아트 글씨 + 도장)
(function(){
  const INK='#1F1B16', SUB='#4A433A';
  const SERIF='"Gowun Batang", serif', BRUSH='"Nanum Brush Script", "Gowun Batang", serif';
  const imgCache={};
  function loadImg(src){
    if(imgCache[src]) return imgCache[src];
    return imgCache[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});
  }
  async function fontsReady(sample){
    if(!document.fonts) return;
    try{
      await Promise.all([
        document.fonts.load('100px "Nanum Brush Script"', sample||'말씀'),
        document.fonts.load('400 40px "Gowun Batang"', sample||'말씀'),
        document.fonts.load('700 40px "Gowun Batang"', sample||'말씀')
      ]);
    }catch(e){}
  }
  // 낱말 단위 줄바꿈 (낱말이 너무 길면 글자 단위)
  function wrap(ctx, words, maxW){
    const lines=[]; let cur='';
    for(const w of words){
      const t=cur?cur+' '+w:w;
      if(ctx.measureText(t).width<=maxW){cur=t;continue;}
      if(cur) lines.push(cur);
      if(ctx.measureText(w).width<=maxW){cur=w;continue;}
      let part='';
      for(const ch of w){ if(ctx.measureText(part+ch).width>maxW){lines.push(part);part=ch;} else part+=ch; }
      cur=part;
    }
    if(cur) lines.push(cur);
    return lines;
  }
  function drawSeal(ctx,x,y,size){
    ctx.save(); ctx.translate(x,y); ctx.scale(size/100,size/100);
    ctx.fillStyle='#B23A2E'; rr(ctx,2,2,96,96,9); ctx.fill();
    ctx.strokeStyle='#FBF3E6'; ctx.lineWidth=1.6; rr(ctx,7.5,7.5,85,85,5); ctx.stroke();
    try{ ctx.fillStyle='#FBF3E6'; ctx.fill(new Path2D(window.SEAL_PATH||'')); }catch(e){}
    ctx.restore();
  }
  function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function grain(ctx,W,H){
    ctx.save();
    for(let i=0;i<Math.round(W*H/900);i++){
      ctx.fillStyle=Math.random()<.5?'rgba(120,95,60,.035)':'rgba(255,255,255,.05)';
      ctx.fillRect(Math.random()*W,Math.random()*H,2,2);
    }
    ctx.restore();
  }
  function addrRow(ctx,x,y,s,text){ // y = 윗선, 높이 돌려줌
    const seal=130*s; drawSeal(ctx,x,y,seal);
    ctx.fillStyle=INK; ctx.font=`700 ${50*s}px ${SERIF}`; ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.fillText(text,x+seal+30*s,y+seal/2);
    return seal;
  }
  // ── 가로 흘림 / 한 구절 크게: 블록 목록을 만들어 높이를 재고, 아래에서부터 맞춰 그림
  function planFlow(ctx,o,s,maxW,big){
    const pre=o.words.slice(0,o.emph?o.emph[0]:0), em=o.emph?o.words.slice(o.emph[0],o.emph[1]+1):[], post=o.emph?o.words.slice(o.emph[1]+1):o.words;
    const blocks=[]; const gap=44*s;
    if(big){
      if(em.length){
        let fs=430*s; const t=em.join(' ');
        ctx.font=`${fs}px ${BRUSH}`; const w=ctx.measureText(t).width;
        if(w>maxW*.96) fs=fs*maxW*.96/w;
        blocks.push({k:'em',lines:[t],fs,lh:fs*1.0,rot:[-3],ind:[0]});
      }
      ctx.font=`400 ${46*s}px ${SERIF}`;
      blocks.push({k:'txt',lines:wrap(ctx,o.words,maxW),fs:46*s,lh:46*s*1.85});
    }else{
      if(pre.length){ctx.font=`400 ${50*s}px ${SERIF}`;blocks.push({k:'txt',lines:wrap(ctx,pre,maxW),fs:50*s,lh:50*s*1.7});}
      if(em.length){
        const fs=250*s; ctx.font=`${fs}px ${BRUSH}`;
        const lines=wrap(ctx,em,maxW*.86);
        blocks.push({k:'em',lines,fs,lh:fs*1.02,rot:lines.map((_,i)=>i%2?1.5:-2),ind:lines.map((_,i)=>[0,150,60,190][i%4]*s)});
      }
      if(post.length){ctx.font=`400 ${48*s}px ${SERIF}`;blocks.push({k:'txt',lines:wrap(ctx,post,maxW),fs:48*s,lh:48*s*1.85});}
    }
    let h=0; blocks.forEach(b=>h+=b.lines.length*b.lh); h+=gap*blocks.length+130*s;
    return {blocks,h,gap};
  }
  function drawFlow(ctx,p,x,top,s,maxW,addr){
    let y=top; ctx.fillStyle=INK; ctx.textAlign='left'; ctx.textBaseline='alphabetic';
    for(const b of p.blocks){
      if(b.k==='em'){
        ctx.font=`${b.fs}px ${BRUSH}`;
        b.lines.forEach((ln,i)=>{
          ctx.save(); ctx.translate(x+Math.min(b.ind[i],Math.max(0,maxW-ctx.measureText(ln).width)),y+b.lh*.8);
          ctx.rotate(b.rot[i]*Math.PI/180); ctx.fillText(ln,0,0); ctx.restore(); y+=b.lh;
        });
      }else{
        ctx.font=`400 ${b.fs}px ${SERIF}`;
        b.lines.forEach(ln=>{ctx.fillText(ln,x,y+b.lh*.72); y+=b.lh;});
      }
      y+=p.gap;
    }
    addrRow(ctx,x,y,s,addr);
  }
  // ── 세로쓰기: 오른쪽에서 왼쪽으로 줄을 세움
  function planVertical(ctx,o,s,colH){
    const pre=o.words.slice(0,o.emph?o.emph[0]:0), em=o.emph?o.words.slice(o.emph[0],o.emph[1]+1):[], post=o.emph?o.words.slice(o.emph[1]+1):o.words;
    const cols=[];
    function add(words,fs,font,padTop){
      let col={chars:[],fs,font,pad:padTop||0}, y=padTop||0; const adv=fs*1.06, sp=fs*.5;
      for(const w of words){
        const need=[...w].length*adv;
        if(y>(col.pad||0) && y+need>colH){cols.push(col);col={chars:[],fs,font,pad:0};y=0;}
        for(const ch of w){ if(y+adv>colH+1){cols.push(col);col={chars:[],fs,font,pad:0};y=0;} col.chars.push([ch,y]); y+=adv; }
        y+=sp;
      }
      if(col.chars.length) cols.push(col);
    }
    if(pre.length) add(pre,46*s,`400 ${46*s}px ${SERIF}`,0);
    if(em.length) add(em,190*s,`${190*s}px ${BRUSH}`,0);
    if(post.length) add(post,44*s,`400 ${44*s}px ${SERIF}`,60*s);
    let w=0; cols.forEach(c=>{c.w=c.fs*(c.fs>100*s?1.02:1.7); w+=c.w;});
    let maxY=0; cols.forEach(c=>c.chars.forEach(ch=>{maxY=Math.max(maxY,ch[1]+c.fs);}));
    return {cols,w,maxY};
  }
  function drawVertical(ctx,p,right,top){
    let x=right; ctx.fillStyle=INK; ctx.textAlign='center'; ctx.textBaseline='top';
    for(const c of p.cols){
      x-=c.w; ctx.font=c.font;
      for(const [ch,y] of c.chars) ctx.fillText(ch,x+c.w/2,top+y);
    }
  }

  async function render(canvas,o){
    const tall=o.shape!=='square';
    const W=tall?1170:1080, H=tall?2532:1080;
    canvas.width=W; canvas.height=H;
    const ctx=canvas.getContext('2d');
    await fontsReady(o.words.join(''));
    ctx.fillStyle=o.bg.paper||'#F6E8D5'; ctx.fillRect(0,0,W,H);
    grain(ctx,W,H);
    try{
      const img=await loadImg(o.bg.src);
      const ah=Math.round(W*img.naturalHeight/img.naturalWidth);
      const off=document.createElement('canvas'); off.width=W; off.height=ah;
      const c2=off.getContext('2d'); c2.drawImage(img,0,0,W,ah);
      const g=c2.createLinearGradient(0,0,0,ah);
      if(tall){g.addColorStop(0,'#000');g.addColorStop(.72,'#000');g.addColorStop(1,'transparent');}
      else{g.addColorStop(0,'#000');g.addColorStop(.48,'#000');g.addColorStop(.8,'transparent');}
      c2.globalCompositeOperation='destination-in'; c2.fillStyle=g; c2.fillRect(0,0,W,ah);
      ctx.drawImage(off,0,0);
    }catch(e){}
    const side=tall?110:88, bottom=tall?400:78, topLimit=tall?840:(o.layout==='vertical'?400:470);
    const maxW=W-side*2, avail=H-bottom-topLimit;
    const addr=o.addr+' · '+o.year;
    const base=tall?1:.8;
    if(o.layout==='vertical'){
      let s=tall?base:.56, p;
      for(let i=0;i<14;i++){
        const colH=avail-190*s;
        p=planVertical(ctx,o,s,colH);
        if(p.w<=maxW) break; s*=.92;
      }
      const colH=avail-190*s;
      const top=H-bottom-190*s-Math.min(colH,p.maxY)- (tall?40:10);
      drawVertical(ctx,p,W-side,Math.max(topLimit,top));
      addrRow(ctx,side,H-bottom-130*s,s,addr);
    }else{
      let s=base, p;
      for(let i=0;i<16;i++){ p=planFlow(ctx,o,s,maxW,o.layout==='big'); if(p.h<=avail) break; s*=.93; }
      drawFlow(ctx,p,side,H-bottom-p.h,s,maxW,addr);
    }
    if(tall){ ctx.fillStyle=SUB; ctx.font=`400 30px "IBM Plex Sans KR", sans-serif`; ctx.textAlign='left'; ctx.textBaseline='alphabetic';
      ctx.save(); ctx.globalAlpha=.75; ctx.fillText(o.year+' 올해의 말씀',side,H-bottom+70); ctx.restore(); }
  }
  window.Card={render};
})();
