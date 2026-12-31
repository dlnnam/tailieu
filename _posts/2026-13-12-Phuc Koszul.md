---
title: "Phức Koszul"
date: 2026-12-31
category: "Lý thuyết Đại số giao hoán"
tags: ["commutative algebra", "Koszul complex", "Regular sequence"]
excerpt: ""
featured: true
---

## Giới thiệu

Trong đại số giao hoán, việc nghiên cứu mối liên hệ giữa một ideal và một module thường được thực hiện thông qua các bất biến như độ sâu (depth), grade và các dãy chính quy. Đặc biệt, tính chính quy của một dãy phần tử đóng vai trò quan trọng trong việc tìm hiểu cấu trúc của module và các tính chất của ideal.

Một cách tiếp cận hữu hiệu để nghiên cứu những vấn đề này là sử dụng các công cụ của đại số đồng điều. Trong đó, phức Koszul là một công cụ cơ bản, gắn liền với một dãy các phần tử cho trước và cho phép khảo sát các quan hệ đại số giữa những phần tử đó. Thông qua đồng điều Koszul, ta có thể thu được những thông tin quan trọng về tính chính quy của dãy phần tử, độ sâu của module và cấu trúc của ideal đang xét.

## Đại số ngoài

Cho $R$ là một vành, $M$ là $R-$module, ký hiệu $M^{\otimes i}$ là tích tensor $i$ lần của $M$, tức $M^{\otimes i}=M\otimes\cdots\otimes M$ với mọi $i>0$, và đồng nhất $R$ với $i=0$. Xem $R$ là vành phân bậc tự nhiên, khi đó lũy thừa tensor xác định một $R-$module phân bậc

$$\bigotimes M=\bigoplus\limits _ {i=0}^\infty M^{\otimes i}.$$

Hơn nữa, $\otimes M$ có cấu trúc là một $R-$đại số kết hợp phân bậc, với phép nhân xác định bởi

$$M^{\otimes m}\times M^{\otimes n}\to M^{\otimes(m+n)},(x _ 1\otimes\cdots x _ m,y _ 1\otimes\cdots\otimes y _ n)\mapsto x _ 1\otimes\cdots x _ m\otimes y _ 1\otimes\cdots\otimes y _ n.$$

<div class="env env-definition" markdown="1">

*Đại số ngoài* của $M$, ký hiệu $\bigwedge M$, xác định là các lớp thặng dư của $R-$đại số

$$\bigwedge M=(\otimes M)/\Im$$

trong đó $\Im$ là ideal sinh bởi các phần tử bậc nhất $x\otimes x$, $x\in M$.

</div>

Vì $\Im$ sinh bởi các phần tử thuần nhất, do đó $\bigwedge M$ có cấu trúc là $R-$đại số phân bậc, tích trong $\bigwedge M$ được ký hiệu bởi $x\wedge y$ với $x,y$ là các phần tử thuần nhất bậc $\deg x,\deg y$. Chú ý rằng $\bigwedge M$ không có tính chất giao hoán, hơn nữa

$$x\wedge y=(-1)^{\deg x\deg y}y\wedge x\enspace \text{với mọi phần tử thuần nhất}\enspace x,y\in\bigwedge M$$

và 

$$x\wedge x=0\enspace \text{với mọi phần tử thuần nhất}\enspace x\in\bigwedge M.$$

<div class="env env-remark" markdown="1">

1. Với $x _ 1,...,x _ n$ là các phần tử của $M$, $\sigma$ là một hoán vị của $\lbrace 1,...,n\rbrace $, khi đó

   $$x _ {\sigma(1)}\wedge x _ {\sigma(2)}\wedge\cdots\wedge x _ {\sigma(n)}=\text{sign}(\sigma)x _ 1\wedge x _ 2\wedge\cdots\wedge x _ n,$$

   trong đó $\text{sign}(\sigma)$ là dấu của phép thế $\sigma$.
2. Thành phần phân bậc thứ $i$ của $\bigwedge M$ được ký hiệu bởi $\bigwedge^iM$ và được gọi là *lũy thừa ngoài thứ $i$* của $M$. Rõ ràng $\bigwedge^0M=R$ và $\bigwedge^1M=M$.
3. Giả sử $(x _ g) _ {g\in G}$ là hệ sinh của $M$, khi đó $\bigwedge^iM$ có hệ sinh là tích ngoài của $x _ I$ với $I\subseteq G$ thỏa mãn $\mid I\mid=i$. Hơn nữa, nếu $M$ sinh bởi $x _ 1,...,x _ n$ thì $\bigwedge^iM=0$ với mọi $i>n$.
4. Xét $F$ là một $R-$module tự do có cơ sở $e _ 1,...,e _ n$. Lũy thừa ngoài thứ $i$ của $F$ là một $R-$module sinh bởi các phần tử $e _ {j _ 1}\wedge e _ {j _ 2}\wedge\cdots\wedge e _ {j _ m}$ với $1\leq j _ 1\lt j _ 2\lt \cdots\lt j _ m\leq n$ và $\mid\lbrace j _ 1,...,j _ m\rbrace =i$. Hơn nữa, $\bigwedge^iF$ là $R-$module tự do có hạng $\binom{n}{i}$. Chú ý rằng phép nhân các phần tử cơ sở trên $\bigwedge F$ xác định bởi

   $$(e _ {j _ 1}\wedge e _ {j _ 2}\wedge\cdots\wedge e _ {j _ m})\wedge(e _ {t _ 1}\wedge e _ {t _ 2}\wedge\cdots\wedge e _ {t _ n})=e _ {j _ 1}\wedge e _ {j _ 2}\wedge\cdots\wedge e _ {j _ m}\wedge e _ {t _ 1}\wedge e _ {t _ 2}\wedge\cdots\wedge e _ {t _ n}$$

