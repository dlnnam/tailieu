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

Trong bài này, ta luôn xét $R$ là vành Noether và $\mathfrak{m}$ là ideal cực đại của $R$.

## Bài toán

Bài toán nhiễu trên vành địa phương xuất phát từ Lý thuyết kỳ dị và Hình học đại số. Câu hỏi ban đầu: khi thay đổi các phương trình xác định một điểm kỳ dị bằng cách thêm vào các số hạng bậc cao, liệu cấu trúc và các tính chất của nó còn được giữ nguyên không? Vấn đề này được nghiên cứu lần đầu bởi Samuel năm 1956, ông đã chỉ ra rằng với $f\in k[[x_1,...,x_d]]$ là siêu phẳng có điểm kì dị cô lập, với $N$ đủ lớn, nếu $\epsilon\in\mathfrak{m}^N$, tồn tại một tự đẳng cấu vành $S$ biến $f$ thành $f+\epsilon$, hay nói cách khác, cấu trúc của điểm kỳ dị hoàn toàn được xác định bởi một đa thức bậc hữu hạn. Kết quả của Samuel được mở rộng bởi Hironaka vào năm 1965, Cutkosky và Srinivasan năm 1993 và 1997. Tuy nhiên, để xác định được tự đẳng cấu dưỡi nhiễu nhỏ, điều kiện cần là các phần tử phải nằm trong iđêan Jacobian. Do đó, thay vì xác định một tự đẳng cấu, ta xác định câu hỏi đơn giản hơn: Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $I=(x_1,...,x_n)$ là một iđêan của $R$. Một iđêan $J=(y_1,...,y_n)$ được gọi là *nhiễu nhỏ* của $I$ nếu $x_i\equiv y_i\mod\mathfrak{m}^N$ với $N\gg0$, hay nói cách khác, iđêan $J$ xác định dạng $I_{\epsilon}=(x_1+\epsilon_1,...,x_n+\epsilon_n)$ trong đó $\epsilon_1,...,\epsilon_n\in\mathfrak{m}^N$. Giả sử, xét $R=k[[x_1,...,x_n]]$ là vành các chuỗi lũy thừa hình thức trên trường $k$, và $f_1+\epsilon_1,...,f_n+\epsilon_n$ là các đa thức xác định bởi các chuỗi lũy thừa hình thức $f_1,...,f_n$, khi đó $J=(f_1+\epsilon_1,...,f_n+\epsilon_n)$ là một nhiễu của $I=(f_1,...,f_n)$ trên $R$. Một vấn đề đáng quan tâm liệu rằng các tính chất của vành $R/I$ có còn được bảo toàn qua nhiễu. Các bất biến số học được nghiên cứu qua nhiễu, tự nhiên nhất là hàm Hilbert, Srinivas và Trivedi, năm 1996 đã chỉ ra rằng hàm Hilbert không vượt quá hàm ban đầu khi nhiễu. Hơn nữa, họ đã chỉ ra rằng hàm Hilbert của $R/(f_1,...,f_n)$ và $R/(f_1+\epsilon_1,...,f_n+\epsilon_n)$ bằng nhau dưới nhiễu nhỏ nếu thỏa mãn hai điều kiện: (a) dãy $f_1,...,f_n$ là dãy lọc chính quy; (b) vành $R/(f_1,...,f_n)$ là vành Cohen-Macaulay suy rộng. Nhắc lại rằng, cho $(R,\mathfrak{m})$ là vành Noether địa phương, một phần tử $f$ được gọi là phần tử *lọc chính quy* nếu $f\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\operatorname{Ass}R\setminus\{\mathfrak{m}\}$; dãy các phần tử $f_1,...,f_n$ được gọi là *dãy lọc chính quy* nếu với mọi $0\leq i<n$, ảnh của $f_{i+1}$ trong $R/(f_1,...,f_i)$ là phần tử lọc chính quy. Khái niệm dãy lọc chính quy được đưa ra bởi N.T. Cường, N.V. Trung và Schenzel năm 1978 khi nghiên cứu về lớp môđun Cohen-Macaulay suy rộng. Srinivas và Trivedi cũng đưa ra giả thuyết hàm Hilbert cũng bảo toàn qua nhiễu đối với trường hợp $f_1,...,f_n$ là dãy lọc chính quy và $R$ là vành bất kỳ.

## Một số kiến thức chuẩn bị


