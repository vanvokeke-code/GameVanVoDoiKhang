# Đấu đối kháng 1vs1

## Chơi trong mạng nội bộ (LAN)
1. Trên một máy tính, cài Node.js bản LTS (chỉ cần một lần).
2. Giải nén, chạy `CHAY-LAN.bat` (hoặc `node server/server.js`).
3. Nếu Windows hỏi tường lửa: chọn cho phép trên **mạng riêng (Private)**.
4. Máy chủ phòng: mở `http://localhost:8080` → **⚔ Đấu 1vs1** → **LAN – tạo phòng**.
5. Máy còn lại (cùng Wi-Fi hoặc điểm phát sóng): quét mã QR, mở link mời, hoặc mở `http://IP-máy-tính:8080` rồi chọn **Tìm phòng**.

Không cần Internet. Wi-Fi công cộng có thể chặn các máy nhìn thấy nhau; khi đó hãy dùng điểm phát sóng của điện thoại.

## Chơi qua Internet
Đưa cả thư mục lên một dịch vụ chạy được Node.js hoặc Docker, có HTTPS và hỗ trợ WebSocket
(VPS, Render, Railway…). Lệnh cài: `cd server && npm ci`; lệnh chạy: `node server/server.js`.
Biến môi trường: `PORT`, `TIN_PROXY=1` (khi đứng sau proxy), `PUBLIC_URL` (địa chỉ công khai, tùy chọn).
Người chơi chỉ cần mở địa chỉ đó. Nếu muốn bản LAN cũng tạo được phòng Internet, điền địa chỉ
`wss://ten-mien/ws` vào `js/net/config.js`.

Hosting chỉ chứa tệp tĩnh (GitHub Pages, v.v.) không chạy được máy chủ phòng.

## Cách hoạt động
- Máy **chủ phòng** tính toàn bộ trận bằng mã chiến đấu sẵn có; khách gửi nút bấm, nhận hình 30 lần/giây.
- Vì vậy chủ phòng không bị trễ, khách trễ khoảng một lượt đi-về tới máy chủ. Chưa có dự đoán trước chuyển động.
- Chủ phòng phải để game hiện trên màn hình; chuyển ứng dụng thì trận đứng lại. Chủ phòng tải lại trang thì phòng mất.
- Rớt mạng được giữ chỗ 30 giây. Trận đối kháng không cộng xu, nhiệm vụ, thành tựu.
- Trong trận đối kháng đã tắt luật giảm sát thương "đòn lặp" vốn chỉ áp cho người chơi 1.
- Phòng không bật "Hiện trong danh sách" chỉ vào được bằng mã/link. Không có mật khẩu.

## Trạng thái từng phương thức
| Phương thức | Trạng thái |
|---|---|
| LAN, IP thủ công, mã phòng, link mời, danh sách phòng | Đã kiểm thử tự động bằng nhiều trình duyệt độc lập trên **một** máy |
| Internet | Mã dùng chung với LAN; **chưa triển khai và chưa kiểm thử từ xa** |
| Mã QR | Đã tạo và hiển thị; **chưa quét thử bằng camera** |
| Tự động | Đã kiểm tra phần nhận diện; chưa thử chuyển từ LAN sang Internet |
| Tìm phòng LAN | Trình duyệt không quét được mạng: chỉ thấy phòng trên máy chủ đang mở |
| Wi-Fi Direct | Chưa hỗ trợ (trình duyệt không có API) |
| Bluetooth | Chưa hỗ trợ. Web Bluetooth chỉ đóng vai trò thiết bị trung tâm, không nối được hai trình duyệt. Cần app native (Android: Nearby Connections hoặc Bluetooth socket) làm bộ chuyển theo giao diện trong `js/net/adapter.js` |

## Cần thử trên thiết bị thật
1. Máy tính + điện thoại cùng Wi-Fi: quét QR, đấu hết một trận.
2. Nhập IP thủ công.
3. Đang đấu thì tắt Wi-Fi điện thoại 10 giây rồi bật lại.
4. Khi đã triển khai: một máy dùng 4G, một máy dùng Wi-Fi.