</div>

## Phức Koszul và đồng điều Koszul

Cho $R$ là một vành và $L$ là một $R-$module. Với $f:L\to R$ là một $R-$đồng cấu, ánh xạ $d^{(n)} _ f:\bigwedge^nL\to\bigwedge^{n-1}L$ xác định bởi

$$d^{(n)} _ f(x _ 1\wedge...\wedge x _ n)=\sum\limits _ {i=1}^n(-1)^{i+1}f(x _ i)x _ 1\wedge\cdots\wedge\hat{x _ i}\wedge\cdots\wedge x _ n,$$

trong đó $\hat{x _ i}$ là bỏ phần tử $x _ i$ ra tích ngoài, xác định một đồng cấu $R-$đồng cấu. Hơn nữa

$$\begin{aligned}
(d^{(n-1)} _ f\circ d^{(n)} _ f)(x _ 1\wedge...\wedge x _ n)&=\sum\limits _ {i=1}^n(-1)^{i+1}f(x _ i)d^{(n-1)} _ f(x _ 1\wedge\cdots\wedge\hat{x _ i}\wedge\cdots\wedge x _ n)\\ 
&=\sum _ {1\le i\lt j\le n}
\left[(-1)^{i+j+1}f(x _ i)f(x _ j)
+(-1)^{i+j+2}f(x _ j)f(x _ i)\right]
x _ 1\wedge\cdots\widehat{x _ i}
\cdots\widehat{x _ j}\cdots\wedge x _ n\\ 
&=0.
\end{aligned}$$

và

$$\begin{aligned}
&d^{(n+m)} _ f(x _ 1\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge y _ m)\\ 
=&\sum\limits _ {i=1}(-1)^{i+1}f(x _ i)x _ 1\wedge\cdots\wedge\hat{x _ i}\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge y _ m+\sum\limits _ {j=1}(-1)^{j+1}f(y _ j)x _ 1\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge\hat{y _ j}\wedge\cdots\wedge y _ m\\ 
=&d^{(n)} _ f(x _ 1\wedge\cdots\wedge x _ n)\wedge y _ 1\wedge\cdots\wedge y _ m+(-1)^{\deg x}\sum\limits _ {j=1}(-1)^{j+1}f(y _ j)y _ 1\wedge\cdots\wedge\hat{y _ j}\wedge\cdots\wedge y _ m\wedge x _ 1\wedge\cdots\wedge x _ n\\ 
=& d^{(n)} _ f(x _ 1\wedge\cdots\wedge x _ n)\wedge y _ 1\wedge\cdots\wedge y _ m+(-1)^{\deg x}x _ 1\wedge\cdots\wedge x _ n\wedge d^{(m)} _ f(y _ 1\wedge\cdots\wedge y _ m)
\end{aligned}$$

Vậy ta thu được phức

$$\cdots\to\bigwedge^nL\xrightarrow{d^{(n)} _ f}\bigwedge^{n-1}L\to\cdots\to\bigwedge^2L\xrightarrow{d^{(2)} _ f}L\xrightarrow{d^{(1)} _ f=f} R\to 0$$

<div class="env env-definition" markdown="1">

Phức 

$$K _ \bullet(f):\cdots\to\bigwedge^nL\xrightarrow{d^{(n)} _ f}\bigwedge^{n-1}L\to\cdots\to\bigwedge^2L\xrightarrow{d^{(2)} _ f}L\xrightarrow{d^{(1)} _ f=f} R\to 0$$

xác định trên được gọi là *phức Koszul của $f$*. 

</div>

Với $M$ là $R-$module, tác động hàm tử $-\otimes _ RM$ vào phức $K _ \bullet(f)$, ta thu được 

$$K _ \bullet(f)\otimes _ RM:\cdots\to\bigwedge^nL\otimes _ RM\to\cdots\to\bigwedge^2L\otimes _ RM\xrightarrow{d^{(2)} _ f}L\otimes _ RM\xrightarrow{f} M\to 0$$

là phức, và được gọi là *phức Koszul của $f$ với hệ số trên $M$*, và đồng cấu $d^{(n)} _ f\otimes _ RM$ được ký hiệu $d^{(n)} _ {f,M}$.

Vì $d^{(n-1)} _ f\circ d^{(n)} _ f$ nên $d^{(n)} _ {f,M}d^{(n-1)} _ {f,M}$, do đó ta có các khái niệm sau.