<div class="theorem-box">
  <div class="theorem-title">Definition</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, phần tử $f\in R$ được gọi là phần tử *lọc chính quy* nếu $f\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\operatorname{Ass}R\setminus\{\mathfrak{m}\}$. Một dãy các phần tử $f_1,...,f_r\in R$ được gọi là *dãy lọc chính quy* nếu với mọi $i=0,...,r-1$, ảnh của $f_{i+1}$ trong $R/(f_1,...,f_{i})$ là phần tử lọc chính quy.
</div>

\begin{remark}
\begin{enumerate}
	\item Từ Định lý trành nguyên tố, ta có thể chọn một dãy lọc chính quy có độ dài bất kỳ. 
	\item Phần tử $f$ là phần tử lọc chính quy trên $(R,\mathfrak{m})$ tương đương với $\operatorname{Supp}(0:_Rf)\subseteq\{\mathfrak{m}\}$. Thật vậy, giả sử $\mathfrak{p}\in\operatorname{Supp}(0:f)$ và $\mathfrak{p}\neq\mathfrak{m}$. Nếu $\mathfrak{p}\in\text{MinSupp}(0:f)\subseteq\text{MinSupp}R\subseteq\operatorname{Ass}R$, tức $f\notin\mathfrak{p}$, do đó $(0:f)_\mathfrak{p}=0$ (mâu thuẫn). Nếu $\mathfrak{p}\notin\text{MinSupp}(0:f)$, tồn tại $\mathfrak{q}\in\text{MinSupp}(0:f)$ sao cho $\mathfrak{q}\subsetneq\mathfrak{p}$, điều này kéo theo $(0:f)_\mathfrak{q}=0$, hay $\mathfrak{q}\notin\operatorname{Supp}(0:f)$ (mâu thuẫn). Ngược lại, giả sử $\operatorname{Supp}(0:f)\subseteq\{\mathfrak{m}\}$ và $f$ không là phần tử lọc chính quy, tức tồn tại $\mathfrak{m}\neq\mathfrak{p}\in\operatorname{Ass}R$ sao cho $f\in\mathfrak{p}$. Vì $p\in\operatorname{Ass}R$ nên tồn tại $r\in R$ sao cho $\mathfrak{p}=(0:r)$. Từ $f\in\mathfrak{p}$ ta được $rf=0$, hay $r\in(0:f)$. Địa phương hóa $(0:f)$ tại $\mathfrak{p}$, rõ ràng $r/1\neq0$ vì nếu $r/1=0$, tồn tại $s\notin\mathfrak{p}$ sao cho $rs=0$, tức $s\in(0:r)=\mathfrak{p}$ (mâu thuẫn).
	\item Phần tử $f$ là phần tử lọc chính quy trên $(R,\mathfrak{m})$ tương đương với tồn tại $n\gg0$ sao cho $(0:f)\subseteq(0:\mathfrak{m}^n)$. Thật vậy, vì $f$ là phần tử lọc chính quy nên $\operatorname{Supp}(0:f)\subseteq\{\mathfrak{m}\}$, hay $\dim(0:f)=0$ và $\ell(0:f)<0$. Điều này kéo theo tồn tại $n\gg0$ sao cho $\mathfrak{m}^n(0:f)=0$, tức $(0:f)\subseteq(0:\mathfrak{m}^n)$. Ngược lại, giả sử $f$ không là phần tử lọc chính quy, tức tồn tại $\mathfrak{p}\in\operatorname{Ass}R\setminus\{\mathfrak{m}\}$ sao cho $f\in\mathfrak{p}$. Vì $\mathfrak{p}\in\operatorname{Ass}R$ nên tồn tại $0\neq r$ sao cho $\mathfrak{p}=(0:r)$, điều này kéo theo $r\in(0:f)\subseteq(0:\mathfrak{m}^n)$. Vậy $\mathfrak{m}^n\subseteq(0:r)=\mathfrak{p}\subseteq\mathfrak{m}$, lấy căn các vế ta được $\mathfrak{p}=\mathfrak{m}$ (mâu thuẫn).
\end{enumerate}
\end{remark}
Ta nhắc lại Bổ đề Artin-Rees.

<div class="theorem-box">
  <div class="theorem-title">Theorem</div>
  [Bổ đề Artin-Rees]
