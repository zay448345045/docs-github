(function(){
  var m=document.getElementById('mask'), sb=document.getElementById('sidebar');
  document.getElementById('menuBtn').addEventListener('click',function(){
    document.body.classList.toggle('nav-open'); m.classList.toggle('on');
  });
  m.addEventListener('click',function(){document.body.classList.remove('nav-open');m.classList.remove('on');});

  // 搜索
  var modal=document.createElement('div');
  modal.className='modal';
  modal.innerHTML='<div class="box"><input id="q" placeholder="搜索文档标题 / 关键词…"><div class="res" id="res"></div></div>';
  document.body.appendChild(modal);
  var q=modal.querySelector('#q'), res=modal.querySelector('#res'), DATA=null, ROOT=window.__ROOT__||'';
  function open(){modal.classList.add('on');q.value='';q.focus();render('');}
  function close(){modal.classList.remove('on');}
  document.getElementById('searchBtn').addEventListener('click',open);
  modal.addEventListener('click',function(e){if(e.target===modal)close();});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape')close();
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();open();}
  });
  function render(kw){
    if(!DATA)return;
    kw=(kw||'').trim().toLowerCase();
    var rows=DATA.filter(function(d){
      return !kw || (d.t+ ' '+d.d+' '+d.k).toLowerCase().indexOf(kw)>=0;
    }).slice(0,60);
    res.innerHTML=rows.length?rows.map(function(d){
      return '<a class="r" href="'+ROOT+d.u+'">'+d.t+'<small>'+d.d+'</small></a>';
    }).join(''):'<div class="r">无匹配结果</div>';
  }
  fetch(ROOT+'search.json').then(function(r){return r.json()}).then(function(d){DATA=d;render(q.value);});
  q.addEventListener('input',function(){render(q.value);});
})();