<div class="env env-definition" markdown="1">

Cho $K _ \bullet(f)$ là phức Koszul của $f$ và $K _ \bullet(f)\otimes _ RM$ là phức Koszul của $f$ với hệ số trên $M$, khi đó

1. Đồng điều 

   $$H _ n(f)=\dfrac{\operatorname{Ker}d^{(n)} _ f}{\operatorname{Im}d^{(n+1)} _ f}$$

   được gọi là *đồng điều Koszul thứ $n$ của $f$*.
2. Đồng điều 

   $$H _ n(f,M)=\dfrac{\operatorname{Ker}d^{(n)} _ {f,M}}{\operatorname{Im}d^{(n+1)} _ {f,M}}$$

   được gọi là *đồng điều Koszul thứ $n$ của $f$ với hệ số trên $M$*.

</div>

<div class="env env-remark" markdown="1">

Dễ dàng thấy được

$$H _ 0(f)=\dfrac{R}{f(L)}\quad\text{và}\quad H _ 0(f,M)=\dfrac{M}{f(L)\otimes _ RM}.$$

</div>

Cho $L _ 1,L _ 2$ là các $R-$module và $f _ 1:L _ 1\to R,f _ 2:L _ 2\to R$ là các $R-$đồng cấu. Khi đó $f _ 1$ và $f _ 2$ cảm sinh một đồng cấu $f:L _ 1\oplus L _ 2\to R$ xác định bởi

$$f(x,y)=f(x)+f(y).$$

<div class="env env-proposition" markdown="1">

Với các ký hiệu trên, ta có đẳng cấu giữa các phức Koszul

$$K _ \bullet(f _ 1)\otimes _ RK _ \bullet(f _ 2)\cong K _ \bullet(f).$$

</div>

## Phức Koszul của dãy phần tử

Cho $L$ là $R-$module tự do với cơ sở $e _ 1,...,e _ n$ và $\underline{x}=x _ 1,...,x _ n$ là dãy các phần tử trong $R$, từ Định lý xác định đồng cấu, tồn tại duy nhất $f:L\to R$ là đồng cấu xác định bởi $f(e _ i)=x _ i,i=1,\cdots,n$. Khi đó, ta ký hiệu $K _ \bullet(\underline{x})$ là phức $K _ \bullet(f)$.

<div class="env env-remark" markdown="1">

Vì $L$ là $R-$module tự do với cơ sở $e _ 1,...,e _ n$, do đó $L\cong R^n$. Điều này kéo theo

$$K _ \bullet(\underline{x})\cong K _ \bullet(x _ 1)\otimes\cdots\otimes K _ \bullet(x _ n).$$

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành và $\underline{x}=x _ 1,...,x _ n$ là dãy các phần tử trong $R$. Đặt $I=(x _ 1,...,x _ n)$, khi đó tồn tại các đồng cấu tự nhiên

$$H _ i(\underline{x},M)\to\operatorname{Tor}^R _ i(R/I,M)\quad\text{và}\quad\operatorname{Ext}^i _ R(R/I,M)\to H^i(\underline{x},M),$$

trong đó $H^i(\underline{x},M)$ là đối đồng điều bậc $i$ của $\operatorname{Hom} _ R(K _ \bullet(\underline{x}),M)$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Với $L$ là module tự do với cơ sở $e _ 1,...,e _ n$ và $\underline{x}$ là dãy các phần tử trong $R$, xét

$$K _ \bullet(\underline{x}):0\to\bigwedge^nL\to\bigwedge^{n-1}L\to\cdots\to\bigwedge^2L\to L\to R\to0$$

là phức Koszul của $\underline{x}$. Lấy $F _ \bullet$ là một giải xạ ảnh của $R/I$, vì $\bigwedge^iL$ là các $R-$module tự do và $H^0(\underline{x})=R/\operatorname{Im}(L\to R)=R/I$, do đó tồn tại một đồng cấu phức $\varphi:K _ \bullet(\underline{x})\to F _ \bullet$

$$
\begin{array}{ccccccccccc}
\cdots & \xrightarrow{\;} & \bigwedge^2 L & \xrightarrow{d^{(2)}} & L & \xrightarrow{d^{(1)}} & R & \xrightarrow{\varepsilon} & R/I & \xrightarrow{\;} & 0 \\
& & \downarrow \varphi_2 & & \downarrow \varphi_1 & & \downarrow \varphi_0 & & \downarrow \operatorname{id}_{R/I} & & \\
\cdots & \xrightarrow{\;} & F_2 & \xrightarrow{\partial_2} & F_1 & \xrightarrow{\partial_1} & F_0 & \xrightarrow{\eta} & R/I & \xrightarrow{\;} & 0
\end{array}
$$

là ánh xạ nâng của $R/I$. Tác động hàm tử $-\otimes _ RM$ vào biểu đồ trên, ta thu được biểu đồ giao hoán:

$$
\begin{array}{ccccccccccc}
\cdots & \xrightarrow{\;} & \bigwedge^2 L\otimes_R M & \xrightarrow{d^{(2)}\otimes_R M} & L\otimes_R M & \xrightarrow{d^{(1)}\otimes_R M} & M & \xrightarrow{\varepsilon\otimes_R M} & M/IM & \xrightarrow{\;} & 0 \\
& & \downarrow \varphi_2\otimes_R M & & \downarrow \varphi_1\otimes_R M & & \downarrow \varphi_0 & & \downarrow \operatorname{id}_{M/IM} & & \\
\cdots & \xrightarrow{\;} & F_2\otimes_R M & \xrightarrow{\partial_2\otimes_R M} & F_1\otimes_R M & \xrightarrow{\partial_1\otimes_R M} & F_0\otimes_R M & \xrightarrow{\eta} & M/IM & \xrightarrow{\;} & 0
\end{array}
$$

Từ biểu đồ trên, ta thu được đồng cấu tự nhiên $H _ i(\underline{x},M)\to\operatorname{Tor}^R _ i(R/I,M)$. Tương tự, tác động hàm tử $\operatorname{Hom} _ R(-,M)$ ta được điều phải chứng minh.

</details>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành, $\underline{x}=x _ 1,...,x _ n$ là dãy các phần tử trong $R$ và $0\to U\to M\to N\to 0$ là dãy khớp ngắn các $R-$module. Khi đó dãy

$$0\to K _ \bullet(\underline{x},U)\to K _ \bullet(\underline{x},M)\to K _ \bullet(\underline{x},N)$$

là dãy khớp ngắn các phức. Hơn nữa, ta có dãy khớp dài các đồng điều

$$\cdots\to H _ i(\underline{x},U)\to H _ i(\underline{x},M)\to H _ i(\underline{x},N)\to H _ {i-1}(\underline{x},U)\to\cdots$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Với $L$ là module tự do với cơ sở $e _ 1,...,e _ n$ và $\underline{x}$ là dãy các phần tử trong $R$, xét

$$K _ \bullet(\underline{x}):0\to\bigwedge^nL\to\bigwedge^{n-1}L\to\cdots\to\bigwedge^2L\to L\to R\to0$$

Vì $\bigwedge^iL$ là $R-$module tự do với mọi $i\geq0$, do đó $\bigwedge^iL$ là $R-$module phẳng, tác động hàm tử $\bigwedge^iL\otimes _ R-$ vào dãy khớp ta thu được các dãy khớp ngắn

$$0\to\bigwedge^iL\otimes _ RU\to\bigwedge^iL\otimes _ RM\to\bigwedge^iL\otimes _ RN\to 0$$

Ta xét biểu đồ

$$
\begin{array}{ccccccccc}
0 & \xrightarrow{\;} & \bigwedge^i L\otimes_R U & \xrightarrow{\mathrm{id}\otimes_R f} & \bigwedge^i L\otimes_R M & \xrightarrow{\mathrm{id}\otimes_R g} & \bigwedge^i L\otimes_R N & \xrightarrow{\;} & 0 \\
& & \downarrow d^{(n)}\otimes\mathrm{id} & & \downarrow d^{(n)}\otimes\mathrm{id} & & \downarrow d^{(n)}\otimes\mathrm{id} & & \\
0 & \xrightarrow{\;} & \bigwedge^{i-1}L\otimes_R U & \xrightarrow{\mathrm{id}\otimes_R f} & \bigwedge^{i-1}L\otimes_R M & \xrightarrow{\mathrm{id}\otimes_R g} & \bigwedge^{i-1}L\otimes_R N & \xrightarrow{\;} & 0
\end{array}
$$

Với $e _ 1\wedge\cdots\wedge e _ i\otimes u\in\bigwedge^iL\otimes _ RU$, ta có

$$
\begin{aligned}
& (d^{(i-1)}\otimes\mathrm{id})
\bigl((\mathrm{id}\otimes f)
(e_1\wedge\cdots\wedge e_i\otimes u)\bigr)
\\
&= (d^{(i-1)}\otimes\mathrm{id})
(e_1\wedge\cdots\wedge e_i\otimes f(u))
\\
&= d^{(i-1)}(e_1\wedge\cdots\wedge e_i)
\otimes f(u)
\\
&= (\mathrm{id}\otimes f)
\bigl((d^{(i-1)}\otimes\mathrm{id})
(e_1\wedge\cdots\wedge e_i\otimes u)\bigr).
\end{aligned}
$$

Vậy $(d^{(n)}\otimes\operatorname{id})(\operatorname{id}\otimes _ Rf)=(\operatorname{id}\otimes _ Rf)(d^{(n)}\otimes\operatorname{id})$, tương tự ta được $(d^{(n)}\otimes\operatorname{id})(\operatorname{id}\otimes _ Rg)=(\operatorname{id}\otimes _ Rg)(d^{(n)}\otimes\operatorname{id})$, tức biểu đồ trên giao hoán. Do đó ta có dãy khớp các phức

$$0\to K _ \bullet(\underline{x},U)\to K _ \bullet(\underline{x},M)\to K _ \bullet(\underline{x},N).$$

Hơn nữa, từ dãy khớp ngắn các phức, ta thu được dãy khớp dài các đồng điều

