---
title: "Nhiễu nhỏ của dãy lọc chính quy và bảo toàn hàm Hilbert"
date: 2026-12-14
category: "Commutative Algebra"
tags: ["commutative algebra", "filter regular sequence", "artin-rees", "hilbert function"]
excerpt: "Tổng quan bài toán nhiễu trên vành Noether địa phương, bổ đề Artin–Rees, tính chất lọc chính quy qua nhiễu và điều kiện bảo toàn hàm Hilbert."
featured: true
references:
  - "P. Samuel, La notion de multiplicité en algèbre et en géométrie algébrique (1956)."
  - "N. T. Cường, N. V. Trung, P. Schenzel, Filtrations of modules and generalized Cohen-Macaulay modules (1978)."
  - "V. Srinivas, V. Trivedi, The invariance of Hilbert functions under small deformations (1996)."
---

## 1. Bài toán

Bài toán nhiễu trên vành địa phương xuất phát từ Lý thuyết kỳ dị và Hình học đại số. Câu hỏi ban đầu: khi thay đổi các phương trình xác định một điểm kỳ dị bằng cách thêm vào các số hạng bậc cao, liệu cấu trúc và các tính chất của nó còn được giữ nguyên không? Vấn đề này được nghiên cứu lần đầu bởi Samuel (1956), ông chỉ ra rằng với $f \in k[[x_1,\dots,x_d]]$ là siêu phẳng có điểm kỳ dị cô lập, với $N$ đủ lớn, nếu $\epsilon \in \mathfrak{m}^N$, tồn tại một tự đẳng cấu vành biến $f$ thành $f + \epsilon$. Kết quả của Samuel được mở rộng bởi Hironaka (1965), Cutkosky và Srinivasan (1993, 1997).

Thay vì tìm tự đẳng cấu, ta xét bài toán nhiễu iđêan: cho $(R,\mathfrak{m})$ là vành Noether địa phương và $I = (x_1,\dots,x_n)$ là một iđêan của $R$. Một iđêan $J = (y_1,\dots,y_n)$ được gọi là *nhiễu nhỏ* của $I$ nếu $x_i \equiv y_i \pmod{\mathfrak{m}^N}$ với $N \gg 0$, tức là $J$ xác định dạng $I_\epsilon = (x_1+\epsilon_1,\dots,x_n+\epsilon_n)$ với $\epsilon_1,\dots,\epsilon_n \in \mathfrak{m}^N$.

Với $R = k[[x_1,\dots,x_n]]$ và $J = (f_1+\epsilon_1,\dots,f_n+\epsilon_n)$ là nhiễu của $I = (f_1,\dots,f_n)$, Srinivas và Trivedi (1996) đã chỉ ra rằng hàm Hilbert không tăng dưới nhiễu nhỏ, và bằng nhau nếu $f_1,\dots,f_n$ là dãy lọc chính quy và $R/(f_1,\dots,f_n)$ là vành Cohen–Macaulay suy rộng.

## 2. Một số kiến thức chuẩn bị

<div class="theorem-box">
  <div class="theorem-title">Định nghĩa (Dãy lọc chính quy)</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, phần tử $f \in R$ được gọi là phần tử <em>lọc chính quy</em> nếu $f \notin \mathfrak{p}$ với mọi $\mathfrak{p} \in \operatorname{Ass} R \setminus \{\mathfrak{m}\}$. Một dãy $f_1,\dots,f_r \in R$ được gọi là <em>dãy lọc chính quy</em> nếu với mọi $i = 0,\dots,r-1$, ảnh của $f_{i+1}$ trong $R/(f_1,\dots,f_i)$ là phần tử lọc chính quy.
</div>

