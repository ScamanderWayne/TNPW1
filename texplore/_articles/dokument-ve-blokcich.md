---
layout: article
title: "Dokument ve blocích"
excerpt: "První pokus o vytvoření LaTeX šablony s vizuálně oddělenými bloky textu. Popis preambule, vlastních příkazů a použití mdframed pro barevné sekce."
category: "Šablona"
tags: ["ukázky"]
date: 2025-06-20
author: "Autor"
isFeatured: false
---

{% raw %}

Toto byl první pokus o vytvoření dokumentu v LaTeXu, kde byl text řazen do vizuálně oddělených bloků. Výsledek vypadal natolik dobře, že z něj vznikl další template pro běžné použití.

## Preambule

```latex
\documentclass{article}
\usepackage[czech]{babel}
\usepackage{geometry}
\geometry{a4paper, margin=2cm}
\usepackage{enumitem}
\usepackage{parskip}
\usepackage{nopageno}
\usepackage{xcolor}
\usepackage[enable]{darkmode}
\usepackage{mdframed}
\usepackage{lmodern}
\usepackage[fixed]{fontawesome5}
```

- `\documentclass{article}`: klasická třída pro články a krátké dokumenty.
- `\usepackage[czech]{babel}`: podpora českého jazyka.
- `\usepackage{geometry}`: nastavení rozměrů stránky, A4 s 2cm okraji.
- `\usepackage{nopageno}`: zamezení číslování stránek (u jednostránkových dokumentů zbytečné).
- `\usepackage[enable]{darkmode}`: tmavé pozadí vhodné pro čtení na monitoru.
- `\usepackage{mdframed}`: prostředí pro rámované a podbarvené boxy.
- `\usepackage{lmodern}`: moderní font Latin Modern.
- `\usepackage[fixed]{fontawesome5}`: ikony (zde přežitek z experimentů se šipkami).

UTF-8 kódování není explicitně nastaveno, protože u LuaLaTeX kompilátoru je nepraktické.

## Vlastní příkazy

```latex
\setlist[itemize]{label=\textcolor{cyan}{$\hookrightarrow$}}

\definecolor{DP}{HTML}{293133}

\NewDocumentCommand{\wextbf}{m}{%
	{\vspace{-6pt}\hspace{-7pt}\noindent\colorbox{cyan}{\color{DP}\textbf{#1}}}
}

\NewDocumentCommand{\textbw}{m}{%
	{\color{cyan}{#1}}
}

\NewDocumentCommand{\wemph}{m}{%
	{\color{cyan}\emph{#1}}
}

\newcommand{\mysection}[2]{
	\setlength\fboxsep{4pt}
	\section*{\colorbox{DP}{\makebox[\dimexpr\textwidth-2\fboxsep\relax]{\color{cyan}#1\hfill#2}}}\vspace{-4pt}
}
```

- `\setlist`: nahrazuje klasickou odrážku azurovou šipkou `$\hookrightarrow$`.
- `DP` (Dark Paper): barva `#293133`, tmavé pozadí sloučené s barvou stránky.
- `\wextbf`: tučný text v azurovém čtverci s barvou textu `DP`.
- `\textbw`: text zvýrazněný azurovou barvou.
- `\wemph`: kurzíva v azurové barvě.
- `\mysection`: nečíslovaná sekce přes celou šířku stránky, tmavé pozadí, azurový text.

## Obsah dokumentu

Velikost textu je nastavena na 10pt bez odsazení odstavců:

```latex
\begin{document}
\fontsize{10pt}{10pt}\selectfont
\setlength\parindent{0em}
```

### Blok textu pomocí mdframed

```latex
\begin{mdframed}[backgroundcolor=DP,
	linecolor=cyan,
	linewidth=2pt,
	innertopmargin=5pt,
	innerbottommargin=5pt,
	innerleftmargin=5pt,
	innerrightmargin=5pt]\color{white}
	Obsah bloku...
\end{mdframed}
```

Parametry:
- `backgroundcolor=DP`: shodné pozadí s barvou stránky.
- `linecolor=cyan`: azurový okraj.
- `linewidth=2pt`: tloušťka okraje.
- `inner*margin=5pt`: vnitřní odsazení textu.
- `\color{white}`: barva textu uvnitř boxu.

### Itemize prostředí

```latex
\begin{itemize}[leftmargin=*]\setlength\itemsep{-4pt}
	\item \textbw{Psychologický realismus} -- Hluboká analýza vnitřních konfliktů...
\end{itemize}
```

Bez odsazení od levého okraje a se zúženými mezerami mezi položkami (`\itemsep{-4pt}`).

## Výsledek

Tento dokument sloužil jako základ pro další vývoj. Ukázalo se, že kombinace tmavého režimu, barevných bloků a vlastních příkazů vytváří přehledné a esteticky příjemné dokumenty vhodné pro poznámky, taháky i studijní materiály.

{% endraw %}