$$\cdots\to H _ i(\underline{x},U)\to H _ i(\underline{x},M)\to H _ i(\underline{x},N)\to H _ {i-1}(\underline{x},U)\to\cdots$$

</details>

<div class="env env-example" markdown="1">

Cho $R$ là một vành và $\underline{x}=x _ 1,x _ 2$ là dãy các phần tử trong $R$, $L=Re _ 1\oplus Re _ 2$ là một $R-$module tự do, $f:L\to R,e _ i\mapsto x _ i$ và $M$ là $R-$module. Ta có $\bigwedge^2L=R(e _ 1\wedge e _ 2),\bigwedge^1L=L$, do đó ta có phức Koszul của $\underline{x}$

$$0\to\bigwedge^2L\xrightarrow{d^{(2)}}L\xrightarrow{f}R\to0,$$

trong đó 

$$d^2(e _ 1\wedge e _ 2)=f(e _ 1)e _ 2-f(e _ 2)e _ 1=x _ 1e _ 2-x _ 2e _ 1.$$

Tác động hàm tử $-\otimes _ RM$ vào phức trên, ta thu được phức

$$0\to\bigwedge^2L\otimes _ RM\xrightarrow{d^{(2)}\otimes _ RM}L\otimes _ RM\xrightarrow{f}M\to0$$

Vì $L\cong R^2$ và $\bigwedge^2L\cong R$, do đó từ phức trên, ta thu được phức

$$0\to M\xrightarrow{d^{(2)}}M^2\xrightarrow{d^{(1)}}M\to 0,$$

trong đó $d^{(2)}(m)=(-x _ 2m,x _ 1m)$ và $d^{(1)}(m _ 1,m _ 2)=x _ 1m _ 1+x _ 2m _ 2$. Đặt $I=(x _ 1,x _ 2)$, khi đó

$$\begin{aligned}
&H _ 0(\underline{x},M)=\dfrac{\operatorname{Ker}(M\to 0)}{\operatorname{Im}d^{(1)}}=\dfrac{M}{\lbrace x _ 1m _ 1+x _ 2m _ 2\mid m _ 1,m _ 2\in M\rbrace }=\dfrac{M}{IM},\\ 
&H _ 1(\underline{x},M)=\dfrac{\operatorname{Ker}d^{(1)}}{\operatorname{Im}d _ 2}=\dfrac{\lbrace (m _ 1,m _ 2)\in M^2\mid x _ 1m _ 1+x _ 2m _ 2=0\rbrace }{\lbrace (-x _ 2m,x _ 1m)\in M^2\mid m\in M\rbrace },\\ 
&H _ 2(\underline{x},M)=\dfrac{\operatorname{Ker}d^{(2)}}{\operatorname{Im}(0,M)}=\operatorname{Ker}d^{(2)}=\lbrace m\in M\mid(-x _ 2m,x _ 1m)=(0,0)\rbrace .
\end{aligned}$$

- Với $a=x _ 1r _ 1+x _ 2r _ 2\in I$, rõ ràng $aH _ 0(\underline{x},M)=0$. Với mỗi $\overline{(m _ 1,m _ 2)}\in H _ 1(\underline{x},M)$, ta có

   $$a\overline{(m _ 1,m _ 2)}=\overline{(am _ 1,am _ 2)}$$

   Vì $(m _ 1,m _ 2)\in\operatorname{Ker}d^{(1)}$ nên $x _ 1m _ 1=-x _ 2m _ 2$. Do đó

   $$\begin{aligned}
   am _ 1&=r _ 1x _ 1m _ 1+r _ 2x _ 2m _ 1=-x _ 2r _ 1m _ 2+x _ 2r _ 2m _ 1=-x _ 2(r _ 1m _ 2-r _ 2m _ 1),\\ 
   am _ 2&=r _ 1x _ 1m _ 2+r _ 2x _ 2m _ 2=x _ 1r _ 1m _ 2-x _ 1r _ 2m _ 1=x _ 1(r _ 1m _ 2-r _ 2m _ 1).
   \end{aligned}$$

   Đặt $m=r _ 1m _ 2-r _ 2m _ 1\in M$, ta được

   $$(am _ 1,am _ 2)=(-x _ 2m,x _ 1m)=d^{(2)}(m)\in\operatorname{Im}d^{(2)},$$

   suy ra $a\overline{(m _ 1,m _ 2)}=0$. Vậy $aH _ 1(\underline{x},M)=0$. Cuối cùng, với $m\in H _ 2(\underline{x},M)$, ta có $x _ 1m=x _ 2m=0$, do đó

   $$am=r _ 1x _ 1m+r _ 2x _ 2m=0.$$

   Vậy $aH _ 2(\underline{x},M)=0$, điều này kéo theo $IH _ i(\underline{x},M)=0$ với mọi $i=1,2$.