Cho $R$ là vành Noether và $J$ là ideal của $R$ và $M$ là một $R-$module hữu hạn sinh. Với $N$ là module con của $N$, khi đó tồn tại số nguyên dương $k$ sao cho với mọi $n\geq k$ thì

<div class="math-scroll">

$$J^nM\cap N=J^{n-k}(J^{k}M\cap N).$$

</div>

</div>

Với trường hợp $M=R$ và $N=I$ là ideal của $R$, Bổ đề Artin-Rees được phát biểu lại: Cho $R$ là vành Noether và $I,J$ là các ideal của $R$. Khi đó tồn tại số nguyên dương $k$ sao cho với mọi $n\geq k$ thì

<div class="math-scroll">

$$J^n\cap N=J^{n-k}(J^{k}\cap I).$$

</div>


<div class="theorem-box">
  <div class="theorem-title">Corollary</div>
  [Định lý giao Krull]
Cho $R$ là vành Noether, $I$ là ideal của $R$ nằm trong căn Jacobson của $R$, khi đó $\bigcap\limits_{n\geq0}I^n=0$.
</div>


*Chứng minh.* Đặt $J=\bigcap\limits_{n\geq0}I^n$, áp dụng Bổ đề Artin-Rees, tồn tại số nguyên dương $k$ sao cho với mọi $n\geq k$ thì

<div class="math-scroll">

$$I^n\cap J=I^{n-k}(I^k\cap J)\Rightarrow J=I^{n-k}J.$$

</div>

Áp dụng Bổ đề Nakayama ta được $J=0$. $\blacksquare$


<div class="theorem-box">
  <div class="theorem-title">Definition</div>
  Cho $R$ là vành Noether, $J$ là ideal của $R$ và $N\subset M$ là các $R-$module hữu hạn sinh. *Số Artin-Rees*, ký hiệu $\text{ar}(J,N\subset M)$ là số nguyên đương $s$ bé nhất sao cho với mọi $n\geq s$ thì 

<div class="math-scroll">

$$J^nM\cap N=J^{n-s}(J^{s}M\cap N).$$

</div>

Nếu $I\subset R$ là ideal, ta ký hiệu $\text{ar}_J(I)$ thay cho $\text{ar}(J,I\subset R)$.
</div>


## Kết quả chính


<div class="theorem-box">
  <div class="theorem-title">Lemma</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $f$ là phần tử lọc chính quy của $R$. Khi đó, tồn tại $N\gg0$ sao cho với mọi $\epsilon\in\mathfrak{m}^N$ thì $f+\epsilon$ là phần tử lọc chính quy của $R$.
</div>


*Chứng minh.* Vì $f$ là phần tử lọc chính quy nên $f\notin\mathfrak{p}$ với mọi $\mathfrak{p}\in\operatorname{Ass}R\setminus\{\mathfrak{m}\}$. Với mỗi $\mathfrak{m}\neq\mathfrak{p}\in\operatorname{Ass}R$, theo Định lý giao Krull, khi đó 

<div class="math-scroll">

$$\bigcap\limits_{n\geq0}(\mathfrak{p}+\mathfrak{m}^n)=\mathfrak{p}+\bigcap\limits_{n\geq0}\mathfrak{m}^n=\mathfrak{p}.$$

</div>

Điều này kéo theo tồn tại $n_\mathfrak{p}$ sao cho $f+\epsilon\notin\mathfrak{p}$ với mọi $\epsilon\in\mathfrak{m}^{n_\mathfrak{p}}$ (nếu trái lại, với mỗi $n$, tồn tại $\epsilon_n$ sao cho $f+\epsilon_n\in\mathfrak{p}$, hay $f=(f+\epsilon_n)-\epsilon_n\in\mathfrak{p}+\mathfrak{m}^{n}$, do đó $f\in\bigcap\limits_{n\geq0}(\mathfrak{p}+\mathfrak{m}^n)=\mathfrak{p}$, mâu thuẫn). Cuối cùng, đặt $N=\max\{n_\mathfrak{p}\mid\mathfrak{p}\in\operatorname{Ass}R\setminus\{\mathfrak{m}\}\}$ ta có điều cần chứng minh. $\blacksquare$


<div class="theorem-box">
  <div class="theorem-title">Lemma</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương và $f_1,...,f_r$ là dãy lọc chính quy của $R$. Khi đó, tồn tại $N\gg0$ sao cho với mọi $\epsilon_1,...,\epsilon_r\in\mathfrak{m}^N$ thì $f_1+\epsilon_1,...,f_r+\epsilon_r$ là dãy lọc chính quy của $R$.
