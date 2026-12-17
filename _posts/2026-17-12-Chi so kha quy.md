---
title: "Chỉ số khả quy của ideal tham số: chặn và tiệm cận"
date: 2026-12-17
category: "Commutative Algebra"
tags: ["commutative algebra","Chỉ số khả quy","vành tích thớ"]
excerpt: "Vành tích thớ, định lý chẻ ra của Socle trong vành Cohen-Macaulay suy rộng và một số áp dụng cho vành tích thớ chiều 3."
featured: true
---

## Vành tích thớ

Cho $k$ là một trường, ký hiệu

$$A=k[[z,w,t]],\enspace B=k[[x,y,t]],\enspace D=k[[t]]$$

lần lượt là các vành chuỗi lũy thừa hình thức có chiều $3$, $3$ và $1$ (đều là vành chính quy và $D$ là vành định giá).
Ta xác định các đồng cấu $k-$đại số

$$\begin{aligned}
	&\pi _ A:A\to D,z\to0,w\to0,t\to t,\cr
	&\pi _ B:B\to D,x\to0,y\to0,t\to t.
\end{aligned}$$

Hạt nhân của các đồng cấu này lần lượt là $\text{ker}\pi _ A=(z,w)A$ và $\text{ker}\pi _ B=(x,y)B$.

<div class="env env-definition" markdown="1">

*Vành tích thớ* $R=A\times _ DB$ là vành con của vành $A\times B$ và được xác định bởi

$$R=\left\lbrace (a,b)\in A\times B\mid \pi _ A(a)=\pi _ B(b)\right\rbrace .$$

</div>

<div class="env env-remark" markdown="1">

1. Xét đồng cấu vành $\varphi:k[[x,y,z,w,t]]\to A\times _ DB$ xác định bởi

   $$\varphi(f(x,y,z,w,t))=(f(0,0,z,w,t),f(x,y,0,0,t)).$$

   Với mỗi $(a,b)\in R$, khi đó $\pi _ A(a)=a(0,0,t)=b(0,0,t)=\pi _ B(b)$. Đặt $f(x,y,z,w,t)=a+b-a(0,0,t)$, dễ dàng kiểm tra được

   $$\varphi(f(x,y,z,w,t))=(a,b).$$

   Mặt khác $\text{ker}\varphi=(xz,xw,yz,yw)=(x,y)\cap(z,w),$ điều này kéo theo

   $$R\cong \dfrac{k[[x,y,z,w,t]]}{(xz,xw,yz,yw)}$$

   là vành Nother địa phương, có chiều 3, ideal tối đại $\mathfrak{m}=(x,y,z,w,t)R$.
2. Tập ideal nguyên tố liên kết của $R$ là $\text{Ass}R=\lbrace (x,y)R,(z,w)R\rbrace $ và

   $$\begin{aligned}
   	&\dfrac{R}{(x,y)R}\cong\dfrac{k[[x,y,z,w,t]]}{(x,y)}\cong k[[z,w,t]]=A,\cr
   	&\dfrac{R}{(z,w)R}\cong\dfrac{k[[x,y,z,w,t]]}{(z,w)}\cong k[[x,y,t]]=B.
   \end{aligned}$$

3. Xét dãy khớp ngắn

   $$0\to R\xrightarrow{\Phi} A\oplus B\xrightarrow{\Psi}D\to0$$

   trong đó $\Phi:R\to A\oplus B,(a,b)\mapsto(a,b)$ và $\Psi:A\oplus B\to D,(a,b)\mapsto\pi _ A(a)-\pi _ B(b)$. Áp dụng hàm tử $H^i _ \mathfrak{m}(-)$ vào dãy khớp ngắn ta thu được dãy khớp dài

   $$\begin{aligned}
   	0\to H^0 _ \mathfrak{m}(R)\to H^0 _ \mathfrak{m}(A\oplus B)\to H^0 _ \mathfrak{m}(D)\to H^1 _ \mathfrak{m}(R)&\to H^1 _ \mathfrak{m}(A\oplus B)\cr&\to H^1 _ \mathfrak{m}(D) \to H^2 _ \mathfrak{m}(R)\to H^2 _ \mathfrak{m}(A\oplus B)\to\cdots
   \end{aligned}$$

   Vì $A,B$ là các vành chính quy chiều $3$, $D$ là vành chính quy chiều $1$, do đó

   $$H^0 _ \mathfrak{m}(A\oplus B)=H^1 _ \mathfrak{m}(A\oplus B)=H^2 _ \mathfrak{m}(A\oplus B)=0,\enspace H^0 _ \mathfrak{m}(D)=0.$$

   Điều này kéo theo $H^0 _ \mathfrak{m}(R)=H^1 _ \mathfrak{m}(R)=0,$ $H^2 _ \mathfrak{m}(R)\cong H^1 _ \mathfrak{m}(D)$. Lại có $\mathfrak{m}D=(t)$, từ phức Cech

   $$0\to k[[t]]\to k[[t]] _ t\to0$$

   ta được

   $$H^2 _ \mathfrak{m}(R)\cong H^1 _ \mathfrak{m}(D)=\dfrac{k[[t]] _ t}{k[[t]]}\cong t^{-1}k[t^{-1}].$$

