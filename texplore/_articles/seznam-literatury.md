---
layout: article
title: "Seznam literatury"
excerpt: "Největší osobní LaTeX projekt – maturitní čtenářský deník. Popis složité šablony FGBook.tex, vlastního balíčku waytex.sty, dark módu a automatického obsahu."
category: "Projekt"
tags: ["ukázky"]
date: 2025-06-22
author: "Autor"
isFeatured: false
---

{% raw %}

V rámci studia si jako každý jiný musí člověk vést čtenářský deník. A tak vznikl tento projekt – největší osobní LaTeX dokument do té doby. Rozdělen je na hlavní soubor `FGBook.tex` a vlastní balíček `waytex.sty`, což byl první pokus o separaci stylů od obsahu.

## Preambule hlavního souboru

```latex
\documentclass{extarticle}
\usepackage{fontspec}
\setmainfont{Latin Modern Roman}
\usepackage[czech]{babel}
\usepackage{csquotes}
\usepackage{moresize}
\usepackage{fancyhdr}
\usepackage[a4paper, left=1cm,right=1cm,top=1.5cm,bottom=1.5cm]{geometry}
\usepackage{multicol}
\usepackage{titlesec}
\usepackage{wrapfig}
\usepackage{lipsum}
\usepackage{fontsize}
\usepackage{coffeestains}
\usepackage{waytex}
\enabledarkmode
```

- `\documentclass{extarticle}`: rozšířená třída `article` s větším rozsahem velikostí písma.
- `\usepackage{fontspec}`: nastavení fontu pomocí LuaLaTeXu, hlavní font je Latin Modern Roman.
- `\usepackage{csquotes}`: správné české uvozovky.
- `\usepackage{moresize}` a `\usepackage{fontsize}`: rozšířené možnosti velikosti textu.
- `\usepackage{fancyhdr}`: vlastní zápatí a záhlaví stránek.
- `\usepackage{wrapfig}`: prostředí pro obtékání textu kolem obrázků či ukázek.
- `\usepackage{coffeestains}`: vtipný balíček pro přidání skvrn od kávy (volitelné).
- `\usepackage{waytex}`: vlastní balíček se všemi definicemi a příkazy.
- `\enabledarkmode`: zapnutí tmavého pozadí.

## Nastavení vzhledu sekcí

```latex
\titleformat{\part}{\normalfont\Large\bfseries}{\thepart}{}{}
\titleformat{\section}{\normalfont\large\bfseries}{\thesection}{}{}
\titleformat{\subsection}{\normalfont\small\bfseries}{\thesubsection}{}{}

\titlespacing{\part}{0pt}{0pt}{0pt}
\titlespacing{\section}{0pt}{0pt}{0pt}
\titlespacing{\subsection}{1em}{0pt}{0pt}

\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
```

Formátování nadpisů je zjednodušeno a zbaveno nadbytečných mezer. Odsazení prvního řádku a mezi-odstavcové mezery jsou vynulovány.

## PDF metadata

```latex
\setauthor{Libor Halík}

\pdfkeywords{maturita, čeština, čtenářské deníky, Shakespeare, Hamlet, ...}

\setpdfmetadata{Povinná literatura k maturitní zkoušce}
  {Materiály z literatury k maturitní zkoušce, studijní projekt z období 2021 až 2025}
```

Vlastní příkazy `\setauthor`, `\pdfkeywords` a `\setpdfmetadata` (definované v `waytex.sty`) umožňují nastavit metadata výsledného PDF – autora, klíčová slova, titul a popis.

## Číslování stránek

```latex
\pagestyle{fancy}
\fancyhead{}
\renewcommand{\footrulewidth}{0pt}
\renewcommand{\headrulewidth}{0pt}
\fancyfoot[C]{{\changefontsize{7pt} \textbfhl{\thepage. stránka}}}

\fancypagestyle{fancyTOC}{
	\fancyfoot[C]{{\changefontsize{7pt} \TOCBF{\thepage. stránka}}}
}
```

Stránky používají vlastní styl `fancy` bez oddělovacích čar. Číslo stránky je v zápatí uprostřed velmi malým písmem (7pt). Pro stránku obsahu existuje variantní styl `fancyTOC` s jinou barvou textu.

## Struktura dokumentu

### Obsah

```latex
\changefontsize{7pt}
\wtoc{SEZNAM LIT}{ERATURY}
\tableofcontents
\vfill
\noindent\begin{minipage}{\textwidth}
    {\TOCRULE{\rule{\linewidth}{0.4pt}}}\vspace{1em}
    \footnotesize\TOCBF{Pravidla --} Dodržet \TOCIT{minimální počet literatury}...
\end{minipage}
\thispagestyle{fancyTOC}
\newpage
```

Název obsahu je předefinován přes `\wtoc` na "SEZNAM LITERATURY". V dolní části stránky jsou pravidla maturity (minimální počet děl, poezie, próza, drama). Příkazy `\TOCBF`, `\TOCIT` a `\TOCRULE` zajišťují barevné formátování textu a linek dle aktuálního režimu (světlý/tmavý).

### Literární historie a díla

```latex
\bigsection{Světová a česká literatura do konce 18. století}[min. 2 literární díla]
\drama{Hamlet}{WILLIAM SHAKESPEARE}
```

- `\bigsection`: nejvyšší úroveň nadpisu (odpovídá `\part`), do obsahu se vloží barevný nadpis s poznámkou v závorce.
- `\drama`, `\poezie`, `\proza`: příkazy pro konkrétní díla. Automaticky nastavují barvy, vkládají název, autora a metadata do obsahu.

### Ukázka textu a sekce

```latex
\noindent\begin{wrapfigure}{r}{0.35\textwidth}
\tiny\subwection{Ukázka z díla:}
\setlength{\parindent}{3pt}\noindent
\textsc{Hamlet:} Být nebo nebýt -- to je otázka...
\end{wrapfigure}

\wection{LITERÁRNÍ HISTORIE}
\subwection{Politická situace:}
```

- `wrapfigure`: vloží ukázku textu do horního pravého rohu, obtékaného hlavním textem.
- `\wection` a `\subwection`: barevné podsekce, jejichž pozadí splývá se stránkou nebo je kontrastní.

## Zajímavé triky

### Skrytí stránky

```latex
\newcommand{\killpage}{%
	\AtBeginShipoutNext{%
		\AtBeginShipoutDiscard
		\addtocounter{page}{-1}%
	}%
}
```

Příkaz `\killpage` zamezí vytištění následující stránky a opraví číslování, aby se nerozbila čísla stránek v obsahu.

### Podmíněné barvy podle režimu

```latex
\NewDocumentCommand{\WIDTF}{m m}{\IfDarkModeTF{#1}{#2}}
```

Zkratka pro `\IfDarkModeTF` z balíčku `darkmode`. Umožňuje definovat dvě varianty barvy/textu – jednu pro tmavý, druhou pro světlý režim.

## Vlastní balíček waytex.sty

Všechny složité definice, příkazy, barvy a formátování jsou uloženy v samostatném souboru `waytex.sty`. Díky tomu je hlavní soubor `FGBook.tex` přehledný a zaměřený pouze na obsah. Balíček lze znovu použít v jiných dokumentech.

## Výsledek

Dokument obsahuje desítky literárních děl, každé na vlastní stránce s jednotným formátováním: nadpis, autor, literárně-historický kontext, ukázka textu, obsah a kompoziční výstavba. Tmavý režim, kompaktní sazba a automatický obsah z něj dělají funkční studijní materiál.

{% endraw %}
