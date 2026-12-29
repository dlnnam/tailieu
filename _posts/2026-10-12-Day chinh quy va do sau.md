---
title: "Dãy chính quy và độ sâu"
date: 2026-12-10
category: "Lý thuyết Đại số giao hoán"
tags: ["commutative algebra","độ sâu của module", "độ sâu qua phẳng"]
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

$$0\to N\xrightarrow{f}L\xrightarrow{g}M\to 0$$

cảm sinh dãy khớp 

$$0\to\dfrac{N}{\underline{x}N}\to\dfrac{L}{\underline{x}L}\to\dfrac{M}{\underline{x}M}\to0.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Bằng quy nạp, ta chỉ cần chứng minh mệnh đề cho trường hợp 1 phần tử $x$.
Tác động hàm tử $-\times\dfrac{R}{(x)}$, chú ý rằng với $A$ là module bất kỳ thì $A\times\dfrac{R}{x}\cong \dfrac{A}{xA}$ và hàm tử tensor khớp phải, do đó ta thu được phức

$$\dfrac{N}{xN}\xrightarrow{\overline{f}}\dfrac{L}{xL}\xrightarrow{\overline{g}}\dfrac{M}{xM}\to0.$$

Ta chứng minh dãy khớp tại $\dfrac{N _ 1}{xN _ 1}$, hay $\overline{f}$ là đơn cấu. Thật vậy, giả sử $\overline{n}=n+xN\in N/xN$ thỏa mãn $\overline{f}(\overline{n})=f(n)+xL=\overline{0}$, hay tồn tại $l\in L$ sao cho $f(n)=xl$. Lại có $g(xl)=xg(l)=0$ kéo theo $g(l)=0$, tức $l\in\text{Ker}g=\text{Im}f$, do đó tồn tại $n'\in N$ sao cho $f(n')=l$. Vậy

$$f(n)-xl=f(n)-xf(n')=f(n-xn')=0,$$

điều này kéo theo $n-xn'\in\text{Ker}f=0$, hay $\overline{n}=0$.

</details>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành và

$$N _ \bullet:\cdots\to N _ m\xrightarrow{\varphi _ m}N _ {m-1}\to\cdots\to N _ 0\xrightarrow{\varphi _ 0}N _ {-1}\to0$$

là một dãy khớp các $R-$module. Nếu $\underline{x}$ là một $N _ i-$dãy yếu với mọi $i$, khi đó dãy

$$N _ \bullet\otimes _ R\dfrac{R}{(\underline{x})}:\cdots\to \dfrac{N _ m}{\underline{x}N _ m}\to\dfrac{N _ {m-1}}{\underline{x}N _ {m-1}}\to\cdots\to \dfrac{N _ 0}{\underline{x}N _ 0}\to\dfrac{N _ {-1}}{\underline{x}N _ {-1}}\to0.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Bằng quy nạp, ta chỉ cần chứng minh cho trường hợp $x$ là phần tử chính quy của $N _ i$ với mọi $i$. Chú ý rằng nếu $x$ là phần tử chính quy của $N _ i$, khi đó $x$ cũng là phần tử chính quy của $\varphi _ i(N _ i)$. Với mỗi $i$, dãy khớp dài cảm sinh dãy khớp ngắn

$$0\to\text{Ker}\varphi _ i=\text{Im}\varphi _ {i-1}\to N _ i\to\text{Im}\varphi _ i=\text{Ker}\varphi _ {i+1}\to0,$$

ta có điều cần chứng minh.

</details>

<div class="env env-example" markdown="1">

Cho $R=k[x,y,z]$ là vành đa thức 3 biến trên trường $k$, khi đó dãy $\underline{x}=(x,y,z)$ là một dãy chính quy trong $R$. Thật vậy, vì $R$ là miền nguyên, do đó $x$ là phần tử $R-$chính quy. Lại có

$$\dfrac{R}{(x)}=\dfrac{k[x,y,z]}{(x)}\cong k[y,z].$$

Hoàn toàn tương tự ta chứng minh được $y$ là phần tử $R/(x)-$chính quy và $z$ là phần tử $R/(x,y)-$chính quy.

