---
title: "Dãy chính quy và độ sâu"
date: 2026-12-10
category: "Commutative Algebra"
tags: ["commutative algebra"]
excerpt: ""
featured: true
---

## Giới thiệu

Trong Đại số giao hoán, bên cạnh *chiều*, *độ sâu*  cũng là một bất biến số học cơ bản của một vành Noether địa phương $R$ hoặc một $R-$module $M$ hữu hạn sinh. Trong khi độ sâu cho ta biết được độ dài của một dãy các ideal nguyên tố, độ sâu xác định bởi khái niệm *dãy chính quy*, được dùng để đo tính (không) triệt tiêu của module $\text{Ext}$. 

## Dãy chính quy

<div class="env env-definition" markdown="1">

Cho $M$ là một $R-$module, một phần tử $x\in R$ được gọi là *không là ước của không trên $M$* hoặc *phần tử* $M-$*chính quy* nếu $xm=0$ kéo theo $m=0$. Một dãy $\underline{x}=x _ 1,...,x _ r$ các phần tử của $R$ được gọi là *dãy chính quy* hoặc $M-$*dãy* nếu $M\neq xM$ và $x _ i$ là phần tử $M/(x _ 1,...,x _ {i-1})M-$chính quy với mọi $i=1,...,n$. Dãy $R-$chính quy được gọi tắt là *dãy chính quy*.

Dãy $\underline{x}=x _ 1,...,x _ r$ được gọi là *$M-$dãy yếu* nếu chỉ thỏa mãn điều kiện $x _ i$ là phần tử $M/(x _ 1,...,x _ {i-1})M-$ chính quy với mọi $i=1,...,n$.

</div>

<div class="env env-remark" markdown="1">

1. Ký hiệu tập tất cả các phần tử $M-$chính quy là $\text{NZD} _ R(M)$.
2. Nếu $(R,\mathfrak{m})$ là vành Noether địa phương và $M\neq0$ là $R-$module hữu hạn sinh, điều kiện $M\neq\underline{x}M$ là hiển nhiên từ Bổ đề Nakayama, do đó $M-$dãy yếu và $M-$dãy là một.

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành, $M$ là một $R-$module và $\underline{x}\subseteq R$ là $M-$dãy yếu. Giả sử $\varphi:R\to S$ là một đồng cấu vành, $N$ là $R-$phẳng $S-$module, tức $N$ là $S-$module và $R-$module phẳng. Khi đó $\underline{x}\subseteq R$ và $\varphi(\underline{x})\subseteq S$ là $M\otimes _ RN-$dãy yếu. Hơn nữa, nếu $\underline{x}(M\otimes _ RN)\neq M\otimes _ RN$ thì $\underline{x}$ và $\varphi(\underline{x})$ là $M\otimes _ RN-$dãy.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Vì $N$ là $S-$module và $\varphi:R\to S$ là đồng cấu vành, do đó $N$ có cấu trúc tự nhiên là một $R-$module với phép nhân vô hướng

$$rn=\varphi(r)n\enspace \forall\enspace n\in N,\enspace \forall r\in R.$$

Điều này kéo theo phép nhân $x\in R$ và $\varphi(x)\in S$ trên $M\otimes _ RN-$ là một, tức với mỗi $m\otimes _ Rn\in M\otimes _ RN$,

$$r(m\otimes _ Rn)=(rm)\otimes _ Rn=m\otimes _ R(\varphi(r)n)\enspace \forall r\in R.$$

Vậy ta chỉ cần chứng minh cho trường hợp $\underline{x}=x _ 1,...,x _ r$. Thật vậy, vì $x _ 1$ là phần tử $M-$chính quy, do đó đồng cấu $M\xrightarrow{x _ 1}M,m\mapsto x _ 1m$ là đơn cấu. Lại có $N$ là $R-$module phẳng, do đó đồng cấu

$$M\otimes _ RN\xrightarrow{x _ 1\otimes _ R\text{id} _ N}M\otimes _ RN,m\otimes _ Rn\mapsto(x _ 1m)\otimes _ Rn$$

là đơn cấu. Lại có $x _ 1\otimes _ R\text{id} _ N$ là đồng cấu nhân $x _ 1$ trên $M\otimes _ RN$. Vậy $x _ 1$ là phần tử $M\otimes _ RN-$chính quy. Tác động hàm tử $-\otimes _ RN$ với $N$ là $R-$phẳng vào dãy khớp