**Nhận xét:**
1. Từ Định lý tránh nguyên tố, ta có thể chọn dãy lọc chính quy có độ dài bất kỳ.
2. Phần tử $f$ là lọc chính quy trên $(R,\mathfrak{m})$ khi và chỉ khi $\operatorname{Supp}(0 :_R f) \subseteq \{\mathfrak{m}\}$. Thật vậy, nếu $\mathfrak{p} \in \operatorname{Supp}(0:f)$ và $\mathfrak{p} \neq \mathfrak{m}$, chọn $\mathfrak{q} \in \operatorname{MinSupp}(0:f)$ với $\mathfrak{q} \subseteq \mathfrak{p}$ dẫn đến mâu thuẫn với tính lọc chính quy. Ngược lại, nếu tồn tại $\mathfrak{p} \in \operatorname{Ass} R \setminus \{\mathfrak{m}\}$ chứa $f$ với $\mathfrak{p} = (0:r)$, thì $r \in (0:f)$ và $r/1 \neq 0$ trong $R_{\mathfrak{p}}$.
3. Phần tử $f$ là lọc chính quy trên $(R,\mathfrak{m})$ tương đương với việc tồn tại $n \gg 0$ sao cho $(0:f) \subseteq (0:\mathfrak{m}^n)$ (vì $\operatorname{Supp}(0:f) \subseteq \{\mathfrak{m}\}$ kéo theo $\dim(0:f) = 0$ và $\ell(0:f) < \infty$).

<div class="theorem-box">
  <div class="theorem-title">Định lý (Bổ đề Artin–Rees)</div>
  Cho $R$ là vành Noether, $J$ là iđêan của $R$ và $M$ là $R$-môđun hữu hạn sinh. Với $N \subseteq M$ là môđun con, tồn tại số nguyên dương $k$ sao cho với mọi $n \ge k$,
  $$J^n M \cap N = J^{n-k}(J^k M \cap N).$$
</div>

Trường hợp riêng $M = R$ và $N = I$ cho ta $J^n \cap I = J^{n-k}(J^k \cap I)$ với mọi $n \ge k$.

<div class="theorem-box">
  <div class="theorem-title">Hệ quả (Định lý giao Krull)</div>
  Cho $R$ là vành Noether và $I$ là iđêan nằm trong căn Jacobson của $R$. Khi đó $\bigcap_{n \ge 0} I^n = 0$.
</div>

*Chứng minh.* Đặt $J = \bigcap_{n \ge 0} I^n$. Áp dụng Bổ đề Artin–Rees cho $I^n \cap J = I^{n-k}(I^k \cap J)$, ta được $J = I^{n-k} J$. Theo Bổ đề Nakayama, $J = 0$. $\blacksquare$

<div class="theorem-box">
  <div class="theorem-title">Định nghĩa (Số Artin–Rees)</div>
  Cho $R$ là vành Noether, $J$ là iđêan và $N \subseteq M$ là các $R$-môđun hữu hạn sinh. <em>Số Artin–Rees</em> $\operatorname{ar}(J, N \subseteq M)$ là số nguyên dương $s$ nhỏ nhất sao cho $J^n M \cap N = J^{n-s}(J^s M \cap N)$ với mọi $n \ge s$. Khi $I \subseteq R$, ta viết $\operatorname{ar}_J(I) := \operatorname{ar}(J, I \subseteq R)$.
</div>

## 3. Kết quả chính

<div class="theorem-box">
  <div class="theorem-title">Bổ đề 3.1</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $f$ là phần tử lọc chính quy của $R$. Khi đó tồn tại $N \gg 0$ sao cho với mọi $\epsilon \in \mathfrak{m}^N$, phần tử $f + \epsilon$ cũng là phần tử lọc chính quy của $R$.
</div>

*Chứng minh.* Với mỗi $\mathfrak{p} \in \operatorname{Ass} R \setminus \{\mathfrak{m}\}$, theo Định lý giao Krull ta có $\bigcap_{n \ge 0}(\mathfrak{p} + \mathfrak{m}^n) = \mathfrak{p}$. Vì $f \notin \mathfrak{p}$, tồn tại $n_{\mathfrak{p}}$ sao cho $f + \epsilon \notin \mathfrak{p}$ với mọi $\epsilon \in \mathfrak{m}^{n_{\mathfrak{p}}}$. Đặt $N = \max\{n_{\mathfrak{p}} \mid \mathfrak{p} \in \operatorname{Ass} R \setminus \{\mathfrak{m}\}\}$ là xong. $\blacksquare$