Ta có thể chứng minh được $\underline{x}=x,y(x-1),z(x-1)$ cũng là dãy $R-$chính quy vì $R/(x)\cong k[y,z], R/(x,(x-1)y)\cong k[z]$. Tuy nhiên, $y(x-1),z(x-1),x$ không còn là dãy chính quy trong $R$, thật vậy, ta dễ dàng thấy rằng $y(x-1)$ là phần tử chính quy, tuy nhiên $y\neq0$ trong $R/y(x-1)$ và $yz(x-1)=0$ trong $R/y(x-1)$, hay $z(x-1)$ không là phần tử $R/y(x-1)-$chính quy.

</div>

Từ ví dụ trên, ta có thể thấy về cơ bản, dãy chính quy không có tính giao hoán, tức $\underline{x}=x _ 1,...,x _ r$ là dãy chính quy thì $\underline{x} _ \sigma=x _ {\sigma(1)},...,x _ {\sigma(r)}$ có thể không là dãy chính quy, với $\sigma$ là một hoán vị của $1,...,r$.

<div class="env env-proposition" markdown="1">

Cho $(R,\mathfrak{m})$ là vành địa phương giao hoán, $x _ 1,x _ 2$ là dãy chính quy trong $R$. Khi đó $x _ 2,x _ 1$ cũng là dãy chính quy trong $R$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Trước hết, ta chứng minh $x _ 1$ là phần tử $R/(x _ 2)$ chính quy. Thật vậy, giả sử $\overline{r}=r+(x _ 2)$ thỏa mãn $x _ 1\overline{r}=0$, điều này kéo theo $x _ 1r\in(x _ 2)$, hay $rx _ 1=r _ 1x _ 2$ với $r'\in R$. Lại có $\overline{r _ 1x _ 2}=x _ 2\overline{r'}=0$ trong $R/(x _ 1)$ và $x _ 2$ là phần tử $R/(x _ 1)$ chính quy, do đó $\overline{r _ 1}=0$, hay $r _ 1=r _ 2x _ 1$. Vậy

$$rx _ 1=r _ 1x _ 2=r _ 2x _ 1x _ 2\Rightarrow r=r _ 2x _ 2\in(x _ 1),$$

điều này kéo theo $\overline{r}=0$, tức $x _ 1$ là phần tử $R/(x _ 2)$ chính quy.

Tiếp theo, ta chứng minh $x _ 2$ là phần tử $R-$chính quy. Xét đồng cấu nhân $x _ 2\bullet:R\to R,r\mapsto x _ 2r$, ký hiệu $K$ là hạt nhân của đồng cấu. Với $r\in K$, khi đó $x _ 2r=0\in(x _ 1)$, lại từ $x _ 2$ là $R/(x _ 1)-$chính quy, khi đó $r\in(x _ 1)$, tức $r=r _ 1x _ 1$ với $r _ 1\in R$. Vậy $K\subseteq x _ 1K$, lại từ $x _ 1K\subseteq K$ ta được $K=x _ 1K$. Vì $x _ 1\in\mathfrak{m}$, áp dụng Bổ đề Nakayama, $K=0$, tức đồng cấu nhân $x _ 2$ là đơn cấu, tức $x _ 2$ là phần tử $R-$chính quy.

</details>

Vì mọi hoán vị đều phân tích được thành tích các chuyển trí, do đó ta dễ dàng chứng minh được định lý sau đây.

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m})$ là một vành địa phương giao hoán, $\underline{x}=x _ 1,...,x _ r$ là một dãy chính quy của $R$. Khi đó mọi hoán vị của $\underline{x}$ cũng là dãy chính quy của $R$.

</div>

## Bậc và độ sâu

Cho $R$ là một vành Noether và $M$ là một $R-$module. Nếu $\underline{x}=x _ 1,...,x _ r$ là một $M-$dãy, ta luôn xây dựng được dãy tăng ngặt các ideal

$$(x _ 1)\subset(x _ 1,x _ 2)\subset\cdots\subset(x _ 1,...,x _ r).$$

Rõ ràng dãy này luôn dừng, do đó một dãy $M-$chính quy hoàn toàn có thể mở rộng thành dãy chính quy tối đại, theo nghĩa: Một $M-$dãy $\underline{x}$ (chứa trong ideal $I$) được gọi là *tối đại* (trong $I$) nếu $x _ 1,...,x _ r,x _ {r+1}$ không là $M-$dãy với mọi $x _ {r+1}\in R$ ($x _ {r+1}\in I$).