$$0\to M\xrightarrow{x _ 1}M\to M/x _ 1M\to 0$$

ta được dãy khớp ngắn

$$0\to M\otimes _ RN\xrightarrow{x _ 1\otimes _ RN} M\otimes _ RN\to \dfrac{M}{x _ 1M}\otimes _ RN\to 0$$

Lại từ dãy khớp ngắn

$$0\to M\otimes _ RN\xrightarrow{x _ 1} M\otimes _ RN\to (M\otimes _ RN)/x _ 1(M\otimes _ RN)\to 0.$$

Do đó 

$$\dfrac{M\otimes _ RN}{x _ 1(M\otimes _ RN)}\cong\dfrac{M}{x _ 1M}\otimes _ RN.$$

Bằng phương pháp quy nạp, ta có điều cần chứng minh.

</details>

Xét $(R,\mathfrak{m},k)$ là vành Noether địa phương với ideal cực đại $\mathfrak{m}$. Nhắc lại rằng các đồng cấu $R\to R _ \mathfrak{p},r\mapsto\dfrac{r}{1}$ với $\mathfrak{p}\in\text{Spec}R$ và $R\to\widehat{R},r\mapsto(r+\mathfrak{m}^n) _ {n\geq1}$ là các đồng cấu phẳng, do đó ta có trực tiếp hệ quả sau.

<div class="env env-corollary" markdown="1">

Cho $(R,\mathfrak{m},k)$ là vành Noether địa phương với ideal cực đại $\mathfrak{m}$, $M$ là $R-$module hữu hạn sinh và $\underline{x}$ là một $M-$dãy.

1. Với mỗi $\mathfrak{p}\in\text{Supp} _ R(M)$, khi đó $\dfrac{\underline{x}}{1}=\dfrac{x _ 1}{1},...,\dfrac{x _ r}{1}$ là $M _ \mathfrak{p}-$dãy.
2. Khi đó $(\underline{x}+\mathfrak{m}^n) _ {n\geq1}$ là $\widehat{M}-$dãy.

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành, $M$ là $R-$module và $\underline{x}$ là một $M-$dãy yếu. Dãy khớp các $R-$module

$$N _ 2\xrightarrow{f _ 2}N _ 1\xrightarrow{f _ 1}N _ 0\xrightarrow{f _ 0}M\to 0$$

cảm sinh dãy khớp 

$$\dfrac{N _ 2}{\underline{x}N _ 2}\to\dfrac{N _ 1}{\underline{x}N _ 1}\to\dfrac{N _ 0}{\underline{x}N _ 0}\to\dfrac{M}{\underline{x}M}\to0.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Bằng quy nạp, ta chỉ cần chứng minh mệnh đề cho trường hợp 1 phần tử $x$.
Tác động hàm tử $-\times\dfrac{R}{(x)}$, chú ý rằng với $A$ là module bất kỳ thì $A\times\dfrac{R}{x}\cong \dfrac{A}{xA}$ và hàm tử tensor khớp phải, do đó ta thu được phức

$$\dfrac{N _ 2}{xN _ 2}\xrightarrow{\overline{f _ 2}}\dfrac{N _ 1}{xN _ 1}\xrightarrow{\overline{f _ 1}}\dfrac{N _ 0}{xN _ 0}\xrightarrow{\overline{f _ 0}}\dfrac{M}{xM}\to0.$$

Trong đó phức khớp tại $\dfrac{N _ 0}{xN _ 0}$ và $\dfrac{M}{xM}$. Ta chứng minh dãy khớp tại $\dfrac{N _ 1}{xN _ 1}$. Giả sử $\overline{y}\in\text{Ker}\overline{f _ 1}$, tức tồn tại $y\in N _ 1$ sao cho $f _ 1(y)\in xN _ 0$, hay tồn tại $n\in N _ 0$ sao cho $f _ 1(y)=xn$. Lại có $f _ 0(xn)=xf _ 0(n)=0$, do đó $f _ 0(n)=0$, tức $n\in\text{Im}f _ 1$. Gọi $y'\in N _ 1$ sao cho $f _ 1(y')=n$. Vậy $f _ 1(y-xy')=0$, điều này kéo theo $y-xy'\in\text{Im}f _ 2$, hay $\overline{y}\in\text{Im}\overline{f _ 2}$. 

</details>
