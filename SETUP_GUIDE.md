# My Portfolio - Hướng dẫn Chạy & Deploy

## 📁 Cấu trúc Thư mục

```
my-portfolio/
├── app/
│   ├── components/
│   │   └── Header.tsx          # Navigation header
│   ├── sections/
│   │   ├── Hero.tsx            # Hero section
│   │   ├── About.tsx           # About section
│   │   ├── Projects.tsx        # Projects showcase
│   │   ├── Skills.tsx          # Skills & proficiency
│   │   ├── Contact.tsx         # Contact form
│   │   └── Footer.tsx          # Footer
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── public/
│   └── images/                 # Images folder
├── package.json                # Dependencies
├── next.config.ts              # Next.js config
├── tsconfig.json               # TypeScript config
└── postcss.config.mjs          # Tailwind config
```

## 🚀 Hướng dẫn Chạy Ứng dụng

### 1. Cài đặt Dependencies
```bash
npm install
```

### 2. Chạy ứng dụng ở chế độ development
```bash
npm run dev
```
Sau đó mở trình duyệt và truy cập: `http://localhost:3000`

### 3. Build cho production
```bash
npm run build
```

### 4. Chạy ứng dụng production
```bash
npm start
```

---

## 📝 Chỉnh sửa Nội dung

### Thay đổi Thông tin Cá nhân
Mở file [app/sections/Hero.tsx](app/sections/Hero.tsx) và chỉnh sửa:
- Tên của bạn
- Tiêu đề nghề nghiệp
- Mô tả ngắn

### Thêm Dự Án
Mở file [app/sections/Projects.tsx](app/sections/Projects.tsx) và thêm đối tượng vào mảng `projects`:
```tsx
{
  id: 5,
  title: "Tên dự án",
  description: "Mô tả ngắn",
  tags: ["Tag1", "Tag2"],
  link: "https://...",
  github: "https://..."
}
```

### Cập nhật Skills
Mở file [app/sections/Skills.tsx](app/sections/Skills.tsx) và cập nhật:
- Danh sách kỹ năng theo danh mục
- Mức độ thành thạo (1-100%)

### Thay đổi Liên hệ
Mở file [app/sections/Contact.tsx](app/sections/Contact.tsx) và cập nhật:
- Email
- Số điện thoại
- Các liên kết mạng xã hội

---

## 🌐 Hướng dẫn Deploy

### ✅ **Cách 1: Deploy trên Vercel (Recommended)**

1. **Đẩy code lên GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
   git push -u origin main
   ```

2. **Đăng nhập Vercel:**
   - Truy cập: https://vercel.com
   - Click "Sign Up" hoặc "Sign In"

3. **Kết nối GitHub Repository:**
   - Click "New Project"
   - Chọn repository `my-portfolio`
   - Click "Import"

4. **Cấu hình & Deploy:**
   - Environment variables: (Nếu cần)
   - Click "Deploy"
   - Vercel sẽ tự động xây dựng và triển khai

5. **Custom Domain (Tuỳ chọn):**
   - Vào "Project Settings" → "Domains"
   - Thêm domain của bạn

---

### ✅ **Cách 2: Deploy trên Netlify**

1. **Đẩy code lên GitHub** (như Vercel ở trên)

2. **Kết nối Netlify:**
   - Truy cập: https://netlify.com
   - Click "Sign Up" hoặc "Sign In"

3. **Tạo Site Mới:**
   - Click "Add new site"
   - Chọn "Import an existing project"
   - Kết nối GitHub

4. **Cấu hình Build:**
   - Build command: `npm run build`
   - Publish directory: `.next`

5. **Deploy:**
   - Click "Deploy site"

---

### ✅ **Cách 3: Deploy trên GitHub Pages**

1. **Cập nhật next.config.ts:**
   ```ts
   const nextConfig = {
     output: 'export',
     basePath: '/my-portfolio',
   };
   export default nextConfig;
   ```

2. **Build Static:**
   ```bash
   npm run build
   ```

3. **Đẩy lên GitHub:**
   ```bash
   git add .
   git commit -m "Build for deployment"
   git push
   ```

4. **Enable GitHub Pages:**
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, folder: /(root)

---

### ✅ **Cách 4: Deploy trên VPS (Tự quản lý)**

1. **SSH vào Server:**
   ```bash
   ssh user@your-server.com
   ```

2. **Clone Repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/my-portfolio.git
   cd my-portfolio
   ```

3. **Cài đặt Node.js:**
   ```bash
   curl -sL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

4. **Cài đặt Dependencies & Build:**
   ```bash
   npm install
   npm run build
   ```

5. **Chạy với PM2:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "portfolio" -- start
   pm2 startup
   pm2 save
   ```

6. **Setup Nginx (Optional):**
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     
     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

---

## 🔧 Cài đặt Custom Domain

### Với Vercel:
1. Vào Project Settings → Domains
2. Thêm domain
3. Cập nhật DNS records theo hướng dẫn

### Với Netlify:
1. Vào Site Settings → Domain Management
2. Add custom domain
3. Cập nhật DNS

### Với VPS:
1. Cập nhật DNS pointing tới IP server
2. Setup SSL với Let's Encrypt:
   ```bash
   sudo apt install certbot
   sudo certbot certonly -d your-domain.com
   ```

---

## ✨ Tính năng & Công nghệ

- ✅ **Next.js 16** - Framework React tối ưu
- ✅ **TypeScript** - Type safety
- ✅ **Tailwind CSS** - Styling hiệu quả
- ✅ **Responsive Design** - Thích ứng mọi kích thước màn hình
- ✅ **SEO Optimized** - Tối ưu cho tìm kiếm
- ✅ **Fast Performance** - Tốc độ tải nhanh
- ✅ **Mobile Friendly** - Hiển thị tốt trên mobile

---

## 📋 Checklist Trước Deploy

- [ ] Cập nhật tên và thông tin cá nhân
- [ ] Thêm dự án của bạn (ít nhất 3-4)
- [ ] Cập nhật kỹ năng
- [ ] Thêm ảnh/banner cho dự án
- [ ] Kiểm tra liên kết xã hội
- [ ] Test trên mobile
- [ ] Kiểm tra SEO meta tags
- [ ] Cập nhật email liên hệ

---

## 📞 Cần Hỗ Trợ?

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vercel Docs](https://vercel.com/docs)

---

**Chúc bạn thành công với portfolio của mình! 🎉**
