# BIBIAM — Website

Trang chủ song ngữ (EN / VI) cho hệ sinh thái BIBIAM. Thuần HTML/CSS/JS tĩnh — không cần build, deploy thẳng lên GitHub Pages.

## Cấu trúc
- `index.html` — trang chủ (hero · convictions · constellation · quote · CTA · footer)
- `tokens.css` + `components.css` — design system BIBIAM (không sửa trực tiếp trong trang)
- `404.html` — trang lỗi
- `robots.txt`, `sitemap.xml` — SEO
- `.nojekyll` — buộc GitHub Pages phục vụ file nguyên trạng
- `.github/workflows/pages.yml` — tự động deploy mỗi khi push lên nhánh `main`

## Đưa lên GitHub (lần đầu)

```bash
cd bibiam-site
git init
git add .
git commit -m "BIBIAM homepage — bilingual"
git branch -M main
git remote add origin https://github.com/<tài-khoản>/<tên-repo>.git
git push -u origin main
```

## Bật GitHub Pages
1. Vào repo trên GitHub → **Settings → Pages**.
2. Mục **Build and deployment → Source**: chọn **GitHub Actions**.
3. Push lên `main` → workflow `Deploy site to GitHub Pages` tự chạy.
4. Sau ~1 phút, site online tại `https://<tài-khoản>.github.io/<tên-repo>/`.

## Tên miền riêng (tùy chọn)
Nếu dùng domain riêng (vd `bibiam.group`):
1. Tạo file `CNAME` chứa đúng 1 dòng: `bibiam.group`
2. Trỏ DNS domain về GitHub Pages.
3. Đổi URL trong `sitemap.xml`, `robots.txt`, thẻ `canonical`/`og:url` của `index.html`.

## Ghi chú
- Nút **EN / VI** ở thanh nav chuyển toàn bộ nội dung; lựa chọn được nhớ qua `localStorage`.
- Thêm nội dung song ngữ: đặt `data-en="..."` và `data-vi="..."` lên thẻ chứa text.