</div>


<div class="theorem-box">
  <div class="theorem-title">Lemma</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f_1,...,f_r\in R$ và $J$ là ideal của $R$. Ký hiệu $k=\text{\rm ar}_J((f_1,...,f_r))$. Khi đó, với mọi $\epsilon_1,...,\epsilon_r\in J^{k+1}$, ta có toàn cấu

<div class="math-scroll">

$$\text{\rm gr}_J(R/(f_1,...,f_r))\twoheadrightarrow \text{\rm gr}_J(R/(f_1+\epsilon_1,...,f_r+\epsilon_r)).$$

</div>

</div>


*Chứng minh.* Nhắc lại rằng với $J$ là ideal của $R$, vành phân bậc liên kết của xác định bởi

<div class="math-scroll">

$$\operatorname{gr}_J\left(\dfrac{R}{(f_1,...,f_r)}\right)=\bigoplus\limits_{n\geq0}\dfrac{J^{n}\dfrac{R}{(f_1,...,f_r)}}{J^{n+1}\dfrac{R}{(f_1,...,f_r)}}
=\bigoplus\limits_{n\geq0}\dfrac{J^{n}+(f_1,...,f_r)}{J^{n+1}+(f_1,...,f_r)},$$

</div>

và 

<div class="math-scroll">

$$\operatorname{gr}_J\left(\dfrac{R}{(f_1+\epsilon_1,...,f_r+\epsilon_r)}\right)=\bigoplus\limits_{n\geq0}\dfrac{J^{n}\dfrac{R}{(f_1+\epsilon_1,...,f_r+\epsilon_r)}}{J^{n+1}\dfrac{R}{(f_1+\epsilon_1,...,f_r+\epsilon_r)}}
=\bigoplus\limits_{n\geq0}\dfrac{J^{n}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}{J^{n+1}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}.$$

</div>

Do đó, để chứng minh tồn tại toàn cấu $\text{\rm gr}_J(R/(f_1,...,f_r))\twoheadrightarrow \text{\rm gr}_J(R/(f_1+\epsilon_1,...,f_r+\epsilon_r))$, ta chứng minh với mỗi $n\geq0$, tồn tại toàn cấu 
<div class="math-scroll">

$$\dfrac{J^{n}+(f_1,...,f_r)}{J^{n+1}+(f_1,...,f_r)}\twoheadrightarrow\dfrac{J^{n}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}{J^{n+1}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}.$$

</div>

Rõ ràng, với $n\leq k+1$ thì $\epsilon_1,...,\epsilon_r\in J^{k+1}\subseteq J^n$, do đó $J^{n}+(f_1,...,f_r)=J^{n}+(f_1+\epsilon_1,...,f_r+\epsilon_r)$, tức ta luôn có đẳng cấu 
<div class="math-scroll">

$$\dfrac{J^{n}+(f_1,...,f_r)}{J^{n+1}+(f_1,...,f_r)}\cong\dfrac{J^{n}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}{J^{n+1}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}~\forall n\leq k+1.$$

</div>


Áp dụng Định lý đẳng cấu thứ hai (Ghi chú: Với $A,B$ là các module con của $R-$module $M$, khi đó $\dfrac{A+B){B}\cong \dfrac{A}{A\cap B}$.} với $A=J^{n}$ và $B=J^{n+1}+(f_1,...,f_r)$, trong đó $A+B=J^{n}+(f_1,...,f_r),A\cap B=J^{n}\cap(J^{n+1}+(f_1,...,f_r))=J^{n}\cap(f_1,...,f_r)+J^{n+1}$, ta được

<div class="math-scroll">

$$\dfrac{J^{n}+(f_1,...,f_r)}{J^{n+1}+(f_1,...,f_r)}\cong \dfrac{J^{n}}{J^{n}\cap(f_1,...,f_r)+J^{n+1}}.$$

</div>

Hoàn toàn tương tự, ta có $\dfrac{J^{n}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}{J^{n+1}+(f_1+\epsilon_1,...,f_r+\epsilon_r)}\cong \dfrac{J^{n}}{J^{n}\cap(f_1+\epsilon_1,...,f_r+\epsilon_r)+J^{n+1}}$. Điều này kéo theo, để chứng minh toàn cấu trên, ta chứng minh với mọi $n\geq k+1$ thì

<div class="math-scroll">

$$J^{n}\cap(f_1,...,f_r)+J^{n+1}\subseteq J^{n}\cap(f_1+\epsilon_1,...,f_r+\epsilon_r)+J^{n+1}.$$

</div>

Với $k=\text{\rm ar}_J((f_1,...,f_r))$, khi đó với mỗi $n\geq k$ thì
$J^n\cap(f_1,...,f_r)=J^{n-k}(J^k\cap (f_1,...,f_r))$. Điều này kéo theo

<div class="math-scroll">

$$\begin{aligned}
J^n\cap(f_1,...,f_r)+J^{n+1}&=J^{n-k}(J^k\cap (f_1,...,f_r))+J^{n+1}\\
	&=J^{n-k}\left(J^k\cap (f_1,...,f_r)+J^{k+1}\right)\\
	&=J^{n-k}\left(J^k\cap(f_1,...,f_r)+J^{k+1})\right)\\
	&=J^{n-k}\left(J^k\cap(f_1+\epsilon_1,...,f_r+\epsilon_r)+J^{k+1})\right)\\
	&=J^{n-k}\left(J^k\cap(f_1+\epsilon_1,...,f_r+\epsilon_r)\right)+J^{n+1}\\
	&\subseteq J^n\cap(f_1+\epsilon_1,...,f_r+\epsilon_r)+J^{n+1}.
\end{aligned}$$

</div>

Bổ đề được chứng minh. $\blacksquare$


<div class="theorem-box">
  <div class="theorem-title">Theorem</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f$ là phần tử lọc chính quy và $h$ là số nguyên dương thỏa mãn $(0:f)\subseteq(0:\mathfrak{m}^h)$. Với $J$ là ideal của $R$ sao cho $(f)+J$ là ideal $\mathfrak{m}-$nguyên sơ và $t$ là số nguyên dương sao cho $\mathfrak{m}^t\subseteq(f)+J$. Đặt $k=\text{\rm ar}_J(f)$ và $N=\max\{t(k+1),h\}$, khi đó với mọi $\epsilon\in N$, ta có

<div class="math-scroll">

$$\text{\rm gr}_J(R/(f))\cong\text{\rm gr}_J(R/(f+\epsilon)).$$

</div>

</div>


*Chứng minh.* Với định nghĩa $N$, rõ ràng $(f)+J=(f+\epsilon)+J$ với mọi $\epsilon\in\mathfrak{m}^N$ và $f.\epsilon=0$. Đặt $I=(f)+J$, với mỗi $n\geq1$, ta có

<div class="math-scroll">

$$I^n=\left((f)+J\right)^n=J^n+f(J^{n-1}+J^{n-2}f+...+f^{n-1})=J^n+fI^{n-1}.$$

</div>

Với mỗi $n\geq k$, ta có

<div class="math-scroll">

$$\begin{aligned}
I^{n}\cap(f)=\left(J^n+fI^{n-1}\right)\cap(f)
	&=J^n\cap(f)+fI^{n-1}\\
	&=J^{n-k}(J^k\cap(f))+fI^{n-k}I^{k-1}\\
	&=J^{n-k}(J^k\cap(f)+fI^{k-1})\\
	&=J^{n-k}((f)\cap(J^k+fI^{k-1}))=J^{n-k}(f\cap I^{k})\subseteq I^{n-k}(f\cap I^{k}).
\end{aligned}$$

</div>

Điều này kéo theo $I^n\cap(f)=I^{n-k}(f\cap I^{k})$ với mọi $n\geq k$, tức $\text{ar}_I(f)\leq\text{ar}_J(f)$. Hơn nữa,

<div class="math-scroll">

$$\operatorname{gr}_J(R/(f))=\bigoplus\limits_{n\geq0}\dfrac{J^n+(f)}{J^{n+1}+(f)}=\bigoplus\limits_{n\geq0}\dfrac{I^n+(f)}{I^{n+1}+(f)}=\operatorname{gr}_I(R/(f)).$$

</div>

Do đó, không mất tính tổng quát, ta xét $J$ là ideal $\mathfrak{m}-$nguyên sơ chứa $f$.

Theo Bổ đề 3.3, tồn tại $n\gg0$ sao cho ta luôn có các toàn cấu

<div class="math-scroll">