<div class="env env-proposition" markdown="1">

Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh. Nếu $I$ là một ideal của $R$ chỉ chứa các ước của không của $M$, khi đó $I\subseteq\mathfrak{p}$ với $\mathfrak{p}\in\text{Ass} _ R(M)$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Ký hiệu $\text{ZD} _ R(M)$ là tập các ước của không của $M$, khi đó

$$\text{ZD} _ R(M)=\bigcup\limits _ {\mathfrak{p}\in \text{Ass} _ R(M)}\mathfrak{p}.$$

Áp dụng Định lý tránh nguyên tố, với $I\subseteq\text{ZD} _ R(M)=\bigcup\limits _ {\mathfrak{p}\in \text{Ass} _ R(M)}\mathfrak{p}$, ta có điều cần chứng minh.

</details>

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành, $M,N$ là các $R-$module. Đặt $I=\text{Ann} _ R(N)$, khi đó, nếu $I$ chứa phần tử $M-$chính quy thì $\text{Hom} _ R(N,M)=0$. 

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Giả sử $x\in R$ là phần tử $M-$chính quy nằm trong $I$, với $f\in\text{Hom} _ R(N,M)$, rõ ràng $f(xn)=xf(n)=0$ với mọi $n\in N$. Từ $x$ là phần tử $M-$chính quy, ta được $f(n)=0$ với mọi $n\in N$, tức $f=0$. Vậy $\text{Hom} _ R(N,M)=0$.

</details>

<div class="env env-lemma" markdown="1">

Cho $R$ là một vành, $M,N$ là các $R-$module và $\underline{x}=x _ 1,...,x _ n$ là một $M-$dãy yếu trong $\text{Ann} _ R(N)$. Khi đó

$$\text{Hom} _ R(N,M/\underline{x}M)\cong\text{Ext}^n _ R(N,M).$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Ta chứng minh bằng quy nạp theo $n$. Với $n=1$, xét $x$ là phần tử $M-$chính quy trong $\text{Ann} _ R(N)$, từ dãy khớp ngắn

$$0\to M\xrightarrow{x}M\to M/xM\to0,$$

tác động hàm tử $\text{Hom}(N,-)$ ta thu được dãy khớp dài

$$0\to\text{Hom}(N,M)\to\text{Hom}(N,M)\to\text{Hom}(N,M/xM)\to\text{Ext}^1 _ R(N,M)\xrightarrow{x}\text{Ext}^1 _ R(N,M)\to\cdots$$

Vì $x$ là phần tử $M-$chính quy trong $\text{Ann} _ R(N)$ nên $\text{Hom}(N,M)=0$ và đồng cấu $\text{Ext}^1 _ R(N,M)\xrightarrow{x}\text{Ext}^1 _ R(N,M)$ là đồng cấu $0$, do đó ta có đẳng cấu

$$\text{Hom}(N,M/xM)\cong\text{Ext}^1 _ R(N,M).$$

Với $n>1$, giả sử bổ đề đúng với $n-1$. Vì $x _ 1,...,x _ {n-1}$ là $M-$dãy có độ dài $n-1$, áp dụng giả thiết quy nạp, khi đó

$$\text{Hom} _ R(N,M/(x _ 1,...,x _ {n-1})M)\cong\text{Ext}^{n-1} _ R(N,M).$$

Vì $x _ n$ là phần tử $M/(x _ 1,...,x _ {n-1})M-$chính quy, do đó $\text{Ext}^{n-1} _ R(N,M)=0$. Từ dãy khớp dài trên, ta thu được

$$0\to\text{Ext}^{n-1} _ R(N,M/x _ 1M)\to\text{Ext}^n _ R(N,M)\xrightarrow{x _ 1}\text{Ext}^n _ R(N,M)\to\cdots$$

Vì $x _ 1\in\text{Ann} _ R(N)$ nên $\text{Ext}^n _ R(N,M)\xrightarrow{x _ 1}\text{Ext}^n _ R(N,M)$ là đồng cấu $0$, do đó

$$\text{Ext}^{n-1} _ R(N,M/x _ 1M)\cong\text{Ext}^n _ R(N,M).$$

Cuối cùng, vì $x _ 1,...,x _ n$ là $M/x _ 1M-$dãy có độ dài $n-1$, áp dụng giả thiết quy nạp cho $M/x _ 1M$, ta được

