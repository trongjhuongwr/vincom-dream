const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const cases=[
['Giá hay lời hẹn?','an','Ba người, 375.000đ ở tầng 3','Ba hot dog và khoai tại Dairy Queen hết 198.000đ. Ba bingsu tại Swensen’s hết 177.000đ. Dream dùng cùng ảnh và nội dung cho hai bài.','Đổi giữa “Giá” và “Lời hẹn”. Bạn sẽ gửi mẫu nào cho hai người bạn?','Chia ngẫu nhiên người xem theo mẫu. So tỷ lệ đến được xác nhận trong 7 ngày. Thêm nhóm không nhận bài để đo tác động của cả chiến dịch.'],
['Chọn bàn M4','ban','Ba người có 600.000đ. Gọi được mấy ly?','Hai pizza và bánh mì tỏi hết 507.600đ tại Al Fresco’s tầng 2. Trang do Dream dựng cho phép thử thêm món trước khi gọi.','Kéo xuống mục “Thêm món cùng quầy”. Bấm + hai lần. Ly đầu còn dư 22.200đ, ly thứ hai khiến cả bàn vượt 48.000đ.','So với menu tĩnh cùng giá và ảnh. Chia doanh số đối soát cho tất cả nhóm được phân vào mỗi nhánh, kể cả nhóm không mua.'],
['Hẹn sau phim','sanh','Tan phim, cả nhóm còn muốn đi đâu?','Nếu khách vẫn muốn ăn nhẹ, cho họ xem ngay ba bàn kèm mức tiền mỗi người. Đây là giả thuyết cần quan sát tại lối ra.','Đặt trần 150K/người và xem lại món của phương án C. Thử chọn cùng hai người bạn.','Đối soát số nhóm ghé quầy trên tổng số nhóm được mời. Lượt chọn món chỉ cho thấy ý định.'],
['Voucher Explorer','kem','Thêm 9.000đ hay 127.000đ?','Giả sử khách đã nhận một phiếu 50K từ hóa đơn CGV hợp lệ 300K. Đợt 12–24/12/2026 đã kết thúc. Chưa xác nhận quầy nhận phiếu.','Chọn bingsu rồi chuyển từ một sang ba người. Một phiếu chỉ được trừ một lần cho cả nhóm.','Ở đợt mới có quầy xác nhận, so tỷ lệ dùng phiếu và tiền trả thêm trên mỗi người được phân nhóm với danh sách ưu đãi thông thường.']]
function show(i){
const [title,img,h,why,how,measure]=cases[i-1]
all('[data-id]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.id)===i))
$('#brief').innerHTML='<img src="'+img+'.webp" alt=""><h3>'+h+'</h3><p>'+why+'</p><p><strong>Thử ngay　</strong>'+how+'</p><p><strong>Cách đo　</strong>'+measure+'</p>'
$('#name').textContent=title
let path='demo'+i+'.html'
$('#launch').href=path
if($('#device').getAttribute('src')!==path){
 const old=$('#device'), frame=document.createElement('iframe')
 frame.id='device';frame.title=title;frame.allow='clipboard-write; web-share';frame.src=path
 old.replaceWith(frame)
}
}
all('[data-id]').forEach(b=>b.onclick=()=>show(+b.dataset.id))
show(1)
$('#again').onclick=()=>$('.choices').scrollIntoView({block:'start'})
function calc(){const a=all('input'),[n,k,p,u]=a.map(x=>+x.value),q=n*k*4*p/100-u
$('output').textContent=!a.every(i=>i.checkValidity()&&i.value!=='')?'Kiểm tra lại số liệu':q<0?'Số đã dùng vượt số phù hợp':Number(q.toFixed(2))+' yêu cầu còn lại · '+Number((2*q).toFixed(2))+' mẫu dự kiến'}
document.oninput=calc;calc()
const chapters=all('#doc details')
$('#all').onclick=function(){const open=this.textContent==='Mở tất cả';chapters.forEach(e=>e.open=open);this.textContent=open?'Thu gọn':'Mở tất cả'}
all('[data-read]').forEach(a=>a.onclick=e=>{e.preventDefault();let t=chapters[+a.dataset.read];t.open=true;t.scrollIntoView()})
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText($('#prompt').innerText);this.textContent='Đã sao chép'}catch{this.textContent='Chọn đoạn trên để sao chép'}}