<div class="theorem-box">
  <div class="theorem-title">Bổ đề 3.2</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $f_1,\dots,f_r$ là dãy lọc chính quy của $R$. Khi đó tồn tại $N \gg 0$ sao cho với mọi $\epsilon_1,\dots,\epsilon_r \in \mathfrak{m}^N$, dãy $f_1+\epsilon_1,\dots,f_r+\epsilon_r$ cũng là dãy lọc chính quy của $R$.
</div>

<div class="theorem-box">
  <div class="theorem-title">Bổ đề 3.3</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f_1,\dots,f_r \in R$ và $J$ là iđêan của $R$. Đặt $k = \operatorname{ar}_J((f_1,\dots,f_r))$. Khi đó với mọi $\epsilon_1,\dots,\epsilon_r \in J^{k+1}$, tồn tại toàn cấu
  $$\operatorname{gr}_J\big(R/(f_1,\dots,f_r)\big) \twoheadrightarrow \operatorname{gr}_J\big(R/(f_1+\epsilon_1,\dots,f_r+\epsilon_r)\big).$$
</div>

*Chứng minh.* (Ghi chú: với $A, B \subseteq M$, đẳng cấu thứ hai cho $\frac{A+B}{B} \cong \frac{A}{A \cap B}$.) Với mỗi $n \ge 0$, ta so sánh các thành phần thuần nhất bậc $n$ của vành phân bậc liên kết. Khi $n \le k+1$, ta có $\epsilon_i \in J^{k+1} \subseteq J^n$, nên hai thành phần đẳng cấu. Khi $n \ge k+1$, sử dụng $J^n \cap (f_1,\dots,f_r) = J^{n-k}(J^k \cap (f_1,\dots,f_r))$ và điều kiện $\epsilon_i \in J^{k+1}$, ta nhận được bao hàm thức iđêan cần thiết để suy ra toàn cấu trên từng bậc. $\blacksquare$

<div class="theorem-box">
  <div class="theorem-title">Định lý 3.4</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f$ là phần tử lọc chính quy và $h$ là số nguyên dương sao cho $(0:f) \subseteq (0:\mathfrak{m}^h)$. Gọi $J$ là iđêan sao cho $(f) + J$ là iđêan $\mathfrak{m}$-nguyên sơ và $\mathfrak{m}^t \subseteq (f) + J$. Đặt $k = \operatorname{ar}_J(f)$ và $N = \max\{t(k+1), h\}$. Khi đó với mọi $\epsilon \in \mathfrak{m}^N$,
  $$\operatorname{gr}_J(R/(f)) \cong \operatorname{gr}_J(R/(f+\epsilon)).$$
</div>

*Chứng minh.* Đặt $I = (f) + J$. Bằng lập luận tương tự Bổ đề 3.3 và so sánh độ dài
$$\ell\!\left(\frac{R}{(f, J^n)}\right) = \ell\!\left(\frac{(J^n : f)}{J^n}\right) \le \ell\!\left(\frac{(J^n : f+\epsilon)}{J^n}\right) = \ell\!\left(\frac{R}{(f+\epsilon, J^n)}\right)$$
với $n \gg 0$ cùng với toàn cấu ở Bổ đề 3.3, ta thu được đẳng cấu của vành phân bậc liên kết. $\blacksquare$

<div class="theorem-box">
  <div class="theorem-title">Hệ quả 3.5</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f$ là phần tử lọc chính quy và $J$ là iđêan sao cho $(f) + J$ là iđêan $\mathfrak{m}$-nguyên sơ. Khi đó tồn tại $N \gg 0$ sao cho với mọi $\epsilon \in \mathfrak{m}^N$,
  $$H_{J, R/(f)}(n) = H_{J, R/(f+\epsilon)}(n).$$
</div>