$$\text{Ext}^{n-1} _ R(N,M/x _ 1M)\cong\text{Hom} _ R\left(N,\dfrac{M/x _ 1M}{(x _ 2,...,x _ n)(M/x _ 1M)}\right)=\text{Hom} _ R(N,M/\underline{x}M)\cong\text{Ext}^n _ R(N,M).$$

</details>

Cho $R$ là vành Noether, $I$ là ideal, $M$ là $R-$module hữu hạn sinh thỏa mãn $M\neq IM$ và $\underline{x}=x _ 1,...,x _ n$ là $M-$dãy tối đại trong $I$, vì $I$ chứa phần tử $M/(x _ 1,...,x _ {i-1})M-$chính quy với mọi $i=1,...,n$ nên

$$\text{Ext}^{n-i} _ R(R/I,N)\cong\text{Hom} _ R(R/I,M/(x _ 1,...,x _ {i-1})M)=0.$$

Lại có, $IM\neq M$ và $\underline{x}$ là dãy chính quy tối đại trong $I$, do đó $I$ chỉ chứa các ước của không của $M/\underline{x}M$, tức

$$\text{Ext}^n _ R(R/I,M)\cong\text{Hom} _ R(R/I,M/\underline{x}M)\neq0.$$

Từ đó ta có trực tiếp định lý sau.

<div class="env env-theorem" markdown="1">

**Định lý Rees về độ dài dãy chính quy.** 
Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh và $I$ là ideal sao cho $IM\neq M$. Khi đó, mọi dãy chính quy tối đại của $M$ trong $I$ đều có cùng độ dài $n$, được xác định bởi

$$n=\min\lbrace i\mid\text{Ext}^i _ R(R/I,M)\neq0\rbrace .$$

</div>

Chú ý rằng điều kiện $IM\neq M$ trong định lý nhằm đảm bảo điều kiện $n\lt \infty$. Thật vậy, nếu $IM=M$, với mỗi $\mathfrak{p}\supseteq I$, ta có $I _ \mathfrak{p}M _ \mathfrak{p}=M _ \mathfrak{p}$, áp dụng Bổ đề Nakayama ta được $M _ \mathfrak{p}=0$, tức $\text{Supp}(M)\cap\text{V}(I)=\emptyset$. Với mỗi $\mathfrak{p}\in\text{Spec}(R)$, nếu $I\subseteq\mathfrak{p}$ thì $M _ \mathfrak{p}=0$, điều này kéo theo $\left(\text{Ext}^i _ R(R/I,M)\right) _ \mathfrak{p}\cong\text{Ext}^i _ {R _ \mathfrak{p}}\left((R/I) _ \mathfrak{p},M _ \mathfrak{p}\right)=0$. Ngược lại, nếu $I\not\subseteq\mathfrak{p}$, ta được $(R/I) _ \mathfrak{p}=0$. Vậy $\text{Ext}^i _ R(R/I,M)=0$ $\forall\enspace i$.

<div class="env env-definition" markdown="1">

Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh và $I$ là ideal thỏa mãn $IM\neq M$. Độ dài của một $M-$dãy tối đại trong $I$ được gọi là *bậc của $I$ trên $M$*, ký hiệu $\text{grade}(I,M)$. Nếu $IM=M$, ta quy ước $\text{grade}(I,M)=\infty$.

</div>

<div class="env env-definition" markdown="1">

Cho $(R,\mathfrak{m},k)$ là vành Noether địa phương với ideal tối đại $\mathfrak{m}$, $M$ là $R-$module hữu hạn sinh. Khi đó, bậc của $\mathfrak{m}$ trên $M$ được gọi là *độ sâu* của $M$, ký hiệu $\text{depth}M$.

</div>

Vì $M$ hữu hạn sinh và $R$ là vành Noether địa phương, do đó $\mathfrak{m}M\neq M$, hay độ sâu của $M$ luôn hữu hạn. Áp dụng Định lý Rees, ta có định lý sau.

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m},k)$ là vành Noether địa phương, $M$ là $R-$module hữu hạn sinh khác $0$. Khi đó

$$\text{depth} _ R(M)=\min\left\lbrace n\mid\text{Ext}^n _ R(k,M)\neq0\right\rbrace .$$

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành Noether, $I\subseteq R$ là một ideal và $0\to U\to M\to N\to 0$ là một dãy khớp các $R-$module. Khi đó