$$\dfrac{J^{n}+(f)}{J^{n+1}+(f)}\twoheadrightarrow\dfrac{J^{n}+(f+\epsilon)}{J^{n+1}+(f+\epsilon)}~\forall\epsilon\in\mathfrak{m}^n.$$

</div>

Lại có 

<div class="math-scroll">

$$\ell\left(\dfrac{R}{(f,J^n)}\right)=\sum\limits_{i=0}^n\ell\left(\dfrac{J^{n}+(f)}{J^{n+1}+(f)}\right)~\text{và}~\ell\left(\dfrac{R}{(f+\epsilon,J^n)}\right)=\sum\limits_{i=0}^n\ell\left(\dfrac{J^{n}+(f+\epsilon)}{J^{n+1}+(f+\epsilon)}\right).$$

</div>

Điều này kéo theo $\text{\rm gr}_J(R/(f))\cong\text{\rm gr}_J(R/(f+\epsilon))$ khi và chỉ khi $\ell\left(\dfrac{R}{(f,J^n)}\right)=\ell\left(\dfrac{R}{(f+\epsilon,J^n)}\right)$ với $n\gg0$. Với $\epsilon\in N$, rõ ràng ta luôn có

<div class="math-scroll">

$$\ell\left(\dfrac{J^{n}+(f)}{J^{n+1}+(f)}\right)\geq\ell\left(\dfrac{J^{n}+(f+\epsilon)}{J^{n+1}+(f+\epsilon)}\right)\Leftrightarrow\ell\left(\dfrac{R}{(f,J^n)}\right)\geq\ell\left(\dfrac{R}{(f+\epsilon,J^n)}\right)~\text{với}~n\gg0.$$

</div>


Xét dãy khớp ngắn 
<div class="math-scroll">

$$0\to\dfrac{(J^n:f)}{J^n}\to \dfrac{R}{J^n}\xrightarrow{f}\dfrac{R}{J^n}\to\dfrac{R}{(f,J^n)}\to0$$

</div>

ta có $\ell\left(\dfrac{R}{(f,J^n)}\right)=\ell\left(\dfrac{(J^n:f)}{J^n}\right)$. Hoàn toàn tương tự, ta có $\ell\left(\dfrac{R}{(f+\epsilon,J^n)}\right)=\ell\left(\dfrac{(J^n:f+\epsilon)}{J^n}\right)$.

Với mỗi $n\geq k$, $J^n\cap(f)=J^{n-k}(J^k\cap(f))$, do đó $f(J^n:f)=fJ^{n-k}(J^k:f)$, điều này kéo theo $J^n:f\subseteq J^{n-k}(J^k:f)+(0:f)$. Chiều ngược của bao hàm thức là hiển nhiên nên ta có 

<div class="math-scroll">

$$J^n:f= J^{n-k}(J^k:f)+(0:f)\subseteq J^{n-k}+(0:f)$$

</div>

với mọi $n\geq k$. Từ $\epsilon\in\mathfrak{m}^N,\epsilon\in J^k$ và $\epsilon(0:f)=0$ ta được 

<div class="math-scroll">

$$J^n:f\subseteq (J^n:\epsilon)\Rightarrow (J^n:f)=(J^n:f)\cap(J^n:\epsilon)=(J^n:(f,\epsilon))\subseteq(J^n:(f+\epsilon)).$$

</div>

Vậy $\ell\left(\dfrac{R}{(f,J^n)}\right)=\ell\left(\dfrac{J^n:f}{J^n}\right)\leq\ell\left(\dfrac{J^n:(f+\epsilon)}{J^n}\right)=\ell\left(\dfrac{R}{(f+\epsilon,J^n)}\right)$ với mọi $n\geq k$ và $\epsilon\in\mathfrak{m}^N$, tức ta có điều cần chứng minh. $\blacksquare$


<div class="theorem-box">
  <div class="theorem-title">Corollary</div>
  Cho $(R,\mathfrak{m})$ là vành Noether địa phương, $f$ là phần tử lọc chính quy và $J$ là ideal thỏa mãn $(f)+J$ là ideal $\mathfrak{m}-$nguyên sơ. Khi đó tồn tại $N\gg0$ sao cho với mọi $\epsilon\in\mathfrak{m}^N$

<div class="math-scroll">

$$H_{J,R/(f)}(n)=H_{J,R/(f+\epsilon)}(n).$$

</div>

</div>