4. Với mỗi $f\in(x,y,z,w)R$ thì $\overline{f}=0$ trong $D$, tức $(x,y,z,w)R\subseteq\text{Ann}(H^2 _ \mathfrak{m}(R))$. Ngược lại, với mỗi $f\notin(x,y,z,w)R$, khi đó $\overline{f}\neq0$ trong $D$, hay $\overline{f}=at^e$ với $e\geq0$, $a$ khả nghịch trong $k[[t]]$, và $\overline{f}.\overline{\dfrac{1}{t^{e+1}}}\neq0$, do đó $(x,y,z,w)R\supseteq\text{Ann}(H^2 _ \mathfrak{m}(R))$. Vậy

   $$\text{Ann}(H^2 _ \mathfrak{m}(R))=(x,y,z,w)R.$$

</div>

Cho $S$ là vành Noether địa phương chiều $d$ với ideal cực đại $\mathfrak{n}$, *quỹ tích không Cohen-Macaulay* của $S$ là tập

$$\text{nCM}(S)=\left\lbrace \mathfrak{p}\in\text{Spec}S\mid S _ \mathfrak{p}\enspace \text{không Cohen-Macaulay}\right\rbrace .$$

- **(a)** *Ideal linh hóa tử đối đồng điều địa phương phía dưới*: $\mathfrak{a}(S)=\prod\limits _ {i=0}^{d-1}\text{Ann} _ S(H^i _ \mathfrak{n}(S))$, căn của ideal này xác định quỹ tích không Cohen-Macaulay của $S$.
- **(b)** *Quan hệ tham số đều của iđêan linh hóa tử* được giới thiệu lần đầu bởi P.Schenzel và xác định bởi

  $$\mathfrak{b}(S)=\bigcap\limits _ {\underline{x},s\lt d}\text{Ann} _ S\left(\dfrac{(x _ 1,...,x _ s):x _ {s+1}}{(x _ 1,...,x _ s)}\right),$$

  trong đó $\underline{x}=x _ 1,...,x _ d$ chạy trên tất cả các hệ tham số của $S$. Schenzel đã chứng minh được bao hàm thức

  $$\mathfrak{a}(S)\subseteq\mathfrak{b}(S)\subseteq\bigcap\limits _ {i=0}^{d-1}\text{Ann} _ S(H^i _ \mathfrak{n}(S)),$$

  do đó $\sqrt{\mathfrak{a}(S)}=\sqrt{\mathfrak{b}(S)}$.

Áp dụng với vành tích thớ $A\times _ DB$ chiều $3$, khi đó

$$\mathfrak{a}(R)=\mathfrak{b}(R)=\text{Ann} _ R(H^0 _ \mathfrak{m}(R)).\text{Ann} _ R(H^1 _ \mathfrak{m}(R)).\text{Ann} _ R(H^2 _ \mathfrak{m}(R))=(x,y,z,w)R.$$

## Định lý chẻ ra của Socle trong vành Cohen-Macaulay suy rộng

Trong mục này, ta luôn xét $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d$, ký hiệu $\mathfrak{a}=\prod\limits _ {i=0}^{d-1}\text{Ann} _ S(H^i _ \mathfrak{n}(S))$ là ideal xác định quỹ tích không Cohen-Macaulay.

<div class="env env-lemma" markdown="1">

Cho $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d\geq1$. Với $x\in\mathfrak{a}$ và $y\in\mathfrak{n}$ sao cho $x$ và $xy$ là các phần tử $\mathfrak{n}-$lọc chính quy của $S$. Khi đó

1. Với mọi $0\leq i\lt d-1$, dãy khớp ngắn các đối đồng điều địa phương

   $$0\to H^i _ \mathfrak{n}(S)\to H^i _ \mathfrak{n}(S/(xy))\to H^{i+1} _ \mathfrak{n}(S)\to 0$$

   cảm sinh các dãy khớp ngắn và chẻ ra các socle

   $$0\to\text{Soc}(H^i _ \mathfrak{n}(S))\to\text{Soc}(H^i _ \mathfrak{n}(S/(xy)))\to\text{Soc}(H^{i+1} _ \mathfrak{n}(S))\to0.$$