- Nếu $\underline{x}=x _ 1,x _ 2$ là $M-$dãy, khi đó $(-x _ 2m,x _ 1m)=(0,0)$ kéo theo $m=0$, hay $H _ 2(\underline{x},M)=0$. Hơn nữa, từ 

   $$x _ 1m _ 1+x _ 2m _ 2=0\Rightarrow x _ 2m _ 2\in(x _ 1)M\Rightarrow m _ 2\in x _ 1M\Rightarrow m _ 1=-x _ 2m _ 1',m _ 2=x _ 1m _ 1'$$

   Do đó $H _ 1(\underline{x},M)=0$. Điều này kéo theo nếu $x _ 1,x _ 2$ là $M-$dãy thì $H _ i(\underline{x},M)=0$ với mọi $i=1,2$.

</div>

## Đồng điều Koszul và bậc

Trong mục này, ta xét $R$ là vành Noether, $I$ là ideal của $R$ sinh bởi dãy $\underline{x}=x _ 1,...,x _ n$ và $M$ là $R-$module hữu hạn sinh. Phức Koszul đóng vai trò quan trọng, là công cụ giúp đo bậc của $I$ trên $M$. 

<div class="env env-proposition" markdown="1">

Cho $R$ là vành và $I$ là ideal sinh bởi dãy $\underline{x}=x _ 1,...,x _ n$. Khi đó $IH _ i(\underline{x},M)=0$ với mọi $i$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Giả sử $L$ là $R-$module tự do với cơ sở $e _ 1,...,e _ n$ và $f:L\to R$ là $R-$đồng cấu xác định bởi $f(e _ i)=x _ i$. Phức Koszul của $\underline{x}$ với hệ số trên $M$ có dạng

$$K _ \bullet(f)\otimes _ RM:0\to\bigwedge^nL\otimes _ RM\to\cdots\to\bigwedge^2L\otimes _ RM\xrightarrow{d^{(2)} _ f}L\otimes _ RM\xrightarrow{f} M\to 0.$$

Xét $H _ i(\underline{x},M)=\dfrac{\operatorname{Ker}(d^{i}\otimes _ RM)}{\operatorname{Im}(d^{i+1}\otimes _ RM)}$, để chứng minh $IH _ i(\underline{x},M)=0$, ta chứng minh $x _ jH _ i(\underline{x},M)=0$ với mọi $j=1,...,n$. Thật vậy, với mỗi $\overline{z}=z+\operatorname{Im}(d^{i+1}\otimes _ RM)$ trong đó $z\in\operatorname{Ker}(d^{i}\otimes _ RM)\subseteq\bigwedge^iL\otimes _ RM$. Vì $z\otimes _ RM\in\bigwedge^iL\otimes _ RM$, do đó $e _ j\wedge z\in\bigwedge^{i+1}L$. Hơn nữa

$$\begin{aligned}
(d^{(i+1)}\otimes _ RM)((e _ j\wedge z)\otimes _ RM)&=d^{(i+1)}(e _ j\wedge z)\otimes _ Rm\\ 
&=(x _ jz-e _ jd^{(i)}(z))\otimes _ Rm=x _ j(z\otimes _ Rm)\in\operatorname{Im}(d^{i+1}\otimes _ RM).
\end{aligned}$$

Điều này kéo theo $x _ j(z\otimes _ Rm)=0$, hay $IH _ i(\underline{x},M)=0$ với mọi $I$.

</details>

Cho $R$ là một vành, $x\in R$ là một phần tử của $R$, ta có phức Koszul của $x$ dạng

$$0\to R\xrightarrow{f}R\to0$$

trong đó $f(r)=xr$. Giả sử 

$$C _ \bullet:\cdots\to C _ n\xrightarrow{d _ n}C _ {n-1}\to\cdots\to C _ 2\xrightarrow{d _ 2}C _ 1\xrightarrow{d _ 1}C _ 0\to0$$

là một phức. Xét tích $C _ \bullet\otimes K _ \bullet(\underline{x})$, với mỗi $n$, khi đó

$$(C _ \bullet\otimes K _ \bullet(\underline{x})) _ n=(C _ n\otimes R)\oplus(C _ {n-1}\otimes R)=C _ n\oplus C _ {n-1}.$$

Vậy với mỗi $n$, ta có dãy khớp ngắn

$$0\to C _ n\to C _ n\otimes C _ {n-1}\to C _ {n-1}\to0,$$

điều này kéo theo ta có dãy khớp các phức

$$0\to C _ \bullet\to(C _ \bullet\otimes K _ \bullet(x))\to C _ \bullet(-1)\to 0$$

Dãy khớp ngắn các phức cho ta dãy khớp dài các đồng điều

$$\cdots\to H _ i(C _ \bullet)\to H _ i(C _ \bullet\otimes K _ \bullet(x))\to H _ {i-1}(C _ \bullet)\xrightarrow{\pm x}H _ {i-1}(C _ \bullet)\to\cdots$$

Từ đó ta có mệnh đề sau.

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành, $x\in R$ là một phần tử của $R$ và $C _ \bullet$ là một phức. Khi đó, với mỗi $i$, ta có dãy khớp ngắn các đồng điều

$$0\to\dfrac{H _ i(C _ \bullet)}{xH _ i(C _ \bullet)}\to H _ i(C _ \bullet\otimes K _ \bullet(x))\to 0: _ {H _ {i-1}(C _ \bullet)}x\to 0.$$