$$\begin{aligned}
&\text{grade}(I,M)\geq\min\lbrace \text{grade}(I,U),\text{grade}(I,N)\rbrace ,\cr 
&\text{grade}(I,U)\geq\min\lbrace \text{grade}(I,M),\text{grade}(I,N)+1\rbrace ,\cr 
&\text{grade}(I,N)\geq\min\lbrace \text{grade}(I,U)-1,\text{grade}(I,M)\rbrace .
\end{aligned}$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Áp dụng hàm tử $\text{Hom}(I,-)$ vào dãy khớp ngắn, ta thu được dãy khớp dài

$$\cdots\text{Ext}^i _ R(I,U)\to\text{Ext}^i _ R(I,M)\to\text{Ext}^i _ R(I,N)\to\text{Ext}^{i+1} _ R(I,U)\to\cdots$$

Giả sử $\text{grade}(I,M)=n$, và $n\lt  \min\lbrace \text{grade}(I,U),\text{grade}(I,N)\rbrace $, tức $\text{Ext}^n _ R(I,U)=\text{Ext}^i _ R(I,N)=0$, điều này kéo theo $\text{Ext}^n _ R(I,M)=0$, mâu thuẫn với giả thiết. Vậy 

$$\text{grade}(I,M)\geq\min\lbrace \text{grade}(I,U),\text{grade}(I,N)\rbrace .$$

Tương tự ta chứng minh dược 2 bất đẳng thức phía dưới.

</details>

Mệnh đề sau cho ta đẳng thức xác định bậc của ideal $I$ trên $M$ qua địa phương hóa.

<div class="env env-proposition" markdown="1">

Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh và $I$ là ideal của $R$ sao cho $IM\neq M$. Khi đó

$$\text{grade}(I,M)=\inf\lbrace \text{depth} _ {R _ \mathfrak{p}}M _ \mathfrak{p}\mid\mathfrak{p}\in\text{V}(I)\rbrace .$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Với mỗi $\mathfrak{p}\in\text{V}(I)$, nếu $\mathfrak{p}\notin\text{Supp} _ R(M)$, khi đó $M _ \mathfrak{p}=0$, điều này kéo theo $\text{depth}M _ \mathfrak{p}=\infty$, do đó 

$$\text{grade}(I,M)\leq\text{grade}(\mathfrak{p},M)\leq\text{depth}M _ \mathfrak{p}.$$

Ta xét trường hợp $\mathfrak{p}\in\text{V}(I)\cap\text{Supp}M$, vì dãy chính quy bảo toàn qua địa phương hóa nên 

$$\text{grade}(I,M)\leq\text{grade}(\mathfrak{p},M)\leq\text{depth}M _ \mathfrak{p}.$$

Vậy 

$$\text{grade}(I,M)\leq\inf\lbrace \text{depth} _ {R _ \mathfrak{p}}M _ \mathfrak{p}\mid\mathfrak{p}\in\text{V}(I)\rbrace .$$

Ngược lại, xét $\underline{x}=x _ 1,...,x _ n$ là $M-$dãy tối đại trong $I$, tức $\text{Hom}(R/I,M/\underline{x}M)\neq0$, hay tồn tại $\mathfrak{p}\in\text{Ass}(M/\underline{x}M)$ sao cho $I\subseteq\mathfrak{p}$. Địa phương hóa tại $\mathfrak{p}$, khi đó $\mathfrak{p}R _ \mathfrak{p}\in\text{Ass} _ {R _ \mathfrak{p}}((M/\underline{x}M) _ \mathfrak{p})$. Vì $(M/\underline{x}M) _ \mathfrak{p}\cong M _ \mathfrak{p}/\underline{x}M _ \mathfrak{p}$, do đó $\mathfrak{p}R _ \mathfrak{p}\in\text{Ass} _ {R _ \mathfrak{p}}M _ \mathfrak{p}/\underline{x}M _ \mathfrak{p}$, tức $I$ chỉ chứa các phần tử là ước của không của $M _ \mathfrak{p}/\underline{x}M _ \mathfrak{p}$. Điều này kéo theo $\underline{x}$ là $M _ \mathfrak{p}-$dãy tối đại, hay 

$$n\geq\text{depth}M _ \mathfrak{p}\geq\inf\lbrace \text{depth} _ {R _ \mathfrak{p}}M _ \mathfrak{p}\mid\mathfrak{p}\in\text{V}(I)\rbrace .$$

