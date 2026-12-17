---
title: "Chỉ số khả quy của ideal tham số: chặn và tiệm cận"
date: 2026-12-17
category: "Commutative Algebra"
tags: ["commutative algebra","Chỉ số khả quy","vành tích thớ"]
excerpt: "Vành tích thớ, định lý chẻ ra của Socle trong vành Cohen-Macaulay suy rộng và một số áp dụng cho vành tích thớ chiều 3."
featured: false
---

## Vành tích thớ

Cho $k$ là một trường, ký hiệu

$$A=k[[z,w,t]],~B=k[[x,y,t]],~D=k[t]$$

lần lượt là các vành chuỗi lũy thừa hình thức có chiều $3$ và $1$ (đều là vành chính quy và $D$ là vành định giá).
Ta xác định các đồng cấu $k-$đại số

$$\begin{aligned}
	&\pi_A:A\to D,z\to0,w\to0,t\to t,\\
	&\pi_B:B\to D,x\to0,y\to0,t\to t.
\end{aligned}$$

Hạt nhân của các đồng cấu này lần lượt là $\text{ker}\pi_A=(z,w)A$ và $\text{ker}\pi_B=(x,t)B$.

<div class="env env-definition" markdown="1">

*Vành tích thớ* $R=A\times_DB$ là vành con của vành $A\times B$ và được xác định bởi

$$R=\left\{(a,b)\in A\times B\mid \pi_A(a)=\pi_B(b)\right\}.$$

</div>

<div class="env env-remark" markdown="1">

1. Xét đồng cấu vành $\varphi:k[x,y,z,w,t]\to A\times_DB$ xác định bởi
   $$\varphi(f(x,y,z,w,t))=(f(0,0,0,0,t),f(0,0,0,0,t)).$$
   Với mỗi $(a,b)\in R$, khi đó $\pi_A(a)=a(0,0,t)=b(0,0,t)=\pi_B(b)$. Đặt $f(x,y,z,w,t)=a+b-a(0,0,t)$, dễ dàng kiểm tra được
   $$\varphi(f(x,y,z,w,t))=(a,b).$$
   Mặt khác $\text{ker}\varphi=(xz,xw,yz,yw)=(x,y)\cap(z,w),$ điều này kéo theo
   $$R\cong \dfrac{k[x,y,z,w,t]}{(xz,xw,yz,yw)}$$
   là vành Nother địa phương, có chiều 3, ideal tối đại $\mathfrak{m}=(x,y,z,w,t)R$.
2. Tập ideal nguyên tố liên kết của $R$ là $\text{Ass}R=\{(x,y)R,(z,w)R\}$ và
   $$\begin{aligned}
   	&\dfrac{R}{(x,y)R}\cong\dfrac{{k[[x,y,z,w,t]]}/{(xz,xw,yz,yw)}}{{(x,y)}/{(xz,xw,yz,yw)}}\cong\dfrac{k[[x,y,z,w,t]]}{(x,y)}\cong k[[z,w,t]]=A,\\
   	&\dfrac{R}{(z,w)R}\cong\dfrac{{k[[x,y,z,w,t]]}/{(xz,xw,yz,yw)}}{{(z,w)}/{(xz,xw,yz,yw)}}\cong\dfrac{k[[x,y,z,w,t]]}{(z,w)}\cong k[[x,y,t]]=B.
   \end{aligned}$$
3. Xét dãy khớp ngắn
   $$0\to R\xrightarrow{\Phi} A\oplus B\xrightarrow{\Psi}D\to0$$
   trong đó $\Phi:R\to A\oplus B,r\mapsto(\pi_A(r),\pi_B(r))$ và $\Psi:A\oplus B\to D,(a,b)\mapsto\pi_A(a)-\pi_B(b)$. Áp dụng hàm tử $H^i_\mathfrak{m}(-)$ vào dãy khớp ngắn ta thu được dãy khớp dài
   $$\begin{aligned}
   	0\to H^0_\mathfrak{m}(R)\to H^0_\mathfrak{m}(A\oplus B)\to H^0_\mathfrak{m}(D)\to H^1_\mathfrak{m}(R)&\to H^1_\mathfrak{m}(A\oplus B)\\&\to H^1_\mathfrak{m}(D) \to H^2_\mathfrak{m}(R)\to H^2_\mathfrak{m}(A\oplus B)\to\cdots
   \end{aligned}$$
   Vì $A,B$ là các vành chính quy chiều $3$, $D$ là vành chính quy chiều $1$, do đó
   $$H^0_\mathfrak{m}(A\oplus B)=H^1_\mathfrak{m}(A\oplus B)=H^2_\mathfrak{m}(A\oplus B)=0,~H^0_\mathfrak{m}(D)=0.$$
   Điều này kéo theo $H^0_\mathfrak{m}(R)=H^1_\mathfrak{m}(R)=0,$ $H^2_\mathfrak{m}(R)\cong H^1_\mathfrak{m}(D)$. Lại có $\mathfrak{m}D=(t)$, từ phức Cech
   $$0\to k[[t]]\to k[[t]]_{(t)}\to0$$
   ta được
   $$H^2_\mathfrak{m}(R)\cong H^1_\mathfrak{m}(D)=\dfrac{k[[t]]_{(t)}}{k[[t]]}\cong k[t^{-1}].$$
4. Với mỗi $f\in(x,y,z,w)R$ thì $\overline{f}=0$ trong $D$, tức $(x,y,z,w)R\subseteq\text{Ann}(H^2_\mathfrak{m}(R))$. Ngược lại, với mỗi $f\notin(x,y,z,w)R$, khi đó $\overline{f}\neq0$ trong $D$, hay $\overline{f}=at^e$ với $e\geq0,a\in k[[t]]$, $\overline{f}.k[t^{-1}]\neq0$ vì $\overline{f}.\overline{\dfrac{1}{t^{e+1}}}\neq0$, do đó $(x,y,z,w)R\supseteq\text{Ann}(H^2_\mathfrak{m}(R))$. Vậy
   $$\text{Ann}(H^2_\mathfrak{m}(R))=(x,y,z,w)R.$$

</div>

Cho $S$ là vành Noether địa phương chiều $d$ với ideal cực đại $\mathfrak{n}$, *quỹ tích không Cohen-Macaulay* cùa $S$ là tập

$$\text{nCM}(S)=\left\{\mathfrak{p}\in\text{Spec}S\mid S_\mathfrak{p}~\text{không Cohen-Macaulay}\right\}.$$

- **(a)** *Ideal linh hóa tử đối đồng điều địa phương phía dưới*: $\mathfrak{a}(S)=\prod\limits_{i=0}^{d-1}\text{Ann}_S(H^i_\mathfrak{n}(S))$, căn của ideal này xác định quỹ tích không Cohen-Macaulay của $S$.
- **(b)** *Quan hệ tham số đều của iđêan linh hóa tử* được giới thiệu lần đầu bởi P.Schenzel và xác định bởi
  $$\mathfrak{b}(S)=\bigcup\limits_{\underline{x},s<d}\text{Ann}_S\left(\dfrac{(x_1,...,x_s):x_{s+1}}{(x_1,...,x_s)}\right),$$
  trong đó $\underline{x}=x_1,...,x_d$ chạy trên tất cả các hệ tham số của $S$. Schenzel đã chứng minh được bao hàm thức
  $$\mathfrak{a}(S)\subseteq\mathfrak{b}(S)\subseteq\bigcup\limits_{i=0}^{d-1}\text{Ann}_S(H^i_\mathfrak{n}(S)),$$
  do đó $\sqrt{\mathfrak{a}(S)}=\sqrt{\mathfrak{b}(S)}$.

Áp dụng với vành tích thớ $A\times_DB$ chiều $3$, khi đó

$$\mathfrak{a}(R)=\mathfrak{b}(R)=\text{Ann}_R(H^0_\mathfrak{m}(R)).\text{Ann}_R(H^1_\mathfrak{m}(R)).\text{Ann}_R(H^2_\mathfrak{m}(R))=(x,y,z,w)R.$$

## Định lý chẻ ra của Socle trong vành Cohen-Macaulay suy rộng

Trong mục này, ta luôn xét $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d$, ký hiệu $\mathfrak{a}=\prod\limits_{i=0}^{d-1}\text{Ann}_S(H^i_\mathfrak{n}(S))$ là ideal xác định quỹ tích không Cohen-Macaulay.

<div class="env env-lemma" markdown="1">

Cho $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d\geq1$. Với $x\in\mathfrak{a}$ và $y\in\mathfrak{n}$ sao cho $x$ và $xy$ là các phần tử $\mathfrak{n}-$lọc chính quy của $S$. Khi đó

1. Với mọi $0\leq i<d-1$, dãy khớp ngắn các đối đồng điều địa phương
   $$0\to H^i_\mathfrak{n}(S)\to H^i_\mathfrak{n}(S/(xy))\to H^{i+1}_\mathfrak{n}(S)\to 0$$
   cảm sinh các dãy khớp ngắn và chẻ ra các socle
   $$0\to\text{\rm Soc}(H^i_\mathfrak{n}(S))\to\text{\rm Soc}(H^i_\mathfrak{n}(S/(xy)))\to\text{\rm Soc}(H^{i+1}_\mathfrak{n}(S))\to0.$$
2. Với $i=d-1$, dãy dãy khớp ngắn các đối đồng điều địa phương
   $$0\to H^{d-1}_\mathfrak{n}(S)\to H^{d-1}_\mathfrak{n}(S/(xy))\to 0:_{H^d_\mathfrak{n}(S)}xy\to 0$$
   cảm sinh dãy khớp ngắn và chẻ ra các socle
   $$0\to\text{\rm Soc}(H^{d-1}_\mathfrak{n}(S))\to\text{\rm Soc}(H^{d-1}_\mathfrak{n}(S/(xy)))\to\text{\rm Soc}(0:_{H^d_\mathfrak{n}(S)}xy)\to0.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Vì $x,xy$ là các phần tử $\mathfrak{n}-$lọc chính quy và nằm trong $\mathfrak{a}$, do đó $0:_Sx=H^0_\mathfrak{n}(S)=0:_Sxy$. Đặt $\overline{S}=S/H^0_\mathfrak{n}(S)$, xét dãy biểu dồ giao hoán

   $$
   \begin{CD}
   0 @>>> \overline{S} @>x>> S @>>> S/(x) @>>> 0\\
   @. @VV\text{id}V @VVyV @VVV @.\\
   0 @>>> \overline{S} @>xy>> S @>>> S/(xy) @>>> 0
   \end{CD}
   $$

   Tác động hàm tử $H^i_\mathfrak{n}(-)$ vào dãy khớp trên, chú ý rằng với mỗi $0\leq i<d-1$ thì $H^{i+1}_\mathfrak{n}(\overline{S})=H^{i+1}_\mathfrak{n}(S)$ và $x,xy\in\mathfrak{a}$, ta được biểu đồ giao hoán

   $$
   \begin{CD}
   E^i_x:~0 @>>> H^i_\mathfrak{n}(S) @>>> H^i_\mathfrak{n}(S/(x)) @>>> H^{i+1}_\mathfrak{n}(S) @>>> 0\\
   @. @VVyV @VVV @VV\text{id}V @.\\
   E^i_{xy}:~0 @>>> H^i_\mathfrak{n}(S) @>>> H^i_\mathfrak{n}(S/(xy)) @>>> H^{i+1}_\mathfrak{n}(S) @>>> 0
   \end{CD}
   $$

   Ký hiệu $E^i_x,E^i_{xy}\in\text{Ext}(H^{i+1}_\mathfrak{n}(S),H^{i}_\mathfrak{n}(S))$ là các dãy khớp ngắn phía trên và dưới, khi đó

   $$E^i_{xy}=yE^i_x.$$

   Tác động hàm tử $\text{Hom}(k,-)$ vào biểu đồ giao hoán phía trên, ta được

   $$
   \begin{CD}
   0 @>>> \text{Soc}(H^i_\mathfrak{n}(S)) @>>> \text{Soc}(H^i_\mathfrak{n}(S/(x))) @>>> \text{Soc}(H^{i+1}_\mathfrak{n}(S)) @>\delta>> \text{Ext}^1_S(k,H^i_\mathfrak{n}(S)) @>>> \cdots\\
   @. @VVyV @VVV @VV\text{id}V @VVyV @.\\
   0 @>>> \text{Soc}(H^i_\mathfrak{n}(S)) @>>> \text{Soc}(H^i_\mathfrak{n}(S/(xy))) @>>> \text{Soc}(H^{i+1}_\mathfrak{n}(S)) @>\psi>> \text{Ext}^1_S(k,H^i_\mathfrak{n}(S)) @>>> \cdots
   \end{CD}
   $$

   Vì biểu đồ trên giao hoán nên $y\delta=\psi$. Lại có $y\in\mathfrak{n}$ nên $y\text{Ext}^1_S(k,H^i_\mathfrak{n}(S))=0$, điều này kéo theo $\psi=0$, tức ta thu được dãy khớp ngắn các $k-$không gian vectơ

   $$0\to\text{Soc}(H^i_\mathfrak{n}(S))\to\text{Soc}(H^i_\mathfrak{n}(S/(xy)))\to\text{Soc}(H^{i+1}_\mathfrak{n}(S))\to0.$$

   Cuối cùng, vì dãy trên là dãy khớp ngắn các $k-$không gian vectơ nên tính chẻ ra là hiển nhiên.

2. Xét tại $i=d$, ta có biểu đồ giao hoán

   $$
   \begin{CD}
   F^{d-1}_x:~0 @>>> H^{d-1}_\mathfrak{n}(S) @>>> H^{d-1}_\mathfrak{n}(S/(x)) @>>> 0:_{H^{d}_\mathfrak{n}(S)}x @>>> 0\\
   @. @VVyV @VVV @VViV @.\\
   F^{d-1}_{xy}:~0 @>>> H^{d-1}_\mathfrak{n}(S) @>>> H^{d-1}_\mathfrak{n}(S/(xy)) @>>> 0:_{H^{d}_\mathfrak{n}(S)}xy @>>> 0
   \end{CD}
   $$

   trong đó $i:0:_{H^{d}_\mathfrak{n}(S)}x\to 0:_{H^{d}_\mathfrak{n}(S)}xy$ là đơn cấu nhúng. Ta có

   $$\text{Soc}(H^d_\mathfrak{n}(S))=\text{Hom}(S/\mathfrak{n},H^d_\mathfrak{n}(S))=0:_{H^{d}_\mathfrak{n}(S)}\mathfrak{n}=(0:_{0:_{H^d_\mathfrak{n}(S)}x}\mathfrak{n})=\text{Soc}(0:_{H^d_\mathfrak{n}(S)}x)[^1]$$

   Hoàn toàn tương tự ta được

   $$\text{Soc}(H^d_\mathfrak{n}(S))=\text{Soc}(0:_{H^d_\mathfrak{n}(S)}x)=\text{Soc}(0:_{H^d_\mathfrak{n}(S)}xy).$$

   Tác động hàm tử $\text{Hom}(S/\mathfrak{n},-)$ vào biểu đồ giao hoán trên, ta được

   $$
   \begin{CD}
   0 @>>> \text{Soc}(H^{d-1}_\mathfrak{n}(S)) @>>> \text{Soc}(H^{d-1}_\mathfrak{n}(S/(x))) @>>> \text{Soc}(H^{d}_\mathfrak{n}(S)) @>\delta>> \text{Ext}^1_S(k,H^{d-1}_\mathfrak{n}(S)) @>>> \cdots\\
   @. @VVyV @VVV @VV\text{id}V @VVyV @.\\
   0 @>>> \text{Soc}(H^{d-1}_\mathfrak{n}(S)) @>>> \text{Soc}(H^{d-1}_\mathfrak{n}(S/(xy))) @>>> \text{Soc}(H^{d}_\mathfrak{n}(S)) @>\psi>> \text{Ext}^1_S(k,H^{d-1}_\mathfrak{n}(S)) @>>> \cdots
   \end{CD}
   $$

   Với $y\in\mathfrak{n}$ và biểu đồ giao hoán, ta được

   $$y\delta=\psi=0.$$

   Vậy ta có dãy khớp ngắn chẻ ra các $k-$không gian vectơ

   $$0\to\text{Soc}(H^{d-1}_\mathfrak{n}(S))\to\text{Soc}(H^{d-1}_\mathfrak{n}(S/(xy)))\to\text{Soc}(0:_{H^d_\mathfrak{n}(S)}xy)\to0.$$

</details>

<div class="env env-lemma" id="bdCQ" markdown="1">

Cho $(S,\mathfrak{n})$ là vành Noether địa phương, $I,J$ là các ideal của $S$, $\mathfrak{p}_1,...,\mathfrak{p}_m$ là các ideal nguyên tố sao cho $IJ\not\subseteq\mathfrak{p}_j$ với mọi $1\leq j\leq m$. Với mỗi $x\in IJ$ mà $x\notin\mathfrak{p}_j~\forall1\leq j\leq m$, tồn tại $a_1,...,a_r\in I,b_1,...,b_r\in J$ sao cho $x=a_1b_1+...+a_rb_r$ và $a_ib_i\notin\mathfrak{p}_j~\forall1\leq i\leq r,1\leq j\leq m$ và $a_1b_1+...+a_kb_k\notin\mathfrak{p}_j~\forall1\leq k\leq r,1\leq j\leq m$.

</div>

<div class="env env-theorem" id="maintheorem" markdown="1">

Cho $(S,\mathfrak{n})$ là vành Cohen-Macaulay suy rộng chiều $d$, $\mathfrak{a}$ là ideal không Cohen-Macaulay. Nếu $z\in\mathfrak{a}\mathfrak{n}$ là phần tử tham số của $S$, với mỗi $0\leq i<d-1$, ta có đẳng cấu các $k-$không gian vectơ

$$\text{\rm Soc}(H^i_\mathfrak{n}(S/z)) \cong\text{\rm Soc}(H^i_{\mathfrak{n}}(S)) \oplus\text{\rm  Soc}(H^{i+1}_{\mathfrak{n}}(S))$$

và

$$\text{\rm Soc}(H^{d-1}_\mathfrak{n}(S/z)) \cong\text{\rm Soc}(H^{d-1}_{\mathfrak{n}}(S)) \oplus\text{\rm Soc}(0:_{H^d_{\mathfrak{n}}(S)}z).$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Vì $S$ là vành Cohen-Macaulay suy rộng nên $\mathfrak{a}$ là ideal $\mathfrak{n}-$nguyên sơ, do đó $\sqrt{\mathfrak{a}\mathfrak{n}}=\mathfrak{n}\not\subseteq\mathfrak{p}~\forall\mathfrak{p}\in\text{Assh}(S)$. Với $z\in\mathfrak{a}\mathfrak{n}$ là phần thử tham số, $z\notin\mathfrak{p}\forall\mathfrak{p}\in\text{Assh}(S)$. Áp dụng Bổ đề [bdCQ](#bdCQ), tồn tại $a_1,...,a_r\in\mathfrak{a},b_1,...,b_r\in\mathfrak{n}$ sao cho

$$z=a_1b_1+a_2b_2+...+a_rb_r,$$

sao cho $a_jb_j\notin\mathfrak{p}~\forall\mathfrak{p}\in\text{Assh}(S)$ và $z_k=a_1b_1+...+a_kb_k$ là các phần tử tham số của $S$ với mọi $1\leq k\leq r$. Hơn nữa, ta có thể chọn $a_j\in\mathfrak{a}$ là các phần tử tham số của $S$. Cuối cùng, vì $S$ là vành Cohen-Macaulay nên $z,a_jb_j,z_k$ là phần tử $\mathfrak{n}-$lọc chính quy với mọi $1\leq j,k\leq r$.

Vì $z$ thỏa mãn điều kiện $\#$ của Cường, Quý với $U=H^0_\mathfrak{n}(S)$, do đó với mỗi $0\leq i<d-1$, ký hiệu $E^i_z\in\text{Ext}^1_S(H^{i+1}_\mathfrak{n}(S),H^i_\mathfrak{n}(S))$ là dãy khớp ngắn

$$0\to H^i_\mathfrak{n}(S)\to H^i_\mathfrak{n}(S/zS)\to H^{i+1}_\mathfrak{n}(S)\to0.$$

Lại có $a_jb_j,z_k$ là thỏa mãn điều kiện $(\#)$ với mọi $1\leq j,k\leq r$, do đó

$$E^i_z=E^i_{a_1b_1+a_2b_2+...+a_rb_r}=b_1E^i_{a_1}+...+b_rE^i_{a_r}.$$

Áp dụng hàm tử $\text{Hom}_S(k,-)$ vào dãy khớp ngắn trên ta được

$$0\to\text{Soc}(H^i_\mathfrak{n}(S))\to\text{Soc}(H^i_\mathfrak{n}(S/zS))\to\text{Soc}(H^{i+1}_\mathfrak{n}(S))\xrightarrow{\delta}\text{Ext}^1_S(k,H^i_\mathfrak{n}(S))\to\cdots$$

trong đó $\delta:\text{Hom}(k,H^{i+1}_\mathfrak{n}(S))\to\text{Ext}^1_S(k,H^i_\mathfrak{n}(S))$ xác định bởi

$$\delta(f)=E^i_zf=(b_1E^i_{a_1}+...+b_rE^i_{a_r})f=b_1(E^i_{a_1}f)+...+b_r(E^i_{a_r}f)=0$$

Vậy ta thu được dãy khớp ngắn chẻ ra

$$0\to\text{Soc}(H^i_\mathfrak{n}(S))\to\text{Soc}(H^i_\mathfrak{n}(S/zS))\to\text{Soc}(H^{i+1}_\mathfrak{n}(S))\to0.$$

Với $i=d-1$, ta có dãy khớp

$$0\to H^{d-1}_\mathfrak{n}(S)\to H^{d-1}_\mathfrak{n}(S/zS)\to0:_{H^d_\mathfrak{n}(S)}z\to0.$$

Vì $z\in\mathfrak{a}\mathfrak{n}$ nên $\text{Soc}(0:_{H^d_\mathfrak{n}(S)}z)=\text{Soc}(H^d_\mathfrak{n}(S))$. Hoàn toàn tương tự ta được dãy khớp ngắn chẻ ra

$$0\to\text{Soc}(H^{d-1}_\mathfrak{n}(S))\to\text{Soc}(H^{d-1}_\mathfrak{n}(S/zS))\to\text{Soc}(0:_{H^d_\mathfrak{n}(S)}z)\to0.$$

</details>

<div class="env env-corollary" id="hqua1" markdown="1">

Cho $(S,\mathfrak{n},k)$ là vành Cohen-Macaulay suy rộng chiều $d\geq1$. Giả sử $d=1$ hoặc $d=2$ với $\text{depth}S\geq1$, khi đó, với mọi hệ tham số $\mathfrak{q}=(q_1,...,q_d)\in\mathfrak{a}\mathfrak{n}$,

$$\text{\rm ir}(\mathfrak{q})=\dim\text{\rm Soc}(S/\mathfrak{q})=\sum\limits_{i=0}^d\binom{d}{i}\dim\text{\rm Soc}(H^i_\mathfrak{n}(S)).$$

Tổng quát, công thức trên hoàn toàn đúng với $d\geq1$ và $x_i\in\mathfrak{a}\left(S/(x_1,...,x_{i-1})\right)\mathfrak{n}$ với mọi $1\leq i\leq d$.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

- Với $d=1$, xét $\mathfrak{q}=q_1$ là phần tử tham số của $S$, ta được $S/q_1=H^0_\mathfrak{n}(S/q_1)$, áp dụng Định lý [maintheorem](#maintheorem), ta có

  $$\text{Soc}(S/q_1)=\text{Soc}(H^0_\mathfrak{n}(S/q_1))=\text{Soc}(H^0_\mathfrak{n}(S))\oplus \text{Soc}(H^1_\mathfrak{n}(S)).$$

  Vậy

  $$\begin{aligned}
  	\text{ir}(\mathfrak{q})=\dim\text{Soc}(S/q_1)&=\dim\text{Soc}(H^0_\mathfrak{n}(S))+\dim \text{Soc}(H^1_\mathfrak{n}(S))\\
  	&=\binom{1}{0}\dim\text{Soc}(H^0_\mathfrak{n}(S))+\binom{1}{1}\dim \text{Soc}(H^1_\mathfrak{n}(S)).
  \end{aligned}$$

- Với $d=2$, xét $\mathfrak{q}=(q_1,q_2)$ là hệ tham số của $S$, vì $\text{depth}S\geq1$ nên $H^0_\mathfrak{n}(S)=0$. Đặt $S_1=S/q_1$, từ dãy khớp

  $$0\to\dfrac{S}{H^0_\mathfrak{n}(S)}\xrightarrow{q_1}S\to S/q_1\to0$$

  ta thu được dãy khớp dài

  $$0\to H^0_\mathfrak{n}(S_1)\to H^1_\mathfrak{n}(S)\to\cdots$$

  Vậy ta thu được phép nhúng $H^0_\mathfrak{n}(S_1)\to H^1_\mathfrak{n}(S)$, hay

  $$\mathfrak{a}(S)S_1=\text{Ann}_S(H^1_\mathfrak{n}(S))S_1\subseteq\text{Ann}_{S_1}(H^0_\mathfrak{n}(S_1))=\mathfrak{a}(S_1).$$

  Ký hiệu $\overline{q_2}$ là ảnh của $q_2$ trong $S_1$, khi đó $\overline{q_2}\in(\mathfrak{a}\mathfrak{n})S_1\subseteq\mathfrak{a}(S_1)\mathfrak{n}_{S_1}$, tức $\overline{q_2}$ là phần tử tham số của vành Cohen-Macaulay suy rộng chiều $1$ $S_1$, áp dụng kết quả với $d=1$ cho $S_1$, khi đó

  $$\text{ir}_S(q_1,q_2)=\text{ir}_{S_1}(\overline{q_2})=\dim\text{Soc}(H^0_{\mathfrak{n}_{S_1}}(S_1))+\dim \text{Soc}(H^1_{\mathfrak{n}_{S_1}}(S_1)).$$

  Cuối cùng, áp dụng Định lý [maintheorem](#maintheorem), ta được

  $$\begin{aligned}
  &\text{Soc}(H^0_{\mathfrak{n}_{S_1}}(S_1))=\text{Soc}(H^0_{\mathfrak{n}}(S/q_1))\cong \text{Soc}(H^0_\mathfrak{n}(S))\oplus\text{Soc}(H^1_\mathfrak{n}(S))=\text{Soc}(H^1_\mathfrak{n}(S)),\\
  &\text{Soc}(H^1_{\mathfrak{n}}(S/q_1))\cong\text{Soc}(H^1_\mathfrak{n}(S))\oplus\text{Soc}(H^2_\mathfrak{n}(S)).
  \end{aligned}$$

  Vậy

  $$\text{ir}(\mathfrak{q})=\binom{2}{0}\dim\text{Soc}(H^0_\mathfrak{n}(S))+\binom{2}{1}\dim \text{Soc}(H^1_\mathfrak{n}(S))+\binom{2}{2}\text{Soc}(H^2_\mathfrak{n}(S)).$$

- Ta chứng minh bằng quy nạp theo $d$. Trường hợp $d=1$ là hiển nhiên. Giả sử $d>1$ và mệnh đề đúng với $d-1$, tức nếu $S'$ là vành Cohen-Macaulay chiều $d-1$ và $y_1,...,y_{d-1}$ là hệ tham số thỏa mãn $y_{j+1}\in\mathfrak{a}(S'/(y_1,...,y_{j}))\mathfrak{n}$ với mọi $1\leq j\leq d-1$ thì

  $$\text{\rm ir}(y_1,...,y_{d-1})=\sum\limits_{i=0}^d\binom{d-1}{i}\dim\text{\rm Soc}(H^i_\mathfrak{n}(S')).$$

  Xét $\mathfrak{q}=q_1,...,1_d\in\mathfrak{a}\mathfrak{n}$ là hệ tham số của $S$, từ giả thiết, khi đó $\overline{\mathfrak{q}}=\overline{q_2},...,\overline{q_d}\in\mathfrak{a}(S_1)\mathfrak{n}_{S_1}$ là hệ tham số của $S_1=S/q_1S$, áp dụng giả thiết quy nạp và Định lý [maintheorem](#maintheorem) ta có điều cần chứng minh.

</details>

## Một số áp dụng cho vành tích thớ

<div class="env env-theorem" markdown="1">

Cho $(R,\mathfrak{m})$ là vành tích thớ chiều 3 với $\mathfrak{a}(R)=(x,y,z,w)R$.

1. Nếu $\mathfrak{q}=(f_1,f_2,f_3)$ là ideal tham số của $R$ sao cho $f_3\notin\mathfrak{a}(R)$ và $f_1,f_2\in\mathfrak{a}(R).\mathfrak{m}$, khi đó
   $$\text{\rm ir}_R(\mathfrak{q})=\dim_k\text{\rm Soc}(R/\mathfrak{q})=4.$$
2. Với mọi ideal tham số $\mathfrak{q}\subseteq\mathfrak{m}^2$ của $R$ thì
   $$\text{\rm ir}_R(\mathfrak{q})=\dim_k\text{\rm Soc}(R/\mathfrak{q})=4.$$

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Trước hết, vì $\text{Ass}(R)=\{(x,y)R,(z,w)R\}$ và $f_3\notin\mathfrak{a}(R)$ nên $f_3$ là phần tử chính quy của $R$. Mặt khác, vì $f_3\notin\mathfrak{a}(R)$ và $D\cong\dfrac{k[[x,y,z,w,t]]}{(x,y,z,t)}$ nên ảnh $\overline{f_3}$ của $f_3$ trong $D$ khác $0$, tức tồn tại $e\geq1$ và $u\in k[[t]]^*$ sao cho $\overline{f_3}=ut^e$.

   - Đặt $\overline{R}=R/(f_3)$ là vành chiều 2, $R/\mathfrak{q}=\overline{R}/(\overline{f_1},\overline{f_2})$ với $\overline{f_1},\overline{f_2}$ lần lượt là ảnh của $f_1,f_2$ trong $\overline{R}$. Ta chứng minh $\overline{R}$ là vành Cohen-Macaulay suy rộng. Thật vậy, với $f_3$ là phần tử $R-$chính quy, dãy khớp ngắn

     $$0\to R\xrightarrow{f_3}R\to\overline{R}=\dfrac{R}{(f_3)}\to0$$

     cảm sinh dãy khớp dài các đối đồng điều địa phương

     $$0\to H^0_\mathfrak{m}(R)\xrightarrow{f_3}H^0_\mathfrak{m}(R)\to H^0_\mathfrak{m}(\overline{R})\to H^1_\mathfrak{m}(R)\xrightarrow{f_3}H^1_\mathfrak{m}(R)\to H^1_\mathfrak{m}(\overline{R})\to\cdots$$

     Vì $H^0_\mathfrak{m}(R)=H^1_\mathfrak{m}(R)=0$ nên $H^0_\mathfrak{m}(\overline{R})=0$ và $H^1_\mathfrak{m}(\overline{R})\cong(0:_{H^2_\mathfrak{m}(R)}f_3)$. Vì $H^2_\mathfrak{m}(R)\cong k[t^{-1}]$ và $\overline{f_3}=ut^e$ nên

     $$H^1_\mathfrak{m}(\overline{R})\cong(0:_{H^2_\mathfrak{m}(R)}f_3)\cong (0:_{k[t^{-1}]}ut^e)$$

     Mặt khác,

     $$k[t^{-1}]=\dfrac{k[[t]]_{(t)}}{k[[t]]}\Rightarrow 0:_{k[t^{-1}]}ut^e\cong \dfrac{k[[t]]}{t^ek[[t]]}=\bigoplus\limits_{i=0}^{e-1}kt^i.$$

     Vậy $\ell(H^1_\mathfrak{m}(\overline{R}))=e<\infty$. Do đó $\overline{R}$ là vành Cohen-Macaulay suy rộng chiều $2$.

   - Vì $\mathfrak{a}(R)=\text{Ann}_R(H^2_\mathfrak{m}(R))$ nên $\mathfrak{a}(R)\subseteq\text{Ann}_R(H^1_\mathfrak{m}(\overline{R}))$, điều này kéo theo

     $$\mathfrak{a}(R)\overline{R}\subseteq\text{Ann}_R(H^1_\mathfrak{m}(R))\overline{R}\subseteq\mathfrak{a}(\overline{R}).$$

     Vậy ảnh $\overline{f_1},\overline{f_2}$ của $f_1,f_2$ nằm trong $\mathfrak{a}(\overline{R})\mathfrak{m}_{\overline{R}}$, áp dụng Hệ quả [hqua1](#hqua1) cho $\overline{R}$, ta được

     $$\text{ir}_R(f_1,f_2,f_3)=\text{ir}_{\overline{R}}(\overline{f_1},\overline{f_2})=\dim\text{Soc}(H^0_\mathfrak{m}(\overline{R}))+2\dim\text{Soc}(H^1_\mathfrak{m}(\overline{R}))+\dim\text{Soc}(H^2_\mathfrak{m}(\overline{R})).$$

     Ta có

     $$\text{Soc}(H^1_\mathfrak{m}(\overline{R}))=0:_{H^1_\mathfrak{m}(\overline{R})}\mathfrak{m}=0:_{\dfrac{k[[t]]}{t^ek[[t]]}}t=(t^{e-1})\Rightarrow\dim_k\text{Soc}(H^1_\mathfrak{m}(\overline{R}))=1$$

     Từ dãy khớp

     $$0\to R\to A\oplus B\to D\to0$$

     và $H^i_\mathfrak{m}(D)=0~\forall i>1$ ta được

     $$H^3_\mathfrak{m}(R)\cong H^3_\mathfrak{m}(A\oplus B)\cong H^3_\mathfrak{m}(A)\oplus H^3_\mathfrak{m}(B)$$

     Lại từ

     $$\cdots\to H^1_\mathfrak{m}(R)\to H^2_\mathfrak{m}(\overline{R})\to H^3_\mathfrak{m}(R)\xrightarrow{f_3}H^3_\mathfrak{m}(R)\to\cdots$$

     và $H^1_\mathfrak{m}(R)=0$ ta được

     $$\begin{aligned}
     	&\text{Soc}(H^2_\mathfrak{m}(\overline{R}))\cong\text{Soc}(0:_{H^3_\mathfrak{m}(R)}f_3)=(0:_{H^3_\mathfrak{m}(R)}\mathfrak{m})=\text{Soc}(H^3_\mathfrak{m}(R))\\
     	\Rightarrow&\dim_k\text{Soc}(H^2_\mathfrak{m}(\overline{R}))=\dim_k\text{Soc}(H^3_\mathfrak{m}(R))=\dim_k\text{Soc}(H^3_\mathfrak{m}(A))+\dim_k\text{Soc}(H^3_\mathfrak{m}(B))
     \end{aligned}$$

     Vì $A,B$ là các vành chính quy chiều 3, do đó $A,B$ là vành Buchsbaum[^2], hay

     $$\text{Soc}(H^3_\mathfrak{m}(A))=\text{Soc}(H^3_\mathfrak{m}(B))=1\Rightarrow\text{Soc}(H^2_\mathfrak{m}(\overline{R}))=2.$$

   Vậy

   $$\text{ir}_R(f_1,f_2,f_3)=\dim\text{Soc}(H^0_\mathfrak{m}(\overline{R}))+2\dim\text{Soc}(H^1_\mathfrak{m}(\overline{R}))+\dim\text{Soc}(H^2_\mathfrak{m}(\overline{R}))=4.$$

2. Giả sử $\mathfrak{q}=(f_1,f_2,f_3)$ là ideal tham số của $R$ nằm trong $\mathfrak{m}^2$, ta chứng minh tồn tại $f'_1,f'_2,f'_3$ sao cho $f'_3\notin\mathfrak{a}(R), f'_1,f'_2\in\mathfrak{a}(R).\mathfrak{m}$ để $\mathfrak{q}=(f_1,f_2,f_3)=(f'_1,f'_2,f'_3)$.

   - Vì $\mathfrak{m}=\mathfrak{a}(R)+(t)R$ nên

     $$\mathfrak{m}^2=(\mathfrak{a}(R)+(t)R)^2=\mathfrak{a}(R)^2+\mathfrak{a}(R)(t)R+(t^2)R=\mathfrak{a}(R).\mathfrak{m}+(t^2)R.$$

     Điều này kéo theo $\mathfrak{a}(R).\mathfrak{m}\subseteq\mathfrak{m}^2\cap\mathfrak{a}(R)$. Ngược lại, với mỗi $f\in\mathfrak{m}^2\cap\mathfrak{a}(R)$, tồn tại $g\in\mathfrak{a}(R)\mathfrak{m},c\in R$ sao cho $f=g+ct^2\Rightarrow ct^2=f-g\in\mathfrak{a}(R)=\text{ker}\pi_D$. Do đó $\pi_D(ct^2)=\pi_D(c)t^2=0\Rightarrow\pi_D(c)=0$, hay $ct^2\in\mathfrak{a}(R)\mathfrak{m}$. Do đó $f\in\mathfrak{a}(R)\mathfrak{m}$, tức $\mathfrak{a}(R).\mathfrak{m}=\mathfrak{m}^2\cap\mathfrak{a}(R)$.

   - Vì $\mathfrak{q}$ là ideal $\mathfrak{m}-$nguyên sơ nên $\pi_D(\mathfrak{q})\neq0$ trong $D$ (nếu $\pi_D(\mathfrak{q})=0$ thì $\pi_D(\sqrt{\mathfrak{q}})=0$, hay $\sqrt{\mathfrak{q}}\subseteq\mathfrak{a}(R)$). Lại từ $D$ là vành định giá và $\mathfrak{q}\subseteq\mathfrak{m}^2$ nên tồn tại $e\geq2$ sao cho $\pi_D(\mathfrak{q})=(t^e)$. Đặt $f_3=t^e$, rõ ràng $f_3\notin\mathfrak{a}(R)$ và $f_3\notin\mathfrak{a}(R).\mathfrak{m}$ vì nếu $f_3\in\mathfrak{a}(R)\mathfrak{m}$ thì $\pi_D(f_3)\in(t^{e+1})$ (mâu thuẫn). Vậy $\overline{f_3}\neq0$ trong $\mathfrak{q}/\mathfrak{q}\mathfrak{m}$. Vì $\dim_k(\mathfrak{q}/\mathfrak{q}\mathfrak{m})=\mu(\mathfrak{q})=3$ nên tồn tại $\overline{f_1},\overline{f_2}$ để $\{\overline{f_1},\overline{f_2},\overline{f_3}\}$ lập thành một cơ sở của $\mathfrak{q}/\mathfrak{q}\mathfrak{m}$. Vì $\overline{f_1}=f_1+\mathfrak{q}\mathfrak{m}\neq\overline{0}$ nên tồn tại $f_1\in\mathfrak{q}$ sao cho $\pi_D(f_1)=at^e=a\pi_D(f_3)$ với $a\in D^*$. Hoàn toàn tương tự, $\pi_D(f_2)=bt^e=b\pi_D(f_3)$. Đặt $f_1'=f_1-af_3,f'_2=f_2-bf_3$, khi đó $f_1',f_2'\in\mathfrak{a}(R)=\text{ker}\pi_D$. Lại có $f'_1,f'_2\in\mathfrak{q}\subseteq\mathfrak{m}^2$ nên $f'_1,f'_2\in\mathfrak{a}(R)\mathfrak{m}$. Cuối cùng, rõ ràng $\mathfrak{q}=(f_1,f_2,f_3)=(f'_1,f'_2,f'_3)$, áp dụng kết quả trên ta được $\text{ir}_R(\mathfrak{q})=4$.

</details>

<div class="env env-example" markdown="1">

Xét ideal tham số $\mathfrak{q}=(x^2+z^2,y^2+w^2,t)R$. Trước hết, rõ ràng $t\notin\mathfrak{a}(R),x^2+z^2,y^2+w^2\in\mathfrak{a}(R).\mathfrak{m}$. Ta có

$$R/\mathfrak{q}=\dfrac{k[[x,y,z,w,t]]/(xz,xw,yz,yw)}{(x^2+z^2,y^2+w^2,t)(k[[x,y,z,w,t]]/(xz,xw,yz,yw))}=\dfrac{k[[x,y,z,w]]}{(x^2+z^2,y^2+w^2,xz,xw,yz,yw)}.$$

Vậy $R/\mathfrak{q}$ sinh bởi ảnh của $\{1,x,x^2,y,y^2,xy,z,w,wz\}$. Ta có

$$\text{Soc}(R/\mathfrak{q})=0:_{R/\mathfrak{q}}\mathfrak{m}=(0:(x,y,z,w))_{\footnotesize\dfrac{k[[x,y,z,w]]}{(x^2+z^2,y^2+w^2,xz,xw,yz,yw)}}=(x^2,y^2,xy,zw)$$

Điều này kéo theo $\text{ir}_R(\mathfrak{q})=\dim\text{Soc}(R/\mathfrak{q})=4$.

</div>

<div class="env env-example" markdown="1">

Xét ideal tham số $\mathfrak{q}=(x+z,y+w,t)R$, rõ ràng không có phần tử sinh nào nằm trong $\mathfrak{a}(R)\mathfrak{m}$.

$$\begin{aligned}
R/\mathfrak{q}&=\dfrac{k[[x,y,z,w,t]]/(xz,xw,yz,yw)}{(x+z,y+w,t)(k[[x,y,z,w,t]]/(xz,xw,yz,yw))}\\
&=\dfrac{k[[x,y,z,w,t]]}{(x+z,y+w,t,xz,xw,yz,yw)}\cong\dfrac{k[[x,y]]}{(x^2,y^2,xy)}
\end{aligned}$$

Điều này kéo theo $R/\mathfrak{q}$ sinh bởi ảnh của $\{1,x,y\}$, do đó

$$\text{Soc}(R/\mathfrak{q})=0:_{R/\mathfrak{q}}\mathfrak{m}=(0:(x,y))_{\dfrac{k[[x,y]]}{(x^2,y^2,xy)}}=(x,y).$$

Vậy $\text{ir}_R(\mathfrak{q})=\dim\text{Soc}(R/\mathfrak{q})=2$.

</div>

[^1]: Với mỗi $a\in\text{Soc}(0:_{H^{d}_\mathfrak{n}(S)}x) =(0:_{0:_{H^{d}_\mathfrak{n}(S)}x}\mathfrak{n})$, khi đó $a\mathfrak{n}=0$. Lại có $a\in 0:_{H^{d}_\mathfrak{n}(S)}x$ và $x\in\mathfrak{n}$ nên $a\in H^{d}_\mathfrak{n}(S)$ và $a\mathfrak{n}=0$. Do đó $a\in\text{Soc}(H^d_\mathfrak{n}(S))$, tức $\text{Soc}(0:_{H^{d}_\mathfrak{n}(S)}x)\subseteq\text{Soc}(H^{d}_\mathfrak{n}(S))$. Ngược lại, với mỗi $a\in H^{d}_\mathfrak{n}(S)$ sao cho $a\mathfrak{n}=0$, vì $x\in\mathfrak{n}$ nên ta được $ax=0$, tức $a\in0:_{H^{d}_\mathfrak{n}(S)}x$ và $a\mathfrak{n}=0$. Vậy $\text{Soc}(H^d_\mathfrak{n}(S))\subseteq\text{Soc}(0:_{H^{d}_\mathfrak{n}(S)}x)$.
[^2]: Trong vành Buchsbaum (luôn Cohen-Macaulay), chỉ số khả quy $\text{ir}_R(q)=\dim_k(R/\mathfrak{q})=\text{type}(R)=\dim_k\text{Ext}^d_R(R)=\dim_k\text{Soc}(H^d_\mathfrak{m}(R))=1$.
```[cite: 1]

