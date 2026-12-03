
**Soubor `index.md`:**
```markdown
---
layout: default
title: Úvod
description: Moderní tutoriály k LaTeXu a tvorbě dokumentů.
---

{% include components/Hero.html 
   title="TeXplore – Moderní tutoriály k systému LaTeX" 
   subtitle="Návod, jak tvořit profesionální dokumenty bez zbytečného formátování. Od základů po pokročilé techniky."
   cta_text="Prohlédnout tutoriály"
   cta_url="/tutoriály"
%}

<section class="section" aria-labelledby="articles-heading">
  <div class="container">
    <h2 id="articles-heading" class="section__title">Nejnovější články</h2>
    <div class="articles-grid">
      {% assign sorted_articles = site.articles | sort: 'date' | reverse %}
      {% for article in sorted_articles limit: 6 %}
        {% include components/ContentCard.html 
           title=article.title 
           excerpt=article.excerpt 
           category=article.category 
           image=article.image 
           url=article.url 
           date=article.date 
           author=article.author %}
      {% endfor %}
    </div>
  </div>
</section>