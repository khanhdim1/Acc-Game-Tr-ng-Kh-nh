// Dữ liệu sản phẩm + ảnh thật
const products = [
  { id:1, title:"Acc Liên Quân - Rank Cao", desc:"Rank Cao + skin xịn", price:"120.000đ", img:"https://i.imgur.com/mW2Y0wH.jpeg" },
  { id:2, title:"Acc PUBG - Prime", desc:"Prime + nhiều skin hiếm", price:"90.000đ", img:"https://i.imgur.com/HM9DaqW.jpeg" },
  { id:3, title:"Acc Free Fire - Elite", desc:"Elite + tướng đẹp", price:"75.000đ", img:"https://i.imgur.com/BqJQW17.jpeg" },
  { id:4, title:"Acc LMHT - Cao Rank", desc:"Rank Cao + full rune", price:"150.000đ", img:"https://i.imgur.com/zY6Odbv.jpeg" }
];

const grid = document.getElementById('product-grid');
const modal = document.getElementById('buyModal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modalClose');
const confirmBuy = document.getElementById('confirmBuy');
let selectedProduct = null;

function renderProducts(){
  grid.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="meta">
        <div class="price">${p.price}</div>
        <button class="btn small" data-id="${p.id}">Mua</button>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('button[data-id]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = +e.currentTarget.dataset.id;
      openModal(products.find(x=>x.id===id));
    });
  });
}

function openModal(product){
  selectedProduct = product;
  modalTitle.textContent = `Mua: ${product.title}`;
  modalDesc.textContent = `${product.desc} — Giá: ${product.price}`;
  modal.classList.remove('hidden');
}
function closeModal(){ modal.classList.add('hidden'); }
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });

confirmBuy.addEventListener('click', ()=>{
  const name = document.getElementById('buyerName').value.trim();
  if(!name) return alert('Nhập tên người mua để tiếp tục.');
  alert(`Cảm ơn ${name}!\nĐã nhận yêu cầu mua "${selectedProduct.title}" (demo).`);
  closeModal();
});

// Form liên hệ
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.');
  e.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('btn-login').addEventListener('click', ()=> alert('Chức năng đăng nhập đang phát triển.'));

// Chatbot giả lập
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
document.getElementById('chat-send').addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', e=>{ if(e.key==='Enter') sendMessage(); });

function sendMessage(){
  const msg = chatInput.value.trim();
  if(!msg) return;
  addChatMessage('Bạn', msg, 'chat-user');
  chatInput.value = '';
  setTimeout(()=> botReply(msg), 500);
}
function botReply(userMsg){
  let reply = "Xin chào! Shop Acc Game Trùng Khánh hỗ trợ bạn 24/7.";
  if(userMsg.toLowerCase().includes('giá')) reply = "Giá đã hiển thị bên dưới mỗi sản phẩm nhé!";
  if(userMsg.toLowerCase().includes('mua')) reply = "Bạn có thể bấm nút 'Mua' ở sản phẩm muốn lấy.";
  addChatMessage('Bot', reply, 'chat-bot');
}
function addChatMessage(sender, text, cls){
  const div = document.createElement('div');
  div.className = `chat-msg ${cls}`;
  div.textContent = `${sender}: ${text}`;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

renderProducts();
