# LaTeX Compiler

Ứng dụng biên dịch LaTeX/TikZ trực tuyến với giao diện React.

## Tính năng

- ✅ Biên dịch code TikZ → PNG/PDF
- ✅ Biên dịch full document LaTeX → PDF
- ✅ Tự động phát hiện loại document
- ✅ Tải file .tex từ máy tính
- ✅ Chọn nguồn mẫu có sẵn
- ✅ Nạp packages tùy chọn
- ✅ Tải PDF xuống
- ✅ Giao diện Teal CSS đẹp mắt

## Cài đặt

```bash
# Clone repository
git clone https://github.com/your-username/latex-compiler-app.git
cd latex-compiler-app

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
```

## Cấu hình

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Chỉnh sửa API URL nếu cần:

```
VITE_API_URL=https://your-api-url.com
```

## Deploy lên Vercel

1. Push code lên GitHub
2. Truy cập [Vercel](https://vercel.com)
3. Import project từ GitHub
4. Thêm environment variable: `VITE_API_URL`
5. Deploy!

## API Endpoints

Ứng dụng sử dụng các API endpoints:

| Endpoint | Mô tả |
|----------|-------|
| `POST /compile` | Biên dịch TikZ snippet → PNG/PDF |
| `POST /compile-tex` | Biên dịch full .tex → PDF |
| `POST /compile-smart` | Tự động phát hiện và biên dịch |

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

## Tác giả

**Nguyễn Hữu Phúc**

## License

MIT License
