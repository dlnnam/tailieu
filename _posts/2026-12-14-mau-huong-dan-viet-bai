---
title: "Ghi chú mẫu: cách viết một bài với công thức và định lý"
date: 2026-12-14
category: "Research Notes"
tags: ["ghi chú mẫu", "local cohomology"]
excerpt: "Bài mẫu minh hoạ cú pháp: công thức inline và display, ma trận, sơ đồ giao hoán, các môi trường định lý và tài liệu tham khảo. Hãy xoá bài này khi bạn đã quen."
featured: false
references:
  - "M. P. Brodmann, R. Y. Sharp, *Local Cohomology: An Algebraic Introduction with Geometric Applications*, Cambridge University Press."
  - "W. Bruns, J. Herzog, *Cohen–Macaulay Rings*, Cambridge University Press."
---

Mỗi bài viết là một file Markdown trong `_posts/`. Công thức trong dòng viết giữa hai cặp dấu đô la, ví dụ $$H^i_{\mathfrak m}(M)$$ với $$(A,\mathfrak m)$$ là vành địa phương Noether.

## Công thức display

Một dãy khớp ngắn các $$A$$-module:

$$
0 \longrightarrow A \longrightarrow B
\longrightarrow C \longrightarrow 0.
$$

Dãy khớp dài của đối đồng điều địa phương (công thức dài tự cuộn ngang trên điện thoại):

$$
\cdots \to H^{i}_{\mathfrak m}(M') \to H^{i}_{\mathfrak m}(M) \to H^{i}_{\mathfrak m}(M'') \to H^{i+1}_{\mathfrak m}(M') \to H^{i+1}_{\mathfrak m}(M) \to H^{i+1}_{\mathfrak m}(M'') \to \cdots
$$

Hệ phương trình và ma trận:

$$
\begin{align*}
x + y &= 1,\\
x - y &= 0,
\end{align*}
$$

$$
\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} x \\ y \end{pmatrix}
=
\begin{pmatrix} 1 \\ 0 \end{pmatrix}.
$$

Sơ đồ giao hoán:

$$
\begin{CD}
0 @>>> A @>f>> B @>g>> C @>>> 0\\
@. @VVaV @VVbV @VVcV @.\\
0 @>>> A' @>f'>> B' @>g'>> C' @>>> 0
\end{CD}
$$

## Định lý và chứng minh

<div class="env env-definition" markdown="1">

*(Độ sâu)* Cho $$(A,\mathfrak m)$$ là vành địa phương Noether và $$M$$ là $$A$$-module hữu hạn sinh. Độ sâu $$\depth M$$ là độ dài của một $$M$$-dãy chính quy cực đại trong $$\mathfrak m$$.

</div>

<div class="env env-theorem" markdown="1">

*(Grothendieck)* Cho $$(A,\mathfrak m)$$ là vành địa phương Noether và $$M$$ là $$A$$-module hữu hạn sinh có $$\dim M = d$$. Khi đó $$H^i_{\mathfrak m}(M) = 0$$ với mọi $$i > d$$ và $$H^d_{\mathfrak m}(M) \neq 0$$.

</div>

<div class="env env-corollary" markdown="1">

Module $$M$$ là Cohen–Macaulay khi và chỉ khi $$H^i_{\mathfrak m}(M) = 0$$ với mọi $$i \neq \dim M$$.

</div>

<div class="env env-proof" markdown="1">

Xem Brodmann–Sharp. Đây chỉ là chỗ minh hoạ cho môi trường chứng minh; ký hiệu kết thúc xuất hiện ở cuối đoạn.

</div>

<div class="env env-remark" markdown="1">

Các macro như `\Hom`, `\Ext`, `\Tor`, `\Spec`, `\depth` đã có sẵn, xem `assets/js/math-init.js`.

</div>
