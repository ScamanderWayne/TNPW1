---
layout: default
title: Úvod
description: Moderní tutoriály k LaTeXu a tvorbě dokumentů od Libora Halíka.
---

{% include components/Hero.html 
   title="TeXplore – Waynův tutoriál k systému LaTeX" 
   subtitle="Moderní návod, jak tvořit profesionální dokumenty bez zbytečného formátování. Od základů po pokročilé techniky."
   cta_text="Prohlédnout tutoriály"
   cta_url="/tutoriály"
%}

<section class="section" aria-labelledby="articles-heading">
  <div class="container">
    <h2 id="articles-heading" class="section__title">Nejnovější články</h2>
    <div class="articles-grid">
      {% for article in site.data.articles %}
        {% if article.isFeatured %}
          {% include components/ArticleCard.html 
             title=article.title 
             excerpt=article.excerpt 
             category=article.category 
             image=article.image 
             url=article.url 
             date=article.date 
             author=article.author 
             isFeatured=true %}
        {% endif %}
      {% endfor %}
      {% for article in site.data.articles %}
        {% unless article.isFeatured %}
          {% include components/ArticleCard.html 
             title=article.title 
             excerpt=article.excerpt 
             category=article.category 
             image=article.image 
             url=article.url 
             date=article.date 
             author=article.author %}
        {% endunless %}
      {% endfor %}
    </div>
  </div>
</section>