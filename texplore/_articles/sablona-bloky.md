---
layout: article
title: "Šablona bloky"
excerpt: "Vylepšená verze šablony pro dokumenty v blocích. Obsahuje balíček waytex.sty, příkazy waybox, wayitem a waytem pro rychlou tvorbu formátovaných sekcí."
category: "Šablona"
tags: ["ukázky"]
date: 2025-06-21
author: "Autor"
isFeatured: false
---

{% raw %}

Pokračování příspěvku Dokument ve blocích. Původní polofunkční kód byl přepracován do znovupoužitelných maker a přesunut do vlastního balíčku `waytex.sty`. Díky tomu je hlavní soubor čistší a celá šablona lépe přenosná.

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
\usepackage{lipsum}
\usepackage{titlesec}
```

Oproti původní verzi přibyl balíček `lipsum` pro generování ukázkového textu a `titlesec` pro úpravu odsazení kolem názvů sekcí.

## Nastavení barev a mezer

```latex
\titlespacing*{\section}{0pt}{0pt}{0pt}
\titlespacing*{\subsection}{0pt}{0pt}{0pt}

\definecolor{WPP}{HTML}{00FFFF} %cyan
%\definecolor{WPP}{HTML}{0066CC} %blue
%\definecolor{WPP}{HTML}{C9A12A} %gold
%\definecolor{WPP}{HTML}{EC2B2B} %red

\setlist[itemize]{label=\textcolor{WPP}{$\hookrightarrow$}}

\definecolor{DP}{HTML}{293133}
```

- `\titlespacing*`: maže nadbytečné mezery nad a pod sekcemi.
- `WPP` (Way Paper Primary): hlavní akcentová barva dokumentu. Poslední definovaná platí, takže odkomentováním řádku se jednoduše změní barevné schéma celého dokumentu.
- `DP`: barva pozadí, shodná s barvou papíru. Pro světlý mód stačí změnit na `FFFFFF` a vypnout `darkmode`.

## Vlastní příkazy

### Nadpisy a zvýraznění

```latex
\NewDocumentCommand{\wextbf}{m}{%
	{\subsection*{\vspace{-6pt}\hspace{-7pt}\noindent\colorbox{WPP}{\color{DP}{#1}}}}
}

\NewDocumentCommand{\textbw}{m}{%
	{\color{WPP}{#1}}
}

\NewDocumentCommand{\wemph}{m}{%
	{\color{WPP}\emph{#1}}
}
```

- `\wextbf`: podsekce v barevném čtverci. Oproti původní verzi využívá `\subsection*` pro lepší strukturu.
- `\textbw`: barevné zvýraznění textu.
- `\wemph`: barevná kurzíva.

### Sekce přes celou šířku

```latex
\NewDocumentCommand{\mysection}{m m}{%
	\setlength\fboxsep{4pt}
	\section*{\colorbox{DP}{\makebox[\dimexpr\textwidth-2\fboxsep\relax]{\color{WPP}#1\hfill#2}}}\vspace{-3pt}
}
```

První argument je hlavní název, druhý dodatečný text (např. poznámka nebo filtr). Celá sekce je podbarvena barvou `DP` s textem `WPP`.

### Automatický blok waybox

```latex
\NewDocumentCommand{\waybox}{m m}{%
\begin{mdframed}[backgroundcolor=DP,%
	linecolor=WPP,%
	linewidth=2pt,%
	innertopmargin=5pt,%
	innerbottommargin=5pt,%
	innerleftmargin=5pt,%
	innerrightmargin=5pt]\color{white}%
	\wextbf{#1}\par%
	#2%
\end{mdframed}%
}
```

Do prvního argumentu patří název podsekce (zpracuje se přes `\wextbf`), do druhého obsah bloku. Automaticky vytvoří podbarvený rámeček s azurovým okrajem.

### Seznamy wayitem a waytem

```latex
\NewDocumentCommand{\wayitem}{m m}{%
\begin{itemize}[leftmargin=*]\setlength\itemsep{#2}%
	#1%
\end{itemize}%
}

\NewDocumentCommand{\wtem}{m}{%
\item \textbw{#1} --%
}
```

- `\wayitem`: obal pro `itemize`, kde první argument obsahuje položky a druhý řídí mezery mezi nimi.
- `\wtem`: zjednodušení jedné položky – napíše barevný termín a pomlčku.

## Ukázka použití

```latex
\begin{document}\fontsize{10pt}{10pt}\selectfont\setlength\parindent{0em}
	\mysection{Section1}{template darkmode with block function}
	\waybox{Subsection1}{\lipsum[1]}
	\waybox{Subsection2}{
		Some basically random text, but with emphasis \wemph{here} and \wemph{there}.
		\wayitem{
			\wtem{Item1} something something
			\wtem{Item2} something else
		}{-4pt}}
	\mysection{Section2}{}
	\waybox{Another subsection}{
		\lipsum[2]
		\wayitem{
			\wtem{Something} something
			\wtem{Else} else
		}{-4pt}}
\end{document}
```

Díky makerům je zdrojový kód přehledný a krátký. Šablona je vhodná pro taháky, poznámky i strukturované studijní materiály.

{% endraw %}