</div>

<div class="env env-theorem" markdown="1">

Cho $R$ là vành Noether, $I$ là ideal sinh bởi $\underline{x}=x _ 1,...,x _ n$, $M\neq0$ là $R-$module thỏa mãn $IM\neq M$. Giả sử $k=\operatorname{grade}(I,M)$. Khi đó $H _ i(\underline{x},M)=0$ với mọi $i>n-k$ và 

$$H _ {n-k}(\underline{x},M)\cong\operatorname{Ext}^k _ R(R/I,M).$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Ta chứng minh định lý bằng quy nạp theo $k$. Với $k=0$, khi đó $H _ i(\underline{x},M)=0$ với mọi $i>n$ là tầm thường. Với $k>0$, gọi $y$ là phần tử $M-$chính quy, từ dãy khớp ngắn

$$0\to M\xrightarrow{y}M\to M/xM\to 0$$

ta có dãy khớp dài các đồng điều Koszul

$$\cdots H _ i(\underline{x},M)\to H _ i(\underline{x},M)\to H _ i(\underline{x},M/xM)\to H _ {i-1}(\underline{x},M)\xrightarrow{y} H _ {i-1}(\underline{x},M)\to\cdots$$

Vì $y\in I$ nên $yH _ i(\underline{x},M)=0$ với mọi $i$. Do đó với mỗi $i$, ta thu được dãy khớp ngắn

$$0\to H _ i(\underline{x},M)\to H _ i(\underline{x},M/xM)\to H _ {i-1}(\underline{x},M)\to 0.$$

Vì $\operatorname{grade}(I,M/yM)=\operatorname{grade}(I,M)-1$, áp dụng giả thiết quy nạp cho $M/yM$, ta được $H _ {n-k+1}(\underline{x},M/yM)=0$ với mọi $i>n-k+1$ và 

$$H _ {n-k+1}(\underline{x},M/yM)\cong\operatorname{Ext}^{k-1} _ R(R/I,M/yM).$$

Vậy $H _ i(\underline{x},M)=0$ với mọi $i>n-k$. Hơn nữa

$$H _ {n-k}(\underline{x},M)\cong H _ {n-k+1}(\underline{x},M/yM)\cong\operatorname{Ext}^{k-1} _ R(R/I,M/yM)\cong\operatorname{Ext}^k _ R(\underline{x},M).$$

</details>

<div class="env env-corollary" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M\neq 0$ và $\underline{x}=x _ 1,...,x _ n\in\mathfrak{m}$. Các phát biểu sau đây là tương đương nhau:

1. $\underline{x}$ là $M-$dãy;
2. $H _ i(\underline{x},M)=0$ với mọi $i\geq1$;
3. $H _ 1(\underline{x},M)=0$.

</div>
<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

$(1)\Rightarrow(2)$. Đặt $I=(x _ 1,...,x _ n)$, khi đó $\operatorname{grade}(I,M)\geq n$, áp dụng Định lý trên, ta được $H _ i(\underline{x},M)=0$ với mọi $i>0$.

$(2)\Rightarrow(3)$. Hiển nhiên.

