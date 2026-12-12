(function(){
  // Cuenta regresiva a Nochebuena
  var el=document.getElementById('count');
  function tick(){
    var now=new Date(),y=now.getFullYear(),t=new Date(y,11,24,20,0,0);
    if(now>t)t=new Date(y+1,11,24,20,0,0);
    var d=t-now;
    if(now.getMonth()===11&&now.getDate()>=24&&now.getDate()<=25){el.innerHTML='<div><b>¡Feliz Navidad!</b></div>';return}
    var v=[[Math.floor(d/864e5),'días'],[Math.floor(d/36e5)%24,'horas'],[Math.floor(d/6e4)%60,'min'],[Math.floor(d/1e3)%60,'seg']];
    el.innerHTML=v.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('');
  }
  tick();setInterval(tick,1000);

  // Revelar regalo
  document.getElementById('open').addEventListener('click',function(){
    document.getElementById('box').textContent='🎄';
    document.getElementById('reveal').style.display='block';
    this.style.display='none';
    burst();
  });

  // Aparición suave
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12});
  document.querySelectorAll('.fade').forEach(function(n){io.observe(n)});

  // Nieve
  var c=document.getElementById('snow'),x=c.getContext('2d'),W,H,P=[];
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight}
  size();addEventListener('resize',size);
  for(var i=0;i<(calm?0:90);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.8,s:Math.random()*.9+.4,d:Math.random()*Math.PI*2});
  function burstP(){for(var i=0;i<60;i++)P.push({x:innerWidth/2,y:innerHeight/2,r:Math.random()*3+1,s:Math.random()*2+1,d:Math.random()*Math.PI*2,tmp:1})}
  window.burst=burstP;
  function draw(){
    x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.85)';
    P.forEach(function(p,i){
      p.y+=p.s;p.d+=.01;p.x+=Math.sin(p.d)*.6;
      if(p.y>H){if(p.tmp){P.splice(i,1);return}p.y=-5;p.x=Math.random()*W}
      x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();