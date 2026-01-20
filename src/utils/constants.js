// Danh sách packages được phép
export const ALLOWED_PACKAGES = [
  'amsmath',
  'amssymb',
  'amsfonts',
  'amsthm',
  'tikz',
  'pgfplots',
  'tkz-tab',
  'tkz-euclide',
  'xcolor',
  'graphicx',
  'float',
  'caption',
  'geometry',
  'fancyhdr',
  'hyperref',
  'enumitem',
  'multicol',
  'multirow',
  'array',
  'tabularx',
  'booktabs',
  'longtable',
  'mathtools',
  'cancel',
  'siunitx',
  'vietnam',
  'ex_test',
  'tcolorbox',
  'tikz-3dplot',
  'setspace',
  'eso-pic',
  'titlesec',
  'lastpage',
];

// Template ex_test với màu teal - có lời giải
export const EX_TEST_TEMPLATE = `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{vietnam}
\\usepackage{amsmath,amssymb,mathrsfs,esvect,xcolor}
\\usepackage{enumerate}
\\def\\H{\\bfseries\\fontfamily{pag}\\selectfont}
\\def\\mau{teal}
\\def\\tren{1.5}\\def\\duoi{1.5}\\def\\trai{1.5}\\def\\phai{1.5} 
\\usepackage[top=\\tren cm, bottom=\\duoi cm, left=\\trai cm, right=\\phai cm]{geometry}
\\usepackage[loigiai]{ex_test}
%%%%%%%%%%%%% Thông tin tiêu đề
\\def\\duoitrai{Đề KTTX số 1}
\\def\\duoiphai{Mr.Phúc Math}
\\usepackage[most]{tcolorbox}
\\usepackage{fancyhdr}
\\usepackage{tkz-euclide}
\\usepackage{setspace}
\\setstretch{1.35}
\\usepackage{tikz}
\\usepackage{tkz-tab}
\\usetikzlibrary{shapes,shapes.geometric,arrows,calc,intersections,angles,patterns,decorations.pathmorphing,backgrounds,positioning,fit,matrix}
%Lệnh viết tắt
\\newcommand{\\hoac}[1]{\\left[\\begin{aligned}#1\\end{aligned}\\right.}
\\newcommand{\\heva}[1]{\\left\\{\\begin{aligned}#1\\end{aligned}\\right.}
\\everymath{\\displaystyle}
%%%%%%%%%%%%
\\renewtheorem{ex}{\\H\\color{\\mau}Câu}
\\newtheorem{vd}{\\H\\color{\\mau}Ví dụ}
\\newtheorem{bt}{\\H\\color{\\mau} Bài}
\\def\\loigiaiEX{\\tikz[]{
    \\draw (0,0)++(0.5*\\textwidth,0) node[inner sep=0pt] {\\H\\color{\\mau}\\strut Lời giải.};}\\vspace*{-2mm}}
\\def\\qedEX{\\color{\\mau}\\ensuremath{\\square}}
%%%%%%% Định nghĩa lại A.B.C.D
\\renewcommand*\\circled[1]{\\tikz[baseline=(char.base)]{
    \\node[shape=circle,draw=\\mau,fill=\\mau,inner sep=1pt] (char) {#1};}}
\\renewcommand{\\TrueEX}{\\stepcounter{dapan}{\\circEX{\\textbf{\\H\\color{white}\\Alph{dapan}}}} \\ignorespaces}
\\renewcommand{\\FalseEX}{\\stepcounter{dapan}{\\circled{\\textbf{\\H\\color{white}\\Alph{dapan}}}} \\ignorespaces}
\\renewcommand*\\circEX[1]{\\tikz[baseline=(char.base)]{\\node[shape=circle,draw=red,inner sep=1pt,fill=red] (char) {\\bf\\H\\color{white} #1};}}
%%%%%%%
\\renewcommand{\\baselinestretch}{1.4}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
\\textbf{\\H\\color{\\mau}\\Large ĐỀ KIỂM TRA THƯỜNG XUYÊN SỐ 1}\\\\[5pt]
\\textit{Môn: Toán 12 -- Thời gian: 45 phút}
\\end{center}

%=== CÂU HỎI TRẮC NGHIỆM ===
\\begin{ex}
Tính giới hạn $\\lim\\limits_{x \\to 1} \\dfrac{x^2 - 1}{x - 1}$.
\\choice
{$0$}
{$1$}
{\\True $2$}
{Không tồn tại}
\\loigiai{
Ta có: $\\lim\\limits_{x \\to 1} \\dfrac{x^2 - 1}{x - 1} = \\lim\\limits_{x \\to 1} \\dfrac{(x-1)(x+1)}{x - 1} = \\lim\\limits_{x \\to 1} (x+1) = 2$.
}
\\end{ex}

\\begin{ex}
Cho hàm số $y = x^3 - 3x + 2$. Hàm số đồng biến trên khoảng nào?
\\choice
{$(-\\infty; -1)$}
{$(-1; 1)$}
{\\True $(-\\infty; -1) \\cup (1; +\\infty)$}
{$(1; +\\infty)$}
\\loigiai{
Ta có $y' = 3x^2 - 3 = 3(x^2 - 1)$.

$y' > 0 \\Leftrightarrow x^2 > 1 \\Leftrightarrow x < -1$ hoặc $x > 1$.

Vậy hàm số đồng biến trên $(-\\infty; -1) \\cup (1; +\\infty)$.
}
\\end{ex}

\\begin{ex}
Tính tích phân $I = \\int_0^1 x e^x \\, dx$.
\\choice
{$e - 1$}
{$e + 1$}
{$e$}
{\\True $1$}
\\loigiai{
Đặt $\\heva{u = x \\\\ dv = e^x dx} \\Rightarrow \\heva{du = dx \\\\ v = e^x}$

$I = x e^x \\Big|_0^1 - \\int_0^1 e^x dx = e - (e - 1) = 1$.
}
\\end{ex}

\\begin{ex}
Giải phương trình $\\log_2(x+1) + \\log_2(x-1) = 3$.
\\choice
{$x = 2$}
{\\True $x = 3$}
{$x = 4$}
{$x = 5$}
\\loigiai{
Điều kiện: $x > 1$.

$\\log_2(x+1) + \\log_2(x-1) = 3$

$\\Leftrightarrow \\log_2[(x+1)(x-1)] = 3$

$\\Leftrightarrow x^2 - 1 = 8 \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = 3$ (thỏa ĐK).
}
\\end{ex}

\\end{document}`;

// Template ex_test không lời giải (đề thi)
export const EX_TEST_DETHI_TEMPLATE = `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{vietnam}
\\usepackage{amsmath,amssymb,mathrsfs,esvect,xcolor}
\\usepackage{enumerate}
\\def\\H{\\bfseries\\fontfamily{pag}\\selectfont}
\\def\\mau{teal}
\\def\\tren{1.5}\\def\\duoi{1.5}\\def\\trai{1.5}\\def\\phai{1.5} 
\\usepackage[top=\\tren cm, bottom=\\duoi cm, left=\\trai cm, right=\\phai cm]{geometry}
\\usepackage[dethi]{ex_test}
%%%%%%%%%%%%% Thông tin
\\usepackage[most]{tcolorbox}
\\usepackage{fancyhdr}
\\usepackage{tkz-euclide}
\\usepackage{setspace}
\\setstretch{1.35}
\\usepackage{tikz}
\\usepackage{tkz-tab}
\\usetikzlibrary{shapes,shapes.geometric,arrows,calc,intersections,angles,patterns,decorations.pathmorphing,backgrounds,positioning,fit,matrix}
%Lệnh viết tắt
\\newcommand{\\hoac}[1]{\\left[\\begin{aligned}#1\\end{aligned}\\right.}
\\newcommand{\\heva}[1]{\\left\\{\\begin{aligned}#1\\end{aligned}\\right.}
\\everymath{\\displaystyle}
%%%%%%%%%%%%
\\renewtheorem{ex}{\\H\\color{\\mau}Câu}
\\def\\qedEX{\\color{\\mau}\\ensuremath{\\square}}
%%%%%%% Định nghĩa lại A.B.C.D
\\renewcommand*\\circled[1]{\\tikz[baseline=(char.base)]{
    \\node[shape=circle,draw=\\mau,fill=\\mau,inner sep=1pt] (char) {#1};}}
\\renewcommand{\\TrueEX}{\\stepcounter{dapan}{\\circEX{\\textbf{\\H\\color{white}\\Alph{dapan}}}} \\ignorespaces}
\\renewcommand{\\FalseEX}{\\stepcounter{dapan}{\\circled{\\textbf{\\H\\color{white}\\Alph{dapan}}}} \\ignorespaces}
\\renewcommand*\\circEX[1]{\\tikz[baseline=(char.base)]{\\node[shape=circle,draw=\\mau,inner sep=1pt,fill=\\mau] (char) {\\bf\\H\\color{white} #1};}}
%%%%%%%
\\renewcommand{\\baselinestretch}{1.4}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
\\textbf{\\H\\color{\\mau}\\Large ĐỀ KIỂM TRA}\\\\[5pt]
\\textit{Môn: Toán 12 -- Thời gian: 45 phút}
\\end{center}

%=== THÊM CÂU HỎI TẠI ĐÂY ===
\\begin{ex}
Tính giới hạn $\\lim\\limits_{x \\to 1} \\dfrac{x^2 - 1}{x - 1}$.
\\choice
{$0$}
{$1$}
{\\True $2$}
{Không tồn tại}
\\end{ex}

\\begin{ex}
Cho hàm số $y = x^3 - 3x + 2$. Hàm số đồng biến trên khoảng nào?
\\choice
{$(-\\infty; -1)$}
{$(-1; 1)$}
{\\True $(-\\infty; -1) \\cup (1; +\\infty)$}
{$(1; +\\infty)$}
\\end{ex}

\\end{document}`;

// Các nguồn mẫu
export const SAMPLE_SOURCES = [
  {
    id: 'ex-test-loigiai',
    name: '📝 Đề thi + Lời giải',
    category: 'Ex_Test (Trắc nghiệm)',
    code: EX_TEST_TEMPLATE,
  },
  {
    id: 'ex-test-dethi',
    name: '📋 Đề thi (không lời giải)',
    category: 'Ex_Test (Trắc nghiệm)',
    code: EX_TEST_DETHI_TEMPLATE,
  },
  {
    id: 'tikz-basic',
    name: 'TikZ Cơ bản',
    category: 'TikZ',
    code: `\\draw[thick,->] (0,0) -- (4,0) node[right] {$x$};
\\draw[thick,->] (0,0) -- (0,3) node[above] {$y$};
\\draw[blue,thick] (0,0) -- (3,2);
\\fill[red] (1.5,1) circle (3pt) node[above right] {$P$};`,
  },
  {
    id: 'tikz-graph',
    name: 'Đồ thị hàm số',
    category: 'TikZ',
    code: `\\begin{tikzpicture}[scale=0.8]
\\draw[->] (-3,0) -- (3,0) node[right] {$x$};
\\draw[->] (0,-2) -- (0,5) node[above] {$y$};
\\draw[blue,thick,domain=-2:2,samples=50] plot (\\x, {\\x*\\x});
\\draw[red,thick,domain=-2.5:2.5] plot (\\x, {\\x+1});
\\node[blue] at (1.8,4) {$y=x^2$};
\\node[red] at (2.2,2.8) {$y=x+1$};
\\foreach \\x in {-2,-1,1,2} {
  \\draw (\\x,0.1) -- (\\x,-0.1) node[below] {\\small $\\x$};
}
\\end{tikzpicture}`,
  },
  {
    id: 'tikz-bbt',
    name: 'Bảng biến thiên',
    category: 'TikZ',
    code: `\\begin{tikzpicture}
\\tkzTabInit[lgt=2,espcl=2.5]
{$x$/1, $f'(x)$/1, $f(x)$/2}
{$-\\infty$, $-1$, $1$, $+\\infty$}
\\tkzTabLine{, +, z, -, z, +,}
\\tkzTabVar{-/$-\\infty$, +/$2$, -/$-2$, +/$+\\infty$}
\\end{tikzpicture}`,
  },
  {
    id: 'full-simple',
    name: 'Document đơn giản',
    category: 'Full Document',
    code: `\\documentclass[12pt]{article}
\\begin{document}

Hello World!

This is a simple LaTeX document.

$$E = mc^2$$

\\end{document}`,
  },
  {
    id: 'full-vn',
    name: 'Tiếng Việt',
    category: 'Full Document',
    code: `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{vietnam}
\\usepackage{amsmath,amssymb}

\\begin{document}

\\section{Giới thiệu}
Đây là tài liệu tiếng Việt sử dụng gói \\texttt{vietnam.sty}.

\\section{Bài toán}
Cho hàm số $f(x) = x^3 - 3x + 2$.

\\begin{enumerate}
\\item Tìm tập xác định của hàm số.
\\item Tính đạo hàm $f'(x)$.
\\item Giải phương trình $f(x) = 0$.
\\end{enumerate}

\\textbf{Lời giải:}
\\begin{itemize}
\\item Tập xác định: $\\mathcal{D} = \\mathbb{R}$
\\item Đạo hàm: $f'(x) = 3x^2 - 3$
\\end{itemize}

\\end{document}`,
  },
  {
    id: 'full-exam',
    name: 'Đề thi (cơ bản)',
    category: 'Full Document',
    code: `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{vietnam}
\\usepackage{amsmath,amssymb}
\\usepackage[margin=2cm]{geometry}

\\begin{document}

\\begin{center}
\\textbf{ĐỀ KIỂM TRA GIỮA KỲ}\\\\
Môn: Toán 12 - Thời gian: 45 phút
\\end{center}

\\textbf{Câu 1.} (2 điểm) Tính giới hạn:
$$\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$$

\\textbf{Câu 2.} (3 điểm) Cho hàm số $y = x^3 - 3x^2 + 4$.
\\begin{enumerate}
\\item[(a)] Tìm các khoảng đơn điệu của hàm số.
\\item[(b)] Tìm cực trị của hàm số.
\\end{enumerate}

\\textbf{Câu 3.} (3 điểm) Tính tích phân:
$$I = \\int_0^1 x e^x \\, dx$$

\\textbf{Câu 4.} (2 điểm) Giải phương trình:
$$\\log_2(x+1) + \\log_2(x-1) = 3$$

\\vfill
\\begin{center}
--- Hết ---
\\end{center}

\\end{document}`,
  },
  {
    id: 'full-math',
    name: 'Công thức toán học',
    category: 'Full Document',
    code: `\\documentclass[12pt]{article}
\\usepackage{amsmath,amssymb,amsthm}
\\usepackage[margin=2.5cm]{geometry}

\\newtheorem{theorem}{Theorem}

\\begin{document}

\\section{Calculus Formulas}

\\subsection{Derivatives}
The derivative of $f(x) = x^n$ is:
$$f'(x) = nx^{n-1}$$

\\subsection{Integration}
Integration by parts formula:
$$\\int u\\,dv = uv - \\int v\\,du$$

\\subsection{Limits}
$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$$

\\begin{theorem}
For any continuous function $f$ on $[a,b]$:
$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$
where $F$ is an antiderivative of $f$.
\\end{theorem}

\\end{document}`,
  },
];

// Compile modes
export const COMPILE_MODES = [
  { value: 'auto', label: 'Auto (Tự phát hiện)' },
  { value: 'tikz', label: 'TikZ (Standalone)' },
  { value: 'body', label: 'Body (Wrap Article)' },
  { value: 'full', label: 'Full Document' },
];

// Output formats
export const OUTPUT_FORMATS = [
  { value: 'pdf', label: 'PDF' },
  { value: 'png', label: 'PNG' },
];

// Câu hỏi ex_test mẫu để copy
export const EX_TEST_QUESTION_TEMPLATE = `
\\begin{ex}
% Nội dung câu hỏi ở đây
Tính đạo hàm của hàm số $y = x^2 + 2x$.
\\choice
{$y' = x + 2$}
{\\True $y' = 2x + 2$}
{$y' = 2x$}
{$y' = x^2 + 2$}
\\loigiai{
Ta có $y' = (x^2)' + (2x)' = 2x + 2$.
}
\\end{ex}
`;
