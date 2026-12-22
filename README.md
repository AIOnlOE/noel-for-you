# 🎄 Noel For You — Cây thông Giáng sinh 3D

Web thiệp Giáng sinh kiểu đang hot trên TikTok: cây thông Noel 3D làm từ hàng nghìn hạt sáng, **tên người nhận quấn quanh thân cây**, tuyết rơi, đèn nhấp nháy, pháo hoa và nhạc *Jingle Bells*.
Điền tên + lời chúc → nhận một đường link → gửi cho bất kỳ ai qua Zalo / Messenger / TikTok.

Không cần backend, không cần database, không cần cài thư viện: chỉ HTML + CSS + JavaScript thuần.
Chạy tốt trên điện thoại lẫn máy tính, deploy miễn phí lên Vercel trong 1 phút.

## Tính năng

- 🌲 Cây thông hạt sáng 3D tự xoay, **kéo/vuốt để xoay**, chạm vào cây để cây bung nở + bắn pháo hoa
- ✍️ Tên người nhận chạy xoắn ốc quanh cây, ngôi sao vàng phát sáng trên ngọn
- 🎁 Hộp quà mở ra lời chúc, kèm pháo hoa và nhạc tự bật
- 🎶 Nhạc *Jingle Bells* tổng hợp bằng WebAudio — không cần file mp3
- ❄️ Tuyết rơi, trăng khuyết, sao nhấp nháy, hộp quà dưới gốc cây
- ⏳ Đếm ngược tới 25/12
- 🎨 4 màu cây: vàng kim, hồng phấn, xanh băng, đỏ Noel
- 🔗 Link cá nhân hoá: `?to=Tên&msg=Lời+chúc&from=Người+gửi&theme=pink`

## Deploy lên Vercel

1. Vào vercel.com → đăng nhập bằng GitHub.
2. **Add New… → Project** → chọn repo `noel-for-you` → **Import**.
3. Không cần chỉnh gì (Framework Preset: **Other**) → bấm **Deploy**.
4. Xong! Vercel cho link dạng `https://noel-for-you.vercel.app` — gửi link này cho mọi người.

Từ đó, mỗi lần push lên nhánh `main`, Vercel tự deploy bản mới.

## Cấu trúc

- `index.html` — giao diện + form tạo thiệp
- `style.css` — toàn bộ style, 4 theme màu
- `script.js` — cây thông 3D (canvas), tuyết, pháo hoa, nhạc, tạo link
- `vercel.json` — cấu hình deploy tĩnh + cache
