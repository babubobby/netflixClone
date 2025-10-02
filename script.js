const sampleMovie = {
  title: 'The Shawshank Redemption',
  year: 1994,
  rating: '9.3',
  desc: 'Inspiring, Emotional, Drama, Sharp Dialogue, Brotherhood, 1940s, US, Golden Globe Nominee, Stephen King, Prison, and Movie',
  img: 'The Shawshank Redemption.jpg'
};

const rowsData = {
  1: Array.from({length:1}).map((_,i)=>({...sampleMovie, title: sampleMovie.title + ' ' + (i+1)}))
};

function buildRows(){
  Object.keys(rowsData).forEach(key=>{
    const row=document.getElementById('row-'+key);
    rowsData[key].forEach(m=>{
      const card=document.createElement('div');
      card.className='card';
      card.innerHTML=`<img src=\"${m.img}\" alt=\"${m.title}\"><div class='rating'>${m.rating}</div>`;
      card.addEventListener('click',()=>openModal(m));
      row.appendChild(card);
    });
  });
}

function scrollRow(dir,row){
  const el=document.getElementById('row-'+row);
  const amount=(window.innerWidth>1100)?800:400;
  el.scrollBy({left:dir*amount,behavior:'smooth'});
}

const modal=document.getElementById('modal');
const modalTop=document.getElementById('modal-top');
const modalTitle=document.getElementById('modal-title');
const modalMeta=document.getElementById('modal-meta');
const modalDesc=document.getElementById('modal-desc');

function openModal(m){
  modalTop.style.backgroundImage=`url('${m.img}')`;
  modalTitle.textContent=m.title;
  modalMeta.textContent=`${m.year} • Rating ${m.rating}`;
  modalDesc.textContent=m.desc;
  modal.classList.add('active');
}

modal.addEventListener('click',(e)=>{if(e.target===modal)modal.classList.remove('active')});
document.addEventListener('keydown',(e)=>{if(e.key==='Escape')modal.classList.remove('active')});

buildRows();