2. Với $i=d-1$, dãy khớp ngắn các đối đồng điều địa phương

   $$0\to H^{d-1} _ \mathfrak{n}(S)\to H^{d-1} _ \mathfrak{n}(S/(xy))\to 0: _ {H^d _ \mathfrak{n}(S)}xy\to 0$$

   cảm sinh dãy khớp ngắn và chẻ ra các socle

   $$0\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S))\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S/(xy)))\to\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}xy)\to0.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Vì $x,xy$ là các phần tử $\mathfrak{n}-$lọc chính quy và nằm trong $\mathfrak{a}$, do đó $0: _ Sx=H^0 _ \mathfrak{n}(S)=0: _ Sxy$. Đặt $\overline{S}=S/H^0 _ \mathfrak{n}(S)$, xét dãy biểu đồ giao hoán

   $$
   \begin{CD}
   0 @>>> \overline{S} @>x>> S @>>> S/(x) @>>> 0\cr
   @. @VV\text{id}V @VVyV @VVV @.\cr
   0 @>>> \overline{S} @>xy>> S @>>> S/(xy) @>>> 0
   \end{CD}
   $$

   Tác động hàm tử $H^i _ \mathfrak{n}(-)$ vào dãy khớp trên, chú ý rằng với mỗi $0\leq i\lt d-1$ thì $H^{i+1} _ \mathfrak{n}(\overline{S})=H^{i+1} _ \mathfrak{n}(S)$ và $x,xy\in\mathfrak{a}$, ta được biểu đồ giao hoán

   $$
   \begin{CD}
   E^i _ x:\enspace 0 @>>> H^i _ \mathfrak{n}(S) @>>> H^i _ \mathfrak{n}(S/(x)) @>>> H^{i+1} _ \mathfrak{n}(S) @>>> 0\cr
   @. @VVyV @VVV @VV\text{id}V @.\cr
   E^i _ {xy}:\enspace 0 @>>> H^i _ \mathfrak{n}(S) @>>> H^i _ \mathfrak{n}(S/(xy)) @>>> H^{i+1} _ \mathfrak{n}(S) @>>> 0
   \end{CD}
   $$

   Ký hiệu $E^i _ x,E^i _ {xy}\in\text{Ext}^1 _ S(H^{i+1} _ \mathfrak{n}(S),H^{i} _ \mathfrak{n}(S))$ là các dãy khớp ngắn phía trên và dưới, khi đó

   $$E^i _ {xy}=yE^i _ x.$$

   Tác động hàm tử $\text{Hom}(k,-)$ vào biểu đồ giao hoán phía trên, ta được

   $$
   \begin{CD}
   0 @>>> \text{Soc}(H^i _ \mathfrak{n}(S)) @>>> \text{Soc}(H^i _ \mathfrak{n}(S/(x))) @>>> \text{Soc}(H^{i+1} _ \mathfrak{n}(S)) @>\delta>> \text{Ext}^1 _ S(k,H^i _ \mathfrak{n}(S)) @>>> \cdots\cr
   @. @VVyV @VVV @VV\text{id}V @VVyV @.\cr
   0 @>>> \text{Soc}(H^i _ \mathfrak{n}(S)) @>>> \text{Soc}(H^i _ \mathfrak{n}(S/(xy))) @>>> \text{Soc}(H^{i+1} _ \mathfrak{n}(S)) @>\psi>> \text{Ext}^1 _ S(k,H^i _ \mathfrak{n}(S)) @>>> \cdots
   \end{CD}
   $$

   Vì biểu đồ trên giao hoán nên $y\delta=\psi$. Lại có $y\in\mathfrak{n}$ nên $y\text{Ext}^1 _ S(k,H^i _ \mathfrak{n}(S))=0$, điều này kéo theo $\psi=0$, tức ta thu được dãy khớp ngắn các $k-$không gian vectơ

   $$0\to\text{Soc}(H^i _ \mathfrak{n}(S))\to\text{Soc}(H^i _ \mathfrak{n}(S/(xy)))\to\text{Soc}(H^{i+1} _ \mathfrak{n}(S))\to0.$$

   Cuối cùng, vì dãy trên là dãy khớp ngắn các $k-$không gian vectơ nên tính chẻ ra là hiển nhiên.

2. Xét tại $i=d-1$, ta có biểu đồ giao hoán

   $$
   \begin{CD}
   F^{d-1} _ x:\enspace 0 @>>> H^{d-1} _ \mathfrak{n}(S) @>>> H^{d-1} _ \mathfrak{n}(S/(x)) @>>> 0: _ {H^{d} _ \mathfrak{n}(S)}x @>>> 0\cr
   @. @VVyV @VVV @VViV @.\cr
   F^{d-1} _ {xy}:\enspace 0 @>>> H^{d-1} _ \mathfrak{n}(S) @>>> H^{d-1} _ \mathfrak{n}(S/(xy)) @>>> 0: _ {H^{d} _ \mathfrak{n}(S)}xy @>>> 0
   \end{CD}
   $$

   trong đó $i:0: _ {H^{d} _ \mathfrak{n}(S)}x\to 0: _ {H^{d} _ \mathfrak{n}(S)}xy$ là đơn cấu nhúng. Ta có

   $$\text{Soc}(H^d _ \mathfrak{n}(S))=\text{Hom}(S/\mathfrak{n},H^d _ \mathfrak{n}(S))=0: _ {H^{d} _ \mathfrak{n}(S)}\mathfrak{n}=(0: _ {0: _ {H^d _ \mathfrak{n}(S)}x}\mathfrak{n})=\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}x)$$

   Hoàn toàn tương tự[^1] ta được

   $$\text{Soc}(H^d _ \mathfrak{n}(S))=\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}x)=\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}xy).$$

   Tác động hàm tử $\text{Hom}(S/\mathfrak{n},-)$ vào biểu đồ giao hoán trên, ta được

   $$
   \begin{CD}
   0 @>>> \text{Soc}(H^{d-1} _ \mathfrak{n}(S)) @>>> \text{Soc}(H^{d-1} _ \mathfrak{n}(S/(x))) @>>> \text{Soc}(H^{d} _ \mathfrak{n}(S)) @>\delta>> \text{Ext}^1 _ S(k,H^{d-1} _ \mathfrak{n}(S)) @>>> \cdots\cr
   @. @VVyV @VVV @VV\text{id}V @VVyV @.\cr
   0 @>>> \text{Soc}(H^{d-1} _ \mathfrak{n}(S)) @>>> \text{Soc}(H^{d-1} _ \mathfrak{n}(S/(xy))) @>>> \text{Soc}(H^{d} _ \mathfrak{n}(S)) @>\psi>> \text{Ext}^1 _ S(k,H^{d-1} _ \mathfrak{n}(S)) @>>> \cdots
   \end{CD}
   $$

   Với $y\in\mathfrak{n}$ và biểu đồ giao hoán, ta được

   $$y\delta=\psi=0.$$

   Vậy ta có dãy khớp ngắn chẻ ra các $k-$không gian vectơ

   $$0\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S))\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S/(xy)))\to\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}xy)\to0.$$

</details>

<div class="env env-lemma" id="bdCQ" markdown="1">

Cho $(S,\mathfrak{n})$ là vành Noether địa phương, $I,J$ là các ideal của $S$, $\mathfrak{p} _ 1,...,\mathfrak{p} _ m$ là các ideal nguyên tố sao cho $IJ\not\subseteq\mathfrak{p} _ j$ với mọi $1\leq j\leq m$. Với mỗi $x\in IJ$ mà $x\notin\mathfrak{p} _ j\enspace \forall1\leq j\leq m$, tồn tại $a _ 1,...,a _ r\in I,b _ 1,...,b _ r\in J$ sao cho $x=a _ 1b _ 1+...+a _ rb _ r$ và $a _ ib _ i\notin\mathfrak{p} _ j\enspace \forall1\leq i\leq r,1\leq j\leq m$ và $a _ 1b _ 1+...+a _ kb _ k\notin\mathfrak{p} _ j\enspace \forall1\leq k\leq r,1\leq j\leq m$.

</div>

<div class="env env-theorem" id="maintheorem" markdown="1">

Cho $(S,\mathfrak{n})$ là vành Cohen-Macaulay suy rộng chiều $d$, $\mathfrak{a}$ là ideal không Cohen-Macaulay. Nếu $z\in\mathfrak{a}\mathfrak{n}$ là phần tử tham số của $S$, với mỗi $0\leq i\lt d-1$, ta có đẳng cấu các $k-$không gian vectơ

$$\text{Soc}(H^i _ \mathfrak{n}(S/z)) \cong\text{Soc}(H^i _ {\mathfrak{n}}(S)) \oplus\text{Soc}(H^{i+1} _ {\mathfrak{n}}(S))$$

và

$$\text{Soc}(H^{d-1} _ \mathfrak{n}(S/z)) \cong\text{Soc}(H^{d-1} _ {\mathfrak{n}}(S)) \oplus\text{Soc}(0: _ {H^d _ {\mathfrak{n}}(S)}z).$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Vì $S$ là vành Cohen-Macaulay suy rộng nên $\mathfrak{a}$ là ideal $\mathfrak{n}-$nguyên sơ, do đó $\sqrt{\mathfrak{a}\mathfrak{n}}=\mathfrak{n}\not\subseteq\mathfrak{p}\enspace \forall\mathfrak{p}\in\text{Assh}(S)$. Với $z\in\mathfrak{a}\mathfrak{n}$ là phần tử tham số, $z\notin\mathfrak{p}\enspace \forall\mathfrak{p}\in\text{Assh}(S)$. Áp dụng [Bổ đề](#bdCQ), tồn tại $a _ 1,...,a _ r\in\mathfrak{a},b _ 1,...,b _ r\in\mathfrak{n}$ sao cho

$$z=a _ 1b _ 1+a _ 2b _ 2+...+a _ rb _ r,$$

sao cho $a _ jb _ j\notin\mathfrak{p}\enspace \forall\mathfrak{p}\in\text{Assh}(S)$ và $z _ k=a _ 1b _ 1+...+a _ kb _ k$ là các phần tử tham số của $S$ với mọi $1\leq k\leq r$. Hơn nữa, ta có thể chọn $a _ j\in\mathfrak{a}$ là các phần tử tham số của $S$. Cuối cùng, vì $S$ là vành Cohen-Macaulay suy rộng nên $z,a _ jb _ j,z _ k$ là phần tử $\mathfrak{n}-$lọc chính quy với mọi $1\leq j,k\leq r$.

Vì $z$ thỏa mãn điều kiện $(\sharp )$ của Cường, Quý với $U=H^0 _ \mathfrak{n}(S)$, do đó với mỗi $0\leq i\lt d-1$, ký hiệu $E^i _ z\in\text{Ext}^1 _ S(H^{i+1} _ \mathfrak{n}(S),H^i _ \mathfrak{n}(S))$ là dãy khớp ngắn

$$0\to H^i _ \mathfrak{n}(S)\to H^i _ \mathfrak{n}(S/zS)\to H^{i+1} _ \mathfrak{n}(S)\to0.$$

Lại có $a _ jb _ j,z _ k$ là thỏa mãn điều kiện $(\sharp )$ với mọi $1\leq j,k\leq r$, do đó

$$E^i _ z=E^i _ {a _ 1b _ 1+a _ 2b _ 2+...+a _ rb _ r}=b _ 1E^i _ {a _ 1}+...+b _ rE^i _ {a _ r}.$$

Áp dụng hàm tử $\text{Hom} _ S(k,-)$ vào dãy khớp ngắn trên ta được

$$0\to\text{Soc}(H^i _ \mathfrak{n}(S))\to\text{Soc}(H^i _ \mathfrak{n}(S/zS))\to\text{Soc}(H^{i+1} _ \mathfrak{n}(S))\xrightarrow{\delta}\text{Ext}^1 _ S(k,H^i _ \mathfrak{n}(S))\to\cdots$$

trong đó $\delta:\text{Hom}(k,H^{i+1} _ \mathfrak{n}(S))\to\text{Ext}^1 _ S(k,H^i _ \mathfrak{n}(S))$ xác định bởi

$$\delta(f)=E^i _ zf=(b _ 1E^i _ {a _ 1}+...+b _ rE^i _ {a _ r})f=b _ 1(E^i _ {a _ 1}f)+...+b _ r(E^i _ {a _ r}f)=0$$

Vậy ta thu được dãy khớp ngắn chẻ ra

$$0\to\text{Soc}(H^i _ \mathfrak{n}(S))\to\text{Soc}(H^i _ \mathfrak{n}(S/zS))\to\text{Soc}(H^{i+1} _ \mathfrak{n}(S))\to0.$$

Với $i=d-1$, ta có dãy khớp

$$0\to H^{d-1} _ \mathfrak{n}(S)\to H^{d-1} _ \mathfrak{n}(S/zS)\to0: _ {H^d _ \mathfrak{n}(S)}z\to0.$$

Vì $z\in\mathfrak{a}\mathfrak{n}$ nên $\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}z)=\text{Soc}(H^d _ \mathfrak{n}(S))$. Hoàn toàn tương tự ta được dãy khớp ngắn chẻ ra

$$0\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S))\to\text{Soc}(H^{d-1} _ \mathfrak{n}(S/zS))\to\text{Soc}(0: _ {H^d _ \mathfrak{n}(S)}z)\to0.$$

</details>

<div class="env env-corollary" id="hqua1" markdown="1">

Cho $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d\geq1$. Giả sử $d=1$ hoặc $d=2$ với $\text{depth}S\geq1$, khi đó, với mọi hệ tham số $\mathfrak{q}=(q _ 1,...,q _ d)\subseteq\mathfrak{a}\mathfrak{n}$,

$$\text{ir}(\mathfrak{q})=\dim\text{Soc}(S/\mathfrak{q})=\sum\limits _ {i=0}^d\binom{d}{i}\dim\text{Soc}(H^i _ \mathfrak{n}(S)).$$

Tổng quát, công thức trên hoàn toàn đúng với $d\geq1$ và $q _ i\in\mathfrak{a}\left(S/(q _ 1,...,q _ {i-1})\right)\mathfrak{n}$ với mọi $1\leq i\leq d$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

- Với $d=1$, xét $\mathfrak{q}=q _ 1$ là phần tử tham số của $S$, ta được $S/q _ 1=H^0 _ \mathfrak{n}(S/q _ 1)$, áp dụng [Định lý](#maintheorem), ta có

  $$\text{Soc}(S/q _ 1)=\text{Soc}(H^0 _ \mathfrak{n}(S/q _ 1))\cong\text{Soc}(H^0 _ \mathfrak{n}(S))\oplus \text{Soc}(H^1 _ \mathfrak{n}(S)).$$

  Vậy

  $$\begin{aligned}
  	\text{ir}(\mathfrak{q})=\dim\text{Soc}(S/q _ 1)&=\dim\text{Soc}(H^0 _ \mathfrak{n}(S))+\dim \text{Soc}(H^1 _ \mathfrak{n}(S))\cr
  	&=\binom{1}{0}\dim\text{Soc}(H^0 _ \mathfrak{n}(S))+\binom{1}{1}\dim \text{Soc}(H^1 _ \mathfrak{n}(S)).
  \end{aligned}$$

- Với $d=2$, xét $\mathfrak{q}=(q _ 1,q _ 2)$ là hệ tham số của $S$, vì $\text{depth}S\geq1$ nên $H^0 _ \mathfrak{n}(S)=0$. Đặt $S _ 1=S/q _ 1$, từ dãy khớp

  $$0\to\dfrac{S}{H^0 _ \mathfrak{n}(S)}\xrightarrow{q _ 1}S\to S/q _ 1\to0$$

  ta thu được dãy khớp dài

  $$0\to H^0 _ \mathfrak{n}(S _ 1)\to H^1 _ \mathfrak{n}(S)\to\cdots$$

  Vậy ta thu được phép nhúng $H^0 _ \mathfrak{n}(S _ 1)\to H^1 _ \mathfrak{n}(S)$, hay

  $$\mathfrak{a}(S)S _ 1=\text{Ann} _ S(H^1 _ \mathfrak{n}(S))S _ 1\subseteq\text{Ann} _ {S _ 1}(H^0 _ \mathfrak{n}(S _ 1))=\mathfrak{a}(S _ 1).$$

  Ký hiệu $\overline{q _ 2}$ là ảnh của $q _ 2$ trong $S _ 1$, khi đó $\overline{q _ 2}\in(\mathfrak{a}\mathfrak{n})S _ 1\subseteq\mathfrak{a}(S _ 1)\mathfrak{n} _ {S _ 1}$, tức $\overline{q _ 2}$ là phần tử tham số của vành Cohen-Macaulay suy rộng chiều $1$ $S _ 1$, áp dụng kết quả với $d=1$ cho $S _ 1$, khi đó

  $$\text{ir} _ S(q _ 1,q _ 2)=\text{ir} _ {S _ 1}(\overline{q _ 2})=\dim\text{Soc}(H^0 _ {\mathfrak{n} _ {S _ 1}}(S _ 1))+\dim \text{Soc}(H^1 _ {\mathfrak{n} _ {S _ 1}}(S _ 1)).$$

  Cuối cùng, áp dụng [Định lý](#maintheorem), ta được

  $$\begin{aligned}
  &\text{Soc}(H^0 _ {\mathfrak{n} _ {S _ 1}}(S _ 1))=\text{Soc}(H^0 _ {\mathfrak{n}}(S/q _ 1))\cong \text{Soc}(H^0 _ \mathfrak{n}(S))\oplus\text{Soc}(H^1 _ \mathfrak{n}(S))=\text{Soc}(H^1 _ \mathfrak{n}(S)),\cr
  &\text{Soc}(H^1 _ {\mathfrak{n}}(S/q _ 1))\cong\text{Soc}(H^1 _ \mathfrak{n}(S))\oplus\text{Soc}(H^2 _ \mathfrak{n}(S)).
  \end{aligned}$$

  Vậy

  $$\text{ir}(\mathfrak{q})=\binom{2}{0}\dim\text{Soc}(H^0 _ \mathfrak{n}(S))+\binom{2}{1}\dim \text{Soc}(H^1 _ \mathfrak{n}(S))+\binom{2}{2}\dim\text{Soc}(H^2 _ \mathfrak{n}(S)).$$

- Ta chứng minh bằng quy nạp theo $d$. Trường hợp $d=1$ là hiển nhiên. Giả sử $d>1$ và mệnh đề đúng với $d-1$, tức nếu $S'$ là vành Cohen-Macaulay suy rộng chiều $d-1$ và $y _ 1,...,y _ {d-1}$ là hệ tham số thỏa mãn $y _ {j}\in\mathfrak{a}(S'/(y _ 1,...,y _ {j-1}))\mathfrak{n}$ với mọi $1\leq j\leq d-1$ thì

  $$\text{ir}(y _ 1,...,y _ {d-1})=\sum\limits _ {i=0}^{d-1}\binom{d-1}{i}\dim\text{Soc}(H^i _ \mathfrak{n}(S')).$$

  Xét $\mathfrak{q}=(q _ 1,...,q _ d)\subseteq\mathfrak{a}\mathfrak{n}$ là hệ tham số của $S$, từ giả thiết, khi đó $\overline{\mathfrak{q}}=(\overline{q _ 2},...,\overline{q _ d})\subseteq\mathfrak{a}(S _ 1)\mathfrak{n} _ {S _ 1}$ là hệ tham số của $S _ 1=S/q _ 1S$, áp dụng giả thiết quy nạp và [Định lý](#maintheorem) ta có điều cần chứng minh.

</details>

## Một số áp dụng cho vành tích thớ

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m})$ là vành tích thớ chiều 3 với $\mathfrak{a}(R)=(x,y,z,w)R$.

1. Nếu $\mathfrak{q}=(f _ 1,f _ 2,f _ 3)$ là ideal tham số của $R$ sao cho $f _ 3\notin\mathfrak{a}(R)$ và $f _ 1,f _ 2\in\mathfrak{a}(R).\mathfrak{m}$, khi đó

   $$\text{ir} _ R(\mathfrak{q})=\dim _ k\text{Soc}(R/\mathfrak{q})=4.$$

2. Với mọi ideal tham số $\mathfrak{q}\subseteq\mathfrak{m}^2$ của $R$ thì

   $$\text{ir} _ R(\mathfrak{q})=\dim _ k\text{Soc}(R/\mathfrak{q})=4.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Trước hết, vì $\text{Ass}(R)=\lbrace (x,y)R,(z,w)R\rbrace $ và $f _ 3\notin\mathfrak{a}(R)$ nên $f _ 3$ là phần tử chính quy của $R$. Mặt khác, vì $f _ 3\notin\mathfrak{a}(R)$ và $D\cong\dfrac{k[[x,y,z,w,t]]}{(x,y,z,w)}$ nên ảnh $\overline{f _ 3}$ của $f _ 3$ trong $D$ khác $0$, tức tồn tại $e\geq1$ và $u\in k[[t]]^{\ast}$ sao cho $\overline{f _ 3}=ut^e$.

   - Đặt $\overline{R}=R/(f _ 3)$ là vành chiều 2, $R/\mathfrak{q}=\overline{R}/(\overline{f _ 1},\overline{f _ 2})$ với $\overline{f _ 1},\overline{f _ 2}$ lần lượt là ảnh của $f _ 1,f _ 2$ trong $\overline{R}$. Ta chứng minh $\overline{R}$ là vành Cohen-Macaulay suy rộng. Thật vậy, với $f _ 3$ là phần tử $R-$chính quy, dãy khớp ngắn

     $$0\to R\xrightarrow{f _ 3}R\to\overline{R}=\dfrac{R}{(f _ 3)}\to0$$

     cảm sinh dãy khớp dài các đối đồng điều địa phương

     $$0\to H^0 _ \mathfrak{m}(R)\xrightarrow{f _ 3}H^0 _ \mathfrak{m}(R)\to H^0 _ \mathfrak{m}(\overline{R})\to H^1 _ \mathfrak{m}(R)\xrightarrow{f _ 3}H^1 _ \mathfrak{m}(R)\to H^1 _ \mathfrak{m}(\overline{R})\to\cdots$$

     Vì $H^0 _ \mathfrak{m}(R)=H^1 _ \mathfrak{m}(R)=0$ nên $H^0 _ \mathfrak{m}(\overline{R})=0$ và $H^1 _ \mathfrak{m}(\overline{R})\cong(0: _ {H^2 _ \mathfrak{m}(R)}f _ 3)$. Vì $H^2 _ \mathfrak{m}(R)\cong k[[t]] _ t/k[[t]]$ và $\overline{f _ 3}=ut^e$ nên

     $$H^1 _ \mathfrak{m}(\overline{R})\cong(0: _ {H^2 _ \mathfrak{m}(R)}f _ 3)\cong (0: _ {k[[t]] _ t/k[[t]]}ut^e)\cong \dfrac{k[[t]]}{t^ek[[t]]}\cong\bigoplus\limits _ {i=0}^{e-1}kt^i.$$

     Vậy $\ell(H^1 _ \mathfrak{m}(\overline{R}))=e\lt \infty$. Do đó $\overline{R}$ là vành Cohen-Macaulay suy rộng chiều $2$.

   - Vì $\mathfrak{a}(R)=\text{Ann} _ R(H^2 _ \mathfrak{m}(R))$ nên $\mathfrak{a}(R)\subseteq\text{Ann} _ R(H^1 _ \mathfrak{m}(\overline{R}))$, điều này kéo theo

     $$\mathfrak{a}(R)\overline{R}\subseteq\mathfrak{a}(\overline{R}).$$

     Vậy ảnh $\overline{f _ 1},\overline{f _ 2}$ của $f _ 1,f _ 2$ nằm trong $\mathfrak{a}(\overline{R})\mathfrak{m} _ {\overline{R}}$, áp dụng [Hệ quả](#hqua1) cho $\overline{R}$, ta được

     $$\text{ir} _ R(f _ 1,f _ 2,f _ 3)=\text{ir} _ {\overline{R}}(\overline{f _ 1},\overline{f _ 2})=\dim\text{Soc}(H^0 _ \mathfrak{m}(\overline{R}))+2\dim\text{Soc}(H^1 _ \mathfrak{m}(\overline{R}))+\dim\text{Soc}(H^2 _ \mathfrak{m}(\overline{R})).$$

     Ta có

     $$\text{Soc}(H^1 _ \mathfrak{m}(\overline{R}))=0: _ {H^1 _ \mathfrak{m}(\overline{R})}\mathfrak{m}=0: _ {\dfrac{k[[t]]}{t^ek[[t]]}}t=(t^{e-1})\Rightarrow\dim _ k\text{Soc}(H^1 _ \mathfrak{m}(\overline{R}))=1$$

     Từ dãy khớp

     $$0\to R\to A\oplus B\to D\to0$$

     và $H^i _ \mathfrak{m}(D)=0\enspace \forall i>1$ ta được

     $$H^3 _ \mathfrak{m}(R)\cong H^3 _ \mathfrak{m}(A\oplus B)\cong H^3 _ \mathfrak{m}(A)\oplus H^3 _ \mathfrak{m}(B)$$

     Lại từ

     $$\cdots\to H^2 _ \mathfrak{m}(R)\xrightarrow{f _ 3}H^2 _ \mathfrak{m}(R)\to H^2 _ \mathfrak{m}(\overline{R})\to H^3 _ \mathfrak{m}(R)\xrightarrow{f _ 3}H^3 _ \mathfrak{m}(R)\to\cdots$$

     và $f _ 3H^2 _ \mathfrak{m}(R)=H^2 _ \mathfrak{m}(R)$ ta được

     $$\begin{aligned}
     	&\text{Soc}(H^2 _ \mathfrak{m}(\overline{R}))\cong\text{Soc}(0: _ {H^3 _ \mathfrak{m}(R)}f _ 3)=(0: _ {H^3 _ \mathfrak{m}(R)}\mathfrak{m})=\text{Soc}(H^3 _ \mathfrak{m}(R))\cr
     	\Rightarrow&\dim _ k\text{Soc}(H^2 _ \mathfrak{m}(\overline{R}))=\dim _ k\text{Soc}(H^3 _ \mathfrak{m}(R))=\dim _ k\text{Soc}(H^3 _ \mathfrak{m}(A))+\dim _ k\text{Soc}(H^3 _ \mathfrak{m}(B))
     \end{aligned}$$

     Vì $A,B$ là các vành chính quy chiều 3, do đó $A,B$ là vành Gorenstein[^2], hay

     $$\dim _ k\text{Soc}(H^3 _ \mathfrak{m}(A))=\dim _ k\text{Soc}(H^3 _ \mathfrak{m}(B))=1\Rightarrow\dim _ k\text{Soc}(H^2 _ \mathfrak{m}(\overline{R}))=2.$$

   Vậy

   $$\text{ir} _ R(f _ 1,f _ 2,f _ 3)=\dim\text{Soc}(H^0 _ \mathfrak{m}(\overline{R}))+2\dim\text{Soc}(H^1 _ \mathfrak{m}(\overline{R}))+\dim\text{Soc}(H^2 _ \mathfrak{m}(\overline{R}))=4.$$

2. Giả sử $\mathfrak{q}=(f _ 1,f _ 2,f _ 3)$ là ideal tham số của $R$ nằm trong $\mathfrak{m}^2$, ta chứng minh tồn tại $f' _ 1,f' _ 2,f' _ 3$ sao cho $f' _ 3\notin\mathfrak{a}(R), f' _ 1,f' _ 2\in\mathfrak{a}(R).\mathfrak{m}$ và $\mathfrak{q}=(f' _ 1,f' _ 2,f' _ 3)$.

   - Vì $\mathfrak{m}=\mathfrak{a}(R)+(t)R$ nên

     $$\mathfrak{m}^2=(\mathfrak{a}(R)+(t)R)^2=\mathfrak{a}(R)^2+\mathfrak{a}(R)(t)R+(t^2)R=\mathfrak{a}(R).\mathfrak{m}+(t^2)R.$$

     Điều này kéo theo $\mathfrak{a}(R).\mathfrak{m}\subseteq\mathfrak{m}^2\cap\mathfrak{a}(R)$. Ngược lại, với mỗi $f\in\mathfrak{m}^2\cap\mathfrak{a}(R)$, tồn tại $g\in\mathfrak{a}(R)\mathfrak{m},c\in R$ sao cho $f=g+ct^2\Rightarrow ct^2=f-g\in\mathfrak{a}(R)=\text{ker}\pi _ D$, trong đó $\pi _ D:R\to D$ là toàn cấu tự nhiên. Do đó $\pi _ D(ct^2)=\pi _ D(c)t^2=0\Rightarrow\pi _ D(c)=0$, hay $ct^2\in\mathfrak{a}(R)\mathfrak{m}$. Do đó $f\in\mathfrak{a}(R)\mathfrak{m}$, tức $\mathfrak{a}(R).\mathfrak{m}=\mathfrak{m}^2\cap\mathfrak{a}(R)$.

   - Vì $\mathfrak{q}$ là ideal $\mathfrak{m}-$nguyên sơ nên $\pi _ D(\mathfrak{q})\neq0$ trong $D$ (nếu $\pi _ D(\mathfrak{q})=0$ thì $\pi _ D(\sqrt{\mathfrak{q}})=0$, hay $\sqrt{\mathfrak{q}}\subseteq\mathfrak{a}(R)$). Lại từ $D$ là vành định giá và $\mathfrak{q}\subseteq\mathfrak{m}^2$ nên tồn tại $e\geq2$ sao cho $\pi _ D(\mathfrak{q})=(t^e)$. Chọn $f _ 3'\in\mathfrak{q}$ sao cho $\pi _ D(f _ 3')=t^e$, rõ ràng $f _ 3'\notin\mathfrak{a}(R)$ và $f _ 3'\notin\mathfrak{q}\mathfrak{m}$ vì $\pi _ D(\mathfrak{q}\mathfrak{m})=(t^{e+1})$. Vì $\dim _ k(\mathfrak{q}/\mathfrak{q}\mathfrak{m})=\mu(\mathfrak{q})=3$ nên tồn tại $g _ 1,g _ 2\in\mathfrak{q}$ để $\mathfrak{q}=(g _ 1,g _ 2,f _ 3')$. Vì $\pi _ D(g _ 1),\pi _ D(g _ 2)\in(t^e)$ nên tồn tại $a,b\in R$ sao cho $\pi _ D(g _ 1)=\pi _ D(af _ 3')$ và $\pi _ D(g _ 2)=\pi _ D(bf _ 3')$. Đặt $f _ 1'=g _ 1-af _ 3',f' _ 2=g _ 2-bf _ 3'$, khi đó $f _ 1',f _ 2'\in\mathfrak{a}(R)$. Lại có $f' _ 1,f' _ 2\in\mathfrak{q}\subseteq\mathfrak{m}^2$ nên $f' _ 1,f' _ 2\in\mathfrak{a}(R)\mathfrak{m}$. Cuối cùng, rõ ràng $\mathfrak{q}=(f' _ 1,f' _ 2,f' _ 3)$, áp dụng kết quả trên ta được $\text{ir} _ R(\mathfrak{q})=4$.

</details>

<div class="env env-example" markdown="1">

Xét ideal tham số $\mathfrak{q}=(x^2+z^2,y^2+w^2,t)R$. Trước hết, rõ ràng $t\notin\mathfrak{a}(R),x^2+z^2,y^2+w^2\in\mathfrak{a}(R).\mathfrak{m}$. Ta có

$$R/\mathfrak{q}\cong\dfrac{k[[x,y,z,w]]}{(x^2+z^2,y^2+w^2,xz,xw,yz,yw)}.$$

Vậy $R/\mathfrak{q}$ có cơ sở là ảnh của $\lbrace 1,x,y,z,w,x^2,y^2,xy,zw\rbrace $. Ta có

$$\text{Soc}(R/\mathfrak{q})=0: _ {R/\mathfrak{q}}\mathfrak{m}=(x^2,y^2,xy,zw)$$

Điều này kéo theo $\text{ir} _ R(\mathfrak{q})=\dim\text{Soc}(R/\mathfrak{q})=4$.

</div>

<div class="env env-example" markdown="1">

Xét ideal tham số $\mathfrak{q}=(x+z,y+w,t)R$, rõ ràng không có phần tử sinh nào nằm trong $\mathfrak{a}(R)\mathfrak{m}$.

$$R/\mathfrak{q}\cong\dfrac{k[[x,y,z,w,t]]}{(x+z,y+w,t,xz,xw,yz,yw)}\cong\dfrac{k[[x,y]]}{(x^2,y^2,xy)}$$

Điều này kéo theo $R/\mathfrak{q}$ sinh bởi ảnh của $\lbrace 1,x,y\rbrace $, do đó

$$\text{Soc}(R/\mathfrak{q})=0: _ {R/\mathfrak{q}}\mathfrak{m}=(x,y).$$

Vậy $\text{ir} _ R(\mathfrak{q})=\dim\text{Soc}(R/\mathfrak{q})=2$.

</div>

[^1]: Với mỗi $a\in\text{Soc}(0: _ {H^{d} _ \mathfrak{n}(S)}x)$, ta có $a\in H^{d} _ \mathfrak{n}(S)$ và $a\mathfrak{n}=0$, do đó $a\in\text{Soc}(H^d _ \mathfrak{n}(S))$. Ngược lại, với mỗi $a\in H^{d} _ \mathfrak{n}(S)$ sao cho $a\mathfrak{n}=0$, vì $x\in\mathfrak{n}$ nên $ax=0$, tức $a\in0: _ {H^{d} _ \mathfrak{n}(S)}x$. Vậy $\text{Soc}(H^d _ \mathfrak{n}(S))=\text{Soc}(0: _ {H^{d} _ \mathfrak{n}(S)}x)$.

[^2]: Trong vành Gorenstein (luôn Cohen-Macaulay), với mọi ideal tham số $\mathfrak{q}$ ta có $\text{ir} _ R(\mathfrak{q})=\text{type}(R)=\dim _ k\text{Soc}(H^d _ \mathfrak{m}(R))=1$.