$(3)\Rightarrow(1)$. Ta chứng minh mệnh đề bằng quy nạp theo $n$. Với $n=1$, xét $x$ là phần tử trong $\mathfrak{m}$, khi đó

   $$H _ 1(x,M)=(0: _ Mx)=0$$

   Điều này kéo theo $x$ là phần tử $M-$chính quy.

   Với $n>1$, giả sử mệnh đề đúng với $n-1$. Xét $\underline{x}=x _ 1,...,x _ n$ là $M-$dãy, đặt $\underline{x'}=x _ 1,...,x _ {n-1}$. Áp dụng Mệnh đề, $C _ \bullet$ là phức Koszul của $\underline{x'}$, ta có dãy khớp

   $$0\to\dfrac{H _ 1(\underline{x'},M)}{x _ nH _ 1(\underline{x'},M)}\to H _ 1(K _ \bullet(\underline{x'},M)\otimes K _ \bullet(x _ n))=H _ 1(\underline{x},M)\to 0: _ {H _ {0}(\underline{x'},M)}x _ n\to 0.$$

   Vì $H _ 1(\underline{x},M)=0$, khi đó $H _ 1(\underline{x'},M)=x _ nH _ 1(\underline{x'},M)$ và $x _ n$ là phần tử $M/\underline{x'}M$ chính quy. Vì $x _ n\in\mathfrak{m}$, áp dụng Bổ đề Nakayama, $H _ 1(\underline{x'},M)=0$. Áp dụng giả thiết quy nạp, $\underline{x'}$ là $M-$dãy. Vậy $\underline{x}$ là $M-$dãy.

</details>
## Phức Koszul và dãy lọc chính quy

Khái niệm dãy lọc chính quy được giới thiệu lần đầu tiên bởi N.T.Cường, N.V.Trung và P.Schenzel vào năm 1978, đây là khái niệm mở rộng cho dãy chính quy.

<div class="env env-definition" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M$ là $R-$module hữu hạn sinh. Phần tử $x\in R$ được gọi là phần tử *lọc chính quy* nếu $x\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\text{Ass}(M)\setminus\lbrace \mathfrak{m}\rbrace $. Dãy $\underline{x}=x _ 1,...,x _ n$ được gọi là *dãy lọc chính quy* nếu với mỗi $1\leq i\leq n$, $x _ i\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\text{Ass}(M/(x _ 1,...,x _ {i-1})M)\setminus\lbrace \mathfrak{m}\rbrace $.

</div>

Chú ý rằng $x$ là phần tử lọc chính quy tương đương với $\text{Supp}(0: _ Mx)\subseteq\lbrace \mathfrak{m}\rbrace $ hoặc $\ell(0: _ Mx)\lt \infty$.

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M\neq 0$ là $R-$module hữu hạn sinh và $\underline{x}=x _ 1,...,x _ n$ là dãy các phần tử trong $R$. Nếu $\underline{x}$ là dãy lọc chính quy thì $\ell(H _ i(\underline{x},M))\lt \infty$ với mọi $i\geq 0$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Ta chứng minh Định lý bằng quy nạp theo $n$. Với $n=1$, giả sử $x$ là phần tử $M-$lọc chính quy, ta cần chứng minh $\ell(H _ 1(x,M))\lt \infty$. Thật vậy, vì $H _ 1(x,M)=(0: _ Mx)$, do đó $\ell(H _ 1(x,M))\lt \infty$.

Với $n>1$, giả sử $\underline{x}=x _ 1,...,x _ n$ là dãy lọc chính quy của $M$. Đặt $\underline{x'}=x _ 1,...,x _ {n-1}$, với mỗi $i\geq 1$, ta có dãy khớp ngắn

$$0\to\dfrac{H _ i(\underline{x'},M)}{x _ nH _ i(\underline{x'},M)}\to H _ i(K _ \bullet(\underline{x'},M)\otimes K _ \bullet(x _ n))=H _ i(\underline{x},M)\to 0: _ {H _ {i-1}(\underline{x'},M)}x _ n\to 0.$$

Vì $\underline{x'}$ là dãy lọc chính quy của $M$ có độ dài $n-1$, áp dụng giả thiết quy nạp, ta được $\ell(H _ i(\underline{x},M))\lt \infty$ với mọi $i\geq1$. Hơn nữa, vì $x _ n$ là phần tử $M/(x _ 1,...,x _ {n-1})M-$lọc chính quy nên $0: _ {H _ 0(\underline{x'},M)}x _ n=(0:x _ n) _ {M/(x _ 1,...,x _ {n-1})M}$ có độ dài hữu hạn. Vậy $\ell(H _ i(\underline{x},M))\lt \infty$ với mọi $i\geq 0$. 

</details>

Định lý sau cho ta đặc trưng của dãy lọc chính quy với đồng điều Koszul.

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $M$ là $R-$module hữu hạn sinh và $\underline{x}=x _ 1,...,x _ n$ là dãy các phần tử trong $R$. Các phát biểu sau là tương đương:

1. $\underline{x}$ là dãy lọc chính quy của $M$;
2. $\ell(H _ i(x _ 1,...,x _ j;M))\lt \infty$ với mọi $i\geq 1$ và mọi $j=1,...,n$;
3. $\ell(H _ 1(x _ 1,...,x _ j;M))\lt \infty$ với mọi $j=1,...,n$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

$(1)\Rightarrow(2)$ Với mỗi $j=1,...,n$, vì $\underline{x}$ là dãy lọc chính quy của $M$ nên $x _ 1,...,x _ j$ cũng là dãy lọc chính quy của $M$, do đó $\ell(H _ i(x _ 1,...,x _ j;M))\lt \infty$ với mọi $i\geq 1$ và mọi $j=1,...,n$.

$(2)\Rightarrow(3)$ Điều này là hiển nhiên.

$(3)\Rightarrow(1)$ Để chứng minh $\underline{x}$ là dãy lọc chính quy, ta chứng minh $\ell(0: _ {M _ i}x _ i)\lt \infty$ với mọi $i=1,...,n$, trong đó $M _ i=\dfrac{M}{(x _ 1,...,x _ {i-1})M}$. Thật vậy, Đặt $\underline{x} _ i=x _ 1,...,x _ {i-1}$, từ dãy khớp ngắn

$$0\to\dfrac{H _ 1(\underline{x} _ i,M)}{x _ iH _ 1(\underline{x} _ i,M)}\to H _ 1(K _ \bullet(\underline{x} _ i,M)\otimes K _ \bullet(x _ n))=H _ 1(\underline{x} _ i,M)\to 0: _ {H _ {0}(\underline{x} _ i,M)}x _ i\to 0.$$

ta được  $\ell(H _ 1(\underline{x} _ i,M))\geq\ell(0: _ {H _ {0}(\underline{x} _ i,M)}x _ i)\lt \infty$. Mặt khác 
$0: _ {H _ {0}(\underline{x} _ i,M)}x _ i=0:{M/(x _ 1,...,x _ {i-1})M}x _ i$. Vậy $\underline{x}$ là dãy lọc chính quy của $M$.


</details>
