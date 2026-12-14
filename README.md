# Commutative Algebra Notes

Website học thuật cá nhân dùng Jekyll, chạy trực tiếp trên GitHub Pages (không cần GitHub Actions). Mỗi bài viết là một file Markdown có công thức LaTeX (KaTeX).

## 1. Đưa lên mạng (làm một lần)

1. Tải toàn bộ file trong gói này lên repo (kéo thả lên trang GitHub, bấm Commit changes).
2. Sửa `_config.yml` (bấm biểu tượng bút chì ngay trên GitHub):
   - `url: "https://<tên-github>.github.io"`
   - `baseurl: ""` nếu repo tên `<tên-github>.github.io`; nếu là repo dự án thì `"/<tên-repo>"`.
   - `github_username: <tên-github>`
3. Sửa `_data/author.yml` bằng thông tin của bạn.
4. Vào **Settings → Pages**. Ở **Source** chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
5. Đợi 1–3 phút, trang hiện tại địa chỉ GitHub hiển thị ở đầu trang Settings → Pages.
6. Xoá bài mẫu `_posts/2026-12-14-mau-huong-dan-viet-bai.md` khi đã quen.

## 2. Đăng bài mỗi tuần

Trên GitHub: vào thư mục `_posts` → **Add file → Create new file**. Tên file dạng `2026-12-19-ten-bai.md`. Nội dung:

```markdown
---
title: "Local Cohomology Modules"
date: 2026-12-19
category: "Local Cohomology"
tags: ["local cohomology", "modules"]
excerpt: "Một số ghi chú về đối đồng điều địa phương."
featured: false
---

Nội dung Markdown, có công thức $$H^i_{\mathfrak m}(M)$$ ...
```

Bấm **Commit changes**. Bài mới tự xuất hiện ở trang chủ, `/notes/`, RSS, sitemap, tìm kiếm và bài liên quan.

Tuỳ chọn trong metadata: `last_modified_at: 2026-12-25` (ngày cập nhật), `references:` (danh sách tài liệu tham khảo), `lang: en`.
Bài có `date` ở tương lai sẽ không hiện cho đến ngày đó.

## 3. Công thức toán

- **Luôn dùng `$$...$$`**, cả cho công thức nằm trong dòng. Nếu `$$...$$` nằm giữa câu thì hiện trong dòng; nếu đứng riêng một đoạn thì hiện thành công thức display.
- Môi trường như `align*`, `CD`, `pmatrix`, `cases`: đặt bên trong `$$ ... $$`.
- Công thức dài tự cuộn ngang trong khung riêng, không tràn màn hình điện thoại.
- Macro có sẵn: `\Hom \Ext \Tor \Spec \Proj \Ass \Supp \Ann \Soc \depth \ht \grade \coker \pd \injdim \length \R \Z \N \Q \C`. Thêm macro ở `assets/js/math-init.js`.

### Định lý, bổ đề, chứng minh

```markdown
<div class="env env-theorem" markdown="1">

*(Tên định lý, tuỳ chọn)* Nội dung có $$công thức$$.

</div>
```

Các loại: `env-theorem` (Định lý), `env-lemma` (Bổ đề), `env-proposition` (Mệnh đề), `env-corollary` (Hệ quả), `env-definition` (Định nghĩa) được đánh số chung; `env-example`, `env-remark`, `env-proof` không đánh số (`env-proof` có ký hiệu ∎ cuối đoạn). Phải để **dòng trống** sau thẻ mở và trước thẻ đóng.

## 4. Chuyên mục và tags

- Chuyên mục mới: thêm vào `_data/categories.yml`, rồi dùng đúng tên đó ở `category:`.
- Tags: viết tự do. `/notes/` có tìm kiếm (không phân biệt dấu), lọc theo chuyên mục và tag, phân trang (`posts_per_page` trong `_config.yml`).

## 5. Cấu trúc

```
_config.yml    cấu hình          _data/      author, categories, navigation
_layouts/      khung trang       _includes/  header, footer, thẻ bài viết, chia sẻ, ...
_sass/ + assets/css  giao diện   assets/js/  site.js (theme, lọc), math-init.js (KaTeX)
_posts/        bài viết
```

## 6. Chạy thử trên máy (tuỳ chọn)

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

## 7. Ghi chú

- KaTeX 0.16.11 tải từ jsDelivr. Không dùng web font ngoài.
- Chỉ dùng plugin GitHub Pages hỗ trợ sẵn (feed, sitemap, seo-tag).
