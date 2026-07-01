let cards=JSON.parse(localStorage.cards||'[{"q":"What is HTML?","a":"Markup language"},{"q":"What is CSS?","a":"Stylesheet language"}]');let i=0;
function save(){localStorage.cards=JSON.stringify(cards);renderList();}
function render(){q.textContent=cards[i].q;a.textContent=cards[i].a;a.style.display='none';}
function show(){a.style.display='block';}
function next(){i=(i+1)%cards.length;render();}
function prev(){i=(i-1+cards.length)%cards.length;render();}
function add(){cards.push({q:nq.value,a:na.value});save();render();}
function renderList(){list.innerHTML='';cards.forEach((c,idx)=>{let li=document.createElement('li');li.textContent=c.q+' ';let e=document.createElement('button');e.textContent='Edit';e.onclick=()=>{let nqv=prompt('Q',c.q);let nav=prompt('A',c.a);if(nqv){c.q=nqv;c.a=nav;save();render();}};let d=document.createElement('button');d.textContent='Delete';d.onclick=()=>{cards.splice(idx,1);if(i>=cards.length)i=0;save();render();};li.append(e,d);list.append(li);});}
renderList();render();