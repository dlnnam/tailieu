---
title: "Đối ngẫu Matlis"
date: 2026-12-15
category: "Commutative Algebra"
tags: ["commutative algebra"]
excerpt: "Module nội xạ và chiều nội xạ, các đặc trưng tương đương của module nội xạ, tính chia được, đối ngẫu hàm tử Hom và giải nội xạ."
featured: true
---

## Module nội xạ và chiều nội xạ

<div class="env env-definition" markdown="1">

Cho $R$ là một vành, một $R$-module $I$ được gọi là module *nội xạ* nếu hàm tử $\text{Hom}_R(-,I)$ là hàm tử khớp.

</div>

Chú ý rằng hàm tử $\text{Hom}_R(-,I)$ là hàm tử phản biến, khớp trái, do đó $I$-là module nội xạ khi và chỉ khi hàm tử $\text{Hom}_R(-,I)$ là khớp phải.

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành và $I$ là một $R$-module. Các phát biểu sau là tương đương:

1. $I$ là nội xạ;
2. với mỗi đơn cấu $f:N\to M$ các $R$-module và đồng cấu $g:N\to I$, tồn tại đồng cấu $h:M\to I$ sao cho $g=h\circ f$;
3. cho các $R$-module $N\subseteq M$ và đồng cấu $g:N\to I$, tồn tại đồng cấu $h:M\to I$ sao cho $h\mid_N=g$, tức đồng cấu $g$ có thể mở rộng bởi $h$;
4. với mọi ideal $J\subseteq R$, mọi đồng cấu $J\to I$ có thể mở rộng bởi $R$, hay $\text{\rm Ext}^1_R(R/J,I)=0$;
5. cho $M$ là $R$-module sao cho $I\subseteq M$, khi đó $I$ là hạng tử trực tiếp của $M$;
6. $\text{\rm Ext}^1_R(M,I)=0$ với mọi $R$-module $M$;
7. $\text{\rm Ext}^n_R(M,I)=0$ với mọi $R$-module $M$ và mọi $n>0$.

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành Noether.

1. Nếu $I$ là $R$-module nội xạ và $S$ là tập đóng nhân của $R$, khi đó $I_S$ là $R_S$-module nội xạ.
2. Nếu $(I_i)\_{i\in\mathfrak{I}}$ là  $R$-module nội xạ, khi đó tổng trực tiếp $I=\displaystyle\bigoplus\limits_{i\in\mathfrak{I}}I_i$ là $R$-module nội xạ.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Với $M$ là $R$-module bất kỳ, vì $I$ là module nội xạ nên $\text{Ext}^1_R(M,I)=0$. Điều này kéo theo

$$
\left(\text{Ext}^1_R(M,I)\right)_S\cong\text{Ext}^1_{R_S}(M_S,I_S)=0.
$$

Vậy $I_S$ là $R_S$-module nội xạ.

2. Với $J$ là ideal của $R$, vì $R$ Noether nên $J$ hữu hạn sinh, do đó với mỗi đồng cấu $f:J\to I$, tồn tại tập hữu hạn $\{I_1,...,I_n\}$ sao cho $\text{Im}J\subseteq \displaystyle\bigoplus\limits_{i=1}^nI_i$. Vì $I_i$ là $R$-module nội xạ, do đó mỗi đồng cấu $f_i:J\to I_i$ có thể mở rộng thành $g_i:R\to I_i$. Dễ thấy $g:R\to I$ thỏa mãn $g(a)=\sum\limits_{i=1}^ng_i(a)$ với $a\in R$ là mở rộng của $f$.

</details>

<div class="env env-definition" markdown="1">

Một $R$-module được gọi là module *chia được* nếu với mọi phần tử chính quy $r\in R$ và mọi phần tử $m\in M$, tồn tại phần tử $m'\in M$ sao cho $m=rm'$,

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là vành và $I$ là $R$-module.

1. Nếu $I$ là module nội xạ thì $I$ là module chia được.
2. Nếu $R$ là miền ideal chính và $I$ là ideal chia được, khi đó $I$ là nội xạ.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Với $r\in R$ là phần tử $M$-chính quy và $m\in I$, xét đồng cấu $f:(r)\to I,ar\to am$. Vì $I$ là module nội xạ, do đó đồng cấu $f$ có thể mở rộng lên $R$, tức tồn tại $g:R\to I$ xao cho $g\mid_{(r)}=f$. Đặt $g(1)=m'$, khi đó

$$
m=f(r)=g(r)=rg(1)=rm'.
$$

Vậy $I$ là chia được.

2. Xét $J\neq 0$ là ideal của $R$, vì $R$ là miền ideal chính nên tồn tại $0\neq r\in R$ sao cho $J=(r)$. Xét đồng cấu $f:J\to I$, giả sử $f(r)=m$. Vì $I$ module chia được nên tồn tại $m'\in I$ sao cho $m=rm'$. Xét đồng cấu $g:R\to I$ thỏa mãn $g(1)=m'$, dễ dàng thấy rằng

$$
g(r)=rg(1)=rm'=m,
$$

hay $g\mid_J=f$. Cuối cùng, nếu $J=0$ thì đồng cấu không luôn mở rộng được. Vậy $I$ là nội xạ.

</details>

<div class="env env-proposition" markdown="1">

Cho $f:R\to S$ là một đồng cấu vành và $I$ là $R$-module nội xạ, khi đó $\text{\rm Hom}_R(S,I)$ là một $S$-module nội xạ.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Đặt $M=\text{\rm Hom}_R(S,I)$ là $S$-module. Với $J$ là ideal của $S$, xét đồng cấu $\varphi:J\to M$, ta chứng minh $f$ có thể mở rộng thành $\overline{\varphi}:S\to M$. Thật vậy, xét ánh xạ $h:J\to I$ xác định bởi $h(a)=\varphi(a)(1_S)$, ta chứng minh $h$ là $R$-đồng cấu. Với mỗi $r\in R,a\in J$, ta có

$$
h(f(r)a)=\varphi(f(r)a)(1_S)=f(r)\varphi(a)(1_S)=\varphi(a)(f(r))=r\varphi(a)(1_S)=rh(a).
$$

Vậy $h$ là $R$-đồng cấu. Vì $I$ là $R$-module nội xạ nên $h$ có thể mở rộng thành $\overline{h}:S\to I$ là $R$-đồng cấu (xét $J\subseteq S$ là các $R$-module). Xét ánh xạ $\overline{\varphi}:S\to M$ xác định bởi $s\mapsto\overline{\varphi}(s)(t)=\overline{h}(st)$. Với mỗi $u,s,t\in S$, ta có

$$
\overline{\varphi}(us)(t)=\overline{h}(ust)=\overline{\varphi}(s)(ut)=(u.\overline{\varphi}(s))(t).
$$

Vậy $\overline{\varphi}(us)=u.\overline{\varphi}(s)$, hay $\overline{\varphi}$ là $S$-đồng cấu. Cuối cùng, với mỗi $a\in J$, khi đó

$$
\overline{\varphi}(a)(t)=\overline{h}(at)=h(at)=\varphi(at)(1_S)=\varphi(a)(t)
$$

điều này kéo theo $\overline{\varphi}\mid_J=\varphi$. Vậy $\text{\rm Hom}_R(S,I)$ là một $S$-module nội xạ.

</details>

<div class="env env-remark" markdown="1">

Từ chứng minh trên, ta có thể thấy

$$
\text{Hom}_S(J,\text{Hom}_R(S,I))\cong\text{Hom}_R(J,I)
$$

là các $S$-module.

</div>

<div class="env env-definition" markdown="1">

Cho $R$ là một vành và $M$ là một $R$-module. Phức

$$
I^\bullet:0\to I^0\to I^1\to I^2\to\cdots
$$

với $I^i$ là module nội xạ với mọi $i\geq0$ được gọi là một *giải nội xạ* của $M$ nếu $H^0(I^\bullet)\cong M$ và $H^i(I^\bullet)=0$ với mọi $i>0$.

</div>

<div class="env env-theorem" markdown="1">

Cho $R$-là một vành, khi đó mọi $R$-module đều nhúng được vào một $R$-module nội xạ.

</div>
## Bao nội xạ của module

<div class="env env-definition" markdown="1">

Cho $R$ là một vành và $N$ là module con của $R-$module $M$. Khi đó, $M$ được gọi là *mở rộng cốt yếu* (*essential extension*) của $N$ nếu với mọi module con khác không $U$ của $M$, khi đó $U\cap N\neq 0$. Một mở rộng cốt yếu $M$ của $N$ được gọi là *thực sự* nếu $N\neq M$.

</div>

<div class="env env-proposition" markdown="1">

Cho $R$ là một vành, một $R-$module $N$ là nội xạ khi và chỉ khi nó không có mở rộng cốt yếu thực sự.

</div>

<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

Giả sử $N$ là module nội xạ và $M$ là mở rộng cốt yếu thực sự của $N$, điều này kéo theo $N$ là module con thực sự của $M$. Vì $N$ là module nội xạ và $N\subseteq M$, do đó $N$ là hạng tử trực tiếp của $M$, tức tồn tại $U\neq 0$ sao cho $M=U\oplus N$, điều này mâu thuẫn với tính mở rộng cốt yếu $M$ của $N$. Vậy $M=N$.

Ngược lại, giả sử $N$ không có mở rộng cốt yếu thực sự. Xét $f:U\to V$ là một đơn cấu và $g:U\to N$ là một đồng cấu, ta xây dựng đồng cấu $h:V\to N$ sao cho $g=f\circ h$. Đặt $P=\dfrac{N\oplus V}{K}$ trong đó $K=\{(g(a),-f(a))\mid a\in U\}$, xét biểu đồ giao hoán

$$
\begin{CD}
U @>f>> V\\
@VVgV @VV\beta V\\
N @>\alpha>> P
\end{CD}
$$

trong đó $\alpha:N\to P,n\mapsto(n,0)+K$, $\beta:V\to P,v\mapsto(0,v)+K$. Ta có

$$\text{Ker}\alpha=\{n\in N\mid (n,0)=(g(a),-f(a)),a\in U\}=\{0\}~(\text{v ì$f$ là đơn cấu}),$$

điều này kéo theo $\alpha$ là đơn cấu, hay ta đồng nhất $N$ là module con của $P$. Đặt

$$\mathcal{F}=\{D~\text{module con của}~P\mid D\cap N=0\}$$

theo bổ đề Zorn, tồn tại phần tử cực đại $D\in\mathcal{F}$. Vì $D\cap N=0$ nên ta có phép nhúng $N\hookrightarrow P/D$, ta chứng minh $P/D$ là một mở rộng cốt yếu của $N$. Thật vậy, giả sử $\overline{W}=W/D$ là module con khác $0$ của $P/D$, khi đó $D\subsetneq W$, hay $W\cap N\neq 0$, điều này kéo theo tồn tại $0\neq x\in W\cap N$ và $x\notin D$, hay $\overline{x}=x+D\neq0$ và $\overline{x}\in \overline{W}\cap N/D$. Lại từ $N$ không có mở rộng cốt yêu thật sự, ta được $N=P/D$, điều này kéo theo $P=D\oplus N$. Đặt $\gamma:P\to N$ là phép chiếu, ta được $\beta\circ\beta$ là mở rộng của $f$.

</details>

<div class="env env-definition" markdown="1">

Cho $R$ là một vành vành $M$ là một $R-$module. Một module nội xạ $E$ thỏa mãn $M\subseteq E$ là mở rộng cốt yếu được gọi là *bao nội xạ* của $M$. Bao nội xạ được ký hiệu $E(M)$ hoặc $E_R(M)$.

</div>

Mệnh đề sau cho ta nguồn gốc tên gọi bao nội xạ của module.

<div class="env env-proposition" markdown="1">

Cho $R$ là vành và $M$ là một $R-$module.

1. $M$ luôn có bao nội xạ. Hơn nữa, nếu $M\subseteq I$ và $I$ là module nội xạ, khi đó mở rộng cốt yếu tối đại của $M$ trong $I$ là bao nội xạ của $M$.
2. Gọi $E$ là bao nội xạ của $M$ và $I$ là $R-$module nội xạ, $f:M\to I$ là đơn cấu. Khi đó tồn tại đơn cấu $g:E\to I$ sao cho biểu đồ

$$
\begin{CD}
M @>>> E\\
@VVfV @VVgV\\
I @= I
\end{CD}
$$

giao hoán, trong đó $M\to E$ là phép nhúng chính tắc.
3. Nếu $E$ và $E'$ là các bao nội xạ của $M$, tồn tại đẳng cấu $\varphi:E\to E'$ sao cho biểu đồ

$$
\begin{CD}
M @= M\\
@VVV @VVV\\
E @>\varphi>> E'
\end{CD}
$$

giao hoán, trong đó $M\to E,M\to E'$ là phép nhúng chính tắc.

</div>
<details class="env env-proof" data-collapsible-proof markdown="1">
<summary>Chứng minh <span class="proof-hint"></span></summary>

1. Gọi $I$ là module nội xạ sao cho $M$ nhúng được vào $I$. Đặt $\Gamma$ là tập các mở rộng cốt yếu của $M$ trong $I$, rõ ràng $M\subseteq\Gamma$, áp dụng bổ đề Zorn, tồn tại phần tử tối đại của $\Gamma$, ký hiệu là $E$, tức $E$ là mở rộng cốt yếu của $M$ và $E\subseteq I$. Ta chứng minh $E$ là bao nội xạ của $M$, tức chứng minh $E$ không có mở rộng cốt yếu thực sự. Giả sử $E'\supseteq E$ là một mở rộng cốt yếu của $E$, vì $I$ là module nội xạ và các đồng cấu nhúng $i:E\hookrightarrow E',E\hookrightarrow I$, tồn tại đồng cấu $\psi:E'\to I$ sao cho biểu đồ

$$
\begin{CD}
E @>i>> E'\\
@VVV @VV\psi V\\
I @= I
\end{CD}
$$

giao hoán. Giả sử $\text{Ker}\psi\neq0$, vì $\psi$ là mở rộng của phép nhúng chính tắc $i:E\hookrightarrow E'$, do đó $E\cap\text{Ker}\psi=0$ (vì $\psi\mid_E=i$ và $i$ là đơn cấu). Điều này mâu thuẫn với $E'$ là mở rộng cốt yếu của $E$. Vậy $\text{Ker}\psi=0$, hay $E'$ có thể xem là module con của $I$. Ta chứng minh $E'$ là mở rộng cốt yếu của $M$. Thật vậy, giả sử ngược lại, tồn tại $L$ là module con của $E'$ sao cho $L\cap M=0$. Điều này kéo theo $E\cap L\cap M=0$, hay $(E\cap L)\cap M=0$. Lại có $E\cap L$ là module con của $E$ nên $E\cap L=0$, do đó $L=0$ (vì $E$ là một mở rộng cốt yếu của $M$). Vậy $L=0$, hay $E'$ là mở rộng cốt yếu của $M$ và nằm trong $I$. Điều này mâu thuẫn với tính tối đại của $E$. 

Vậy $E$ không có mở rộng cốt yếu thực sự, hay $E$ là module nội xạ.

2. Với $E$ là bao nội xạ của $M$, tức $E$ là module nội xạ và là mở rộng cốt yếu của $M$, vì $f:M\to I$ là đồng cấu và $M\hookrightarrow I$ là đơn cấu, do đó tồn tại đồng cấu $g:E\to I$ để biểu đồ 

$$
\begin{CD}
M @>>> E\\
@VVfV @VVgV\\
I @= I
\end{CD}
$$

giao hoán. Ta chứng minh $g$ là đơn cấu, tức $\text{Ker}g=0$. Ngược lại, giả sử $\text{Ker}g\neq0$, vì $g$ là mở rộng của $f$ và $M\hookrightarrow I$ là đơn cấu nên $M\cap\text{Ker}g=0$, mâu thuẫn với $E$ là mở rộng cốt yếu của $M$. Vậy $g$ là đơn cấu.

3. Áp dụng $(2)$, tồn tại đơn cấu $\varphi:E\to E'$ thỏa mãn $\varphi\mid_M$ là đơn cấu nhúng $M\hookrightarrow E'$. Lại có $\text{Im}\varphi\cong E$ là module nội xạ nằm trong $E'$, do đó $\text{Im}\varphi$ là hạng tử trực tiếp của $E'$. Lại từ $E'$ là mở rộng cốt yếu của $M$ và $M\subseteq\text{Im}\varphi$ nên $\text{Im}\varphi=E'$. Vậy $\varphi$ là đẳng cấu.

</details>

<div class="env env-remark" markdown="1">

Như vậy, mọi $R-$module luôn có bao nội xạ và bao nội xạ là module nội xạ bé nhất thỏa mãn $M\subseteq E$ là mở rộng cốt yếu. Hơn nữa, bao nội xạ của module là duy nhất theo nghĩa sai khác một đẳng cấu.

</div>

<div class="env env-example" markdown="1">

1. Xét $\mathbb{Q}$ như $\mathbb{Z}$ module, vì $\mathbb{Z}$ là miền ideal chính và $\mathbb{Q}$ là module chia được, do đó $\mathbb{Q}$ là $\mathbb{Z}-$module nội xạ. Hơn nữa, vì $\mathbb{Q}$ chỉ có hai module con là $(0)$ và chính nó, do đó $\mathbb{Q}$ là một mở rộng cốt yếu của $\mathbb{Z}$. Vậy $E_{\mathbb{Z}}(\mathbb{Z})=\mathbb{Q}$.
2. Với $k$ là trường bất kỳ, xét $k$ là $k-$không gian vectơ, rõ ràng $k$ luôn là $k-$module nội xạ vì $k$ là miền ideal chính và chia được. Do đó $E_k(k)=k$.

</div>

Từ mệnh đề trên, ta luôn xây dựng được giải nội xạ $E^\bullet$ của $M$ 

$$I^\bullet:0\to E^0(M)\to E^1(M)\to E^2(M)\to\cdots$$

trong đó $E^i(M)$ là các bao nội xạ, và giải nội xạ này được gọi là *giải nội xạ tối tiểu* của $M$. Thật vậy, lấy $E^0(M)=E(M)$, ký hiệu $d^{-1}:M\to E(M)$ là phép nhúng chính tắc, đặt 

$$E^1(M)=E_R(\text{Coker}d^{-1}),$$

và $d^0$ là hợp thành $E(M)\to\text{Coker}d^{-1}\to E^1(M)$. Tiếp tục quá trình ta được giải nội xạ mong muốn.

## Đối ngẫu Matlis

<div class="env env-proposition" markdown="1">

Cho $(R,\mathfrak{m},k)$ là vành Noether địa phương, $E=E_R(k)$ là bao nội xạ của $k$, $N$ là $R-$module có độ dài hữu hạn. Với mỗi $R-$module $M$, ký hiệu $M'=\text{\rm Hom}_R(M,E)$. Khi đó

1. Ta luôn có
   $$\text{\rm Ext}^i_R(k,E)\cong\begin{cases}
   k&\text{nếu}~i=0;\\0&\text{nếu}~i>0.
   \end{cases}$$
2. $\ell_R(N)=\ell_R(N')$.
3. $N\cong\text{\rm Hom}_R(\text{\rm Hom}_R(N,E),E)$, hay đồng cấu chính tắc $N\to N"$ là đẳng cấu.
4. $\mu(N)=r(N')$ và $r(N)=\mu(N')$, với $\mu(N)$ là số phần tử sinh tối tiểu của $N$ và $r(N)$ là loại của $N$.
5. Nếu $R$ là vành Artin, khi đó $E$ là $R-$module hữu hạn trung thành và thỏa mãn
   1. $\ell(R)=\ell(N')$;
   2. đồng cấu chính tắc $R\to\text{\rm End}_R(E),a\mapsto\varphi_a$ xác định bởi $\varphi_a(x)=ax$ với mọi $x\in E$ là đẳng cấu;
   3. $r(E)=1$ và $\mu(E)=r(R)$.

   Ngược lại, mọi $R-$module hữu hạn trung thành loại 1 đều đẳng cấu với $E$.

</div>
