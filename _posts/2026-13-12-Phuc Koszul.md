---
title: "Phức Koszul"
date: 2026-12-26
category: "Lý thuyết Đại số giao hoán"
tags: ["commutative algebra","Phức Koszul"]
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
(d^{(n-1)} _ f\circ d^{(n)} _ f)(x _ 1\wedge...\wedge x _ n)&=\sum\limits _ {i=1}^n(-1)^{i+1}f(x _ i)d^{(n-1)} _ f(x _ 1\wedge\cdots\wedge\hat{x _ i}\wedge\cdots\wedge x _ n)\cr 
&=\sum _ {1\le i\lt j\le n}
\left[(-1)^{i+j+1}f(x _ i)f(x _ j)
+(-1)^{i+j+2}f(x _ j)f(x _ i)\right]
x _ 1\wedge\cdots\widehat{x _ i}
\cdots\widehat{x _ j}\cdots\wedge x _ n\cr 
&=0.
\end{aligned}$$

và

$$\begin{aligned}
&d^{(n+m)} _ f(x _ 1\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge y _ m)\cr 
=&\sum\limits _ {i=1}(-1)^{i+1}f(x _ i)x _ 1\wedge\cdots\wedge\hat{x _ i}\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge y _ m+\sum\limits _ {j=1}(-1)^{j+1}f(y _ j)x _ 1\wedge\cdots\wedge x _ n\wedge y _ 1\wedge\cdots\wedge\hat{y _ j}\wedge\cdots\wedge y _ m\cr 
=&d^{ {(n)}} _ f(x _ 1\wedge\cdots\wedge x _ n)\wedge y _ 1\wedge\cdots\wedge y _ m+(-1)^{\deg x}\sum\limits _ {j=1}(-1)^{j+1}f(y _ j)y _ 1\wedge\cdots\wedge\hat{y _ j}\wedge\cdots\wedge y _ m\wedge x _ 1\wedge\cdots\wedge x _ n\cr 
=& d^{ {(n)}} _ f(x _ 1\wedge\cdots\wedge x _ n)\wedge y _ 1\wedge\cdots\wedge y _ m+(-1)^{\deg x}x _ 1\wedge\cdots\wedge x _ n\wedge d^{(m)} _ f(y _ 1\wedge\cdots\wedge y _ m)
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

   $$H _ n(f)=\dfrac{\text{Ker}d^{(n)} _ f}{\text{Im}d^{(n+1)} _ f}$$

   được gọi là *đồng điều Koszul thứ $n$ của $f$*.
2. Đồng điều 

   $$H _ n(f,M)=\dfrac{\text{Ker}d^{(n)} _ {f,M}}{\text{Im}d^{(n+1)} _ {f,M}}$$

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

$$H _ i(\underline{x},M)\to\text{Tor}^R _ i(R/I,M)\quad\text{và}\quad\text{Ext}^i _ R(R/I,M)\to H^i(\underline{x},M),$$

trong đó $H^i(\underline{x},M)$ là đối đồng điều bậc $i$ của $\text{Hom} _ R(K _ \bullet(\underline{x}),M)$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Với $L$ là module tự do với cơ sở $e _ 1,...,e _ n$ và $\underline{x}$ là dãy các phần tử trong $R$, xét

$$K _ \bullet(\underline{x}):0\to\bigwedge^nL\to\bigwedge^{n-1}L\to\cdots\to\bigwedge^2L\to L\to R\to0$$

là phức Koszul của $\underline{x}$. Lấy $F _ \bullet$ là một giải xạ ảnh của $R/I$, vì $\bigwedge^iL$ là các $R-$module tự do và $H^0(\underline{x})=R/\text{Im}(L\to R)=R/I$, do đó tồn tại một đồng cấu phức
$\varphi:K _ \bullet(\underline{x})\to F _ \bullet$

$$\begin{tikzcd}
\cdots \arrow[r] &\bigwedge^2L\arrow[r, "d^{(2)}"] \arrow[d, "\varphi _ 2"'] & L \arrow[r, "d^{(1)}"] \arrow[d, "\varphi _ 1"'] & R \arrow[r, "\varepsilon"] \arrow[d, "\varphi _ 0"'] & R/I \arrow[r] \arrow[d, "\operatorname{id} _ {R/I}"] & 0 \cr 
\cdots \arrow[r] & F _ 2 \arrow[r, "\partial _ 2"'] & F _ 1 \arrow[r, "\partial _ 1"'] & F _ 0 \arrow[r, "\eta"'] & R/I \arrow[r] & 0
\end{tikzcd}$$

là ánh xạ nâng của $R/I$. Tác động hàm tử $-\otimes _ RM$ vào biểu đồ trên, ta thu được biểu đồ giao hoán:

$$\begin{tikzcd}
\cdots \arrow[r] &\bigwedge^2L\otimes _ RM\arrow[r, "d^{(2)}\otimes _ RM"] \arrow[d, "\varphi _ 2\otimes _ RM"'] & L\otimes _ RM \arrow[r, "d^{(1)}\otimes _ RM"] \arrow[d, "\varphi _ 1\otimes _ RM"'] & M \arrow[r, "\varepsilon\otimes _ RM"] \arrow[d, "\varphi _ 0"'] & M/IM \arrow[r] \arrow[d, "\operatorname{id} _ {M/IM}"] & 0 \cr 
\cdots \arrow[r] & F _ 2\otimes _ RM \arrow[r, "\partial _ 2\otimes _ RM"'] & F _ 1\otimes _ RM \arrow[r, "\partial _ 1\otimes _ RM"'] & F _ 0\otimes _ RM \arrow[r, "\eta"'] & M/IM \arrow[r] & 0
\end{tikzcd}$$

Từ biểu đồ trên, ta thu được đồng cấu tự nhiên $H _ i(\underline{x},M)\to\text{Tor}^R _ i(R/I,M)$. Tương tự, tác động hàm tử $\text{Hom} _ R(-M)$ ta được điều phải chứng minh.

</details>