Mệnh đề được chứng minh.

</details>

Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh và $I,J$ là các ideal của $R$ sao cho $IM\neq M,JM\neq M$, vì $\text{V}(I)=\text{V}(\sqrt{I})$ và $\text{V}(I\cap J)=V(I)\cup V(J)$, ta thu được hệ quả trực tiếp sau.

<div class="env env-corollary" markdown="1">

Cho $R$ là vành Noether, $M$ là $R-$module hữu hạn sinh và $I,J$ là các ideal của $R$ sao cho $IM\neq M,JM\neq M$. Khi đó

1. $\text{grade}(I,M)=\text{grade}(\sqrt{I},M).$
2. $\text{grade}(I\cap J,M)=\min\left\lbrace \text{grade}(I,M),\text{grade}(J,M)\right\rbrace $.

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành Noether, $I$ là ideal của $R$ và $M$ là $R-$module hữu hạn sinh thỏa mãn $IM\neq M$. Khi đó nếu $\underline{x}=x _ 1,...,x _ n$ là $M-$dãy trong $I$, khi đó

$$\text{grade}(I/(\underline{x}),M/\underline{x}M)=\text{grade}(I,M/\underline{x}M)=\text{grade}M-n.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Rõ ràng $IM=M\Leftrightarrow\dfrac{I}{(\underline{x})}\dfrac{M}{\underline{x}M}=\dfrac{M}{\underline{x}M}\Leftrightarrow I\dfrac{M}{\underline{x}M}=\dfrac{M}{\underline{x}M}$ và $I$ tác động lên $\dfrac{M}{\underline{x}M}$ tương đương $I/(\underline{x})$ tác động lên $\dfrac{M}{\underline{x}M}$, do đó hiển nhiên ta có

$$\text{grade}(I/(\underline{x}),M/\underline{x}M)=\text{grade}(I,M/\underline{x}M).$$

Bằng cách quy nạp theo $n$ và áp dụng Định lý Rees, ta có điều cần chứng minh.

</details>

## Độ sâu, chiều và mở rộng phẳng

Ta nhắc lại một kết quả quen thuộc sau.

<div class="env env-proposition" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M$ là $R-$module hữu hạn sinh và $x$ là phần tử chính quy của $M$, khi đó

$$\dim(M/xM)=\dim M-1.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Vì $x$ là phần tử chính quy của $M$ nên $x\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\text{Ass}(M)\supseteq\min\text{Supp}M$. Xét 

$$\mathfrak{p} _ 0\subsetneq\mathfrak{p} _ 1\subsetneq...\subsetneq\mathfrak{p} _ d$$

là dãy các ideal nguyên có độ dài lớn nhất trong $\text{Supp}(M/xM)=\text{V}(x)\cap\text{Supp}(M)$. Gọi $\mathfrak{q}$ là ideal trong $\min\text{Supp}M$ sao cho $\mathfrak{q}\subseteq\mathfrak{p} _ 0$. Vì $x\notin\mathfrak{q}$ nên $\mathfrak{q}\subsetneq\mathfrak{p} _ 0$, do đó 

$$\dim(M/xM)\leq\dim M-1.$$

Ngược lại, với mỗi $\mathfrak{q}\in\min\text{Supp}M$ thỏa mãn $\dim(R/\mathfrak{q})=\dim M$, vì $\mathfrak{q}\in\text{Ass}M$ và $x$ là phần tử $M-$chính quy nên $x\notin\mathfrak{q}$. Áp dụng Định lý Krull, khi đó 

$$\dim\dfrac{R}{(x)+\mathfrak{q}}\geq\dim\dfrac{R}{\mathfrak{q}}-1.$$

Lại có $\text{Supp}(M/xM)=\text{Supp}(M)\cap\text{V}(I)$, do đó mọi ideal $\mathfrak{p}\in\text{Supp}(M/xM)$ đều chứa $\mathfrak{q}$, tức

$$\dim(M/xM)\geq\dim(R/\mathfrak{q})-1=d-1.$$

</details>

<div class="env env-corollary" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M$ là $R-$module hữu hạn sinh và $\underline{x}=x _ 1,...,x _ n$ là $M-$dãy, khi đó

$$\dim(M/\underline{x}M)=\dim M-n.$$

</div>

