# UNICLASS ACADEMY — Bản web thật (Supabase + đăng nhập Google)

Đây là dự án web hoàn chỉnh: đăng nhập **Google thật**, dữ liệu lưu trên **máy chủ Supabase** (đồng bộ mọi thiết bị), **whitelist** kiểm soát truy cập và trang **Admin** theo dõi tiến độ toàn bộ học viên.

Làm theo 5 phần dưới đây theo đúng thứ tự. Tổng thời gian ~30–45 phút.

---

## Phần 1 — Tạo dự án Supabase (miễn phí)

1. Vào **supabase.com** → đăng ký/đăng nhập → **New project**.
2. Đặt tên (vd `uniclass-academy`), chọn mật khẩu database (lưu lại), chọn region gần nhất (Singapore). Bấm **Create**, chờ ~1 phút.
3. Vào **Project Settings → API**. Ghi lại 2 giá trị:
   - **Project URL** (dạng `https://xxxx.supabase.co`)
   - **anon public key** (chuỗi `eyJ...` dài)

## Phần 2 — Tạo bảng dữ liệu

1. Trong Supabase, mở **SQL Editor → New query**.
2. Mở file `supabase_setup.sql`, **đổi email admin** ở mục SEED (cuối file) thành **đúng email Google bạn sẽ đăng nhập**.
3. Dán toàn bộ nội dung file vào và bấm **Run**. Thấy "Success" là xong (đã tạo bảng `whitelist`, `progress`, bảo mật RLS và tài khoản admin đầu tiên).

## Phần 3 — Bật đăng nhập Google

1. Tạo OAuth ở Google: vào **console.cloud.google.com** → tạo project → **APIs & Services → Credentials → Create Credentials → OAuth client ID** → loại **Web application**.
   - Mục **Authorized redirect URIs**, thêm:
     `https://<project>.supabase.co/auth/v1/callback`
     (thay `<project>` bằng phần trong Project URL của bạn).
   - Bấm Create → copy **Client ID** và **Client Secret**.
   - (Lần đầu Google có thể yêu cầu cấu hình "OAuth consent screen": chọn External, điền tên app + email, thêm chính email của bạn vào Test users để dùng ngay.)
2. Quay lại Supabase: **Authentication → Providers → Google** → bật **Enable**, dán **Client ID** + **Client Secret** vừa tạo → **Save**.

## Phần 4 — Chạy thử trên máy

> Cần cài **Node.js** (tải ở nodejs.org). Mở Terminal/CMD trong thư mục dự án này.

1. Tạo file cấu hình: copy `.env.example` thành `.env`, rồi điền 2 giá trị ở Phần 1:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
2. Cài thư viện và chạy:
   ```
   npm install
   npm run dev
   ```
3. Mở địa chỉ hiện ra (thường `http://localhost:5173`). Bấm **Đăng nhập với Google** bằng đúng email đã đặt admin → vào được là thành công.
   - Đăng nhập bằng email **không** có trong whitelist sẽ hiện màn hình "chưa được cấp quyền" — đúng như thiết kế.

## Phần 5 — Đưa lên Internet + tên miền miễn phí

Cách dễ nhất là **Vercel** (hoặc Netlify), đều miễn phí và cho HTTPS:

1. Đưa code lên **GitHub** (tạo repo, push thư mục dự án). Nếu chưa quen Git, có thể dùng GitHub Desktop để kéo-thả.
2. Vào **vercel.com** → **Add New → Project** → chọn repo vừa tạo.
3. Ở bước cấu hình, mở **Environment Variables**, thêm đúng 2 biến `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` (cùng giá trị như file `.env`). Bấm **Deploy**.
4. Vài chục giây sau bạn có địa chỉ web dạng `https://uniclass-academy.vercel.app` — **đây là tên miền miễn phí**, có thể đổi phần đầu trong **Settings → Domains**.
5. **Quan trọng — cập nhật lại địa chỉ cho đăng nhập Google:**
   - Vào Supabase → **Authentication → URL Configuration** → đặt **Site URL** = địa chỉ Vercel của bạn.
   - Vào Google Cloud → OAuth client → thêm địa chỉ Vercel vào **Authorized JavaScript origins** (vd `https://uniclass-academy.vercel.app`). Giữ nguyên redirect URI ở Phần 3.

Muốn tên đẹp hơn (vd `.id.vn`, `.io.vn` cho cá nhân/tổ chức VN, hoặc `.com`): mua/đăng ký tên miền rồi trỏ về Vercel trong **Settings → Domains**. Các chương trình tên miền miễn phí thay đổi thường xuyên nên hãy kiểm tra điều kiện hiện hành.

---

## Vận hành hằng ngày

- **Thêm học viên:** đăng nhập bằng tài khoản admin → nút **Quản trị** → nhập email Google của họ + tên + vai trò (Manager/Sale), tick Admin nếu cần → **Lưu**. Họ chỉ cần đăng nhập Google là vào học.
- **Theo dõi:** trang Quản trị hiện số buổi đã đạt, điểm và trạng thái chứng chỉ của từng người; có nút **Reset** tiến độ và **Xóa** thành viên.
- **Sửa nội dung bài học / câu hỏi:** mở `src/UniclassAcademy.jsx`, phần `const LESSONS = [...]` ở đầu file. Sửa xong chạy lại `npm run dev` để xem, rồi push GitHub là Vercel tự cập nhật.
- **Video & Infographic:** các file Google Drive cần đặt chia sẻ "Bất kỳ ai có đường liên kết" mới hiển thị được.

## Cấu trúc dự án

```
uniclass-academy/
├─ index.html
├─ package.json
├─ vite.config.js
├─ .env.example          ← copy thành .env và điền khóa Supabase
├─ supabase_setup.sql    ← chạy 1 lần trong Supabase SQL Editor
└─ src/
   ├─ main.jsx
   ├─ UniclassAcademy.jsx ← toàn bộ giao diện + nội dung 8 buổi + 80 câu hỏi
   └─ lib/supabase.js     ← kết nối Supabase
```

## Bảo mật

- Chỉ email có trong bảng `whitelist` mới vào được; quy tắc RLS đảm bảo người dùng chỉ đọc/ghi tiến độ của chính mình, còn Admin xem được tất cả.
- `anon public key` để lộ ra front-end là bình thường và an toàn — RLS mới là lớp bảo vệ dữ liệu. Tuyệt đối **không** dùng `service_role key` trong code front-end.
