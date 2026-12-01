---
layout: default
title: Úvod | TeXplore
---

{% include components/Hero.html
   title="Vítejte v TeXplore"
   subtitle="Moderní tutoriály k LaTeXu a tvorbě dokumentů"
   cta_text="Prohlédnout tutoriály"
   cta_link="/tutoriály"
%}

{% include components/ArticleCard.html
   variant="featured"
   title="Začínáme s LaTeXem"
   excerpt="Naučte se základy LaTeXu od instalace po vytvoření prvního dokumentu."
   url="/tutoriály/zacatek"
   image="/assets/images/latex-basics.jpg"
%}

{% include components/ArticleCard.html
   variant="standard"
   title="Nejlepší editory pro LaTeX"
   excerpt="Přehled editorů pro psaní LaTeXu s výhodami a nevýhodami."
   url="/tutoriály/editory"
   image="/assets/images/latex-editors.jpg"
%}

{% include components/Button.html
   text="Všechny tutoriály"
   link="/tutoriály"
   variant="primary"
%}