Áp dụng hệ quả trên, ta có trực tiếp mệnh đề dưới đây.

<div class="env env-proposition" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $M\neq0$ là $R-$module hữu hạn sinh. Khi đó, mọi $M-$dãy đều là một phần của hệ tham số của $M$, tức $\text{depth}M\leq\dim M$.

</div>

<div class="env env-proposition" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $M\neq0$ là $R-$module hữu hạn sinh. Khi đó $\text{depth}M\leq\dim(R/\mathfrak{p})$ với mọi $\mathfrak{p}\in\text{Ass}(M)$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Ta chứng minh bằng quy nạp theo $n$. Mệnh đề là tầm thường với $n=0$. Với $n>0$, khi đó tồn tại $x\in\mathfrak{m}$ là phần tử $M-$chính quy. Với mỗi $\mathfrak{p}\in\text{Ass}M$, đặt

$$\Gamma=\lbrace mR\mid m\in M,(0: _ Rm)=\mathfrak{p}\rbrace .$$

Vì $\Gamma\neq0$, $R$ là vành Noether địa phương, tồn tại phần tử tối đại trong $\Gamma$, giả sử là $mR$. Ta chứng minh $\mathfrak{p}$ không chứa phần tử là ước của không trong $M/xM$. Thật vậy, giả sử $m\in xM$, tức tồn tại $m'\in M$ sao cho $m=xm'$. Điều này kéo theo $m'\mathfrak{p}=0$, hay $mR$ là module con thực sự của $m'R$, điều này mâu thuẫn với tính tối đại của $mR$. Vậy $\mathfrak{p}$ chỉ chứa các phần tử là ước của không của $M/xM$, hay tồn tại $\mathfrak{q}\in\text{Ass}(M/xM)$ sao cho $\mathfrak{p}\subseteq\mathfrak{q}$. Vì $x\notin\mathfrak{p}$ và $x\in\mathfrak{q}$, do đó $\mathfrak{p}\subsetneq\mathfrak{q}$. Điều này kéo theo

$$\dim\dfrac{R}{\mathfrak{p}}>\dim\dfrac{R}{\mathfrak{q}}\geq\text{depth}(M/xM)=\text{depth}M-1.$$

Mệnh đề được chứng minh.

</details>

Vì $\text{grade}(I)=\inf\lbrace \text{depth}R _ \mathfrak{p}\mid\mathfrak{p}\in\text{V}(I)\rbrace $ và $\text{height}(I)=\inf\lbrace \dim R _ \mathfrak{p}\mid\mathfrak{p}\in\text{V}(I)\rbrace $, áp dụng Mệnh đề trên, ta có hệ quả lập tức.

<div class="env env-corollary" markdown="1">

Cho $R$ là vành Noether và $I$ là ideal của $R$, khi đó $\text{grade}(I)\leq\text{height}(I)$.

</div>

<div class="env env-definition" markdown="1">

Cho $(R,\mathfrak{m},k)$ là vành Noether địa phương, $M\neq0$ là $R-$module hữu hạn sinh có độ sâu $t$. Số

$$r(M)=\dim _ k\text{Ext}^t _ R(k,M)$$

được gọi là *loại* của $M$.

</div>

Với $\underline{x}=x _ 1,...,x _ t$ là $M-$dãy, ta luôn có đẳng cấu $\text{Ext}^t _ R(k,M)\cong\text{Hom} _ R(k,M)=(0: _ M\mathfrak{m})=\text{Soc} _ R(M)$, điều này kéo theo

$$r(M)=\dim _ k\text{Ext}^t _ R(k,M)=\dim _ k\text{Soc} _ R(M).$$

Định lý sau cho ta công thức về độ sâu và loại của module qua mở rộng phẳng.

<div class="env env-theorem" markdown="1">

Cho $\varphi:(R,\mathfrak{m},k)\to(S,\mathfrak{n},l)$ là một đồng cấu các vành Noether địa phương. Giả sử $M$ là $R-$module hữu hạn sinh, $N$ là một $S-$module hữu hạn sinh và phẳng trên $R$. Khi đó

1. $\text{depth} _ S(M\otimes _ RN)=\text{depth} _ R(M)+\text{depth} _ S(N/\mathfrak{m}N)$.
2. $r _ S(M\otimes _ RN)=r _ R(M).r _ S(N/\mathfrak{m}N)$.

</div>
