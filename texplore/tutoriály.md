---
layout: default
title: Tutoriály
description: Všechny tutoriály a návody k LaTeXu na jednom místě.
---

{% include components/Hero.html 
   title="Tutoriály k LaTeXu" 
   subtitle="Od instalace po pokročilé techniky. Postupně se naučíte vše potřebné."
   variant="centered"
%}

<section class="section" aria-labelledby="tutorials-heading">
  <div class="container">
    <h2 id="tutorials-heading" class="section__title">Seznam tutoriálů</h2>
    <div class="articles-grid">
      {% for article in site.data.articles %}
        {% if article.category == "Tutoriál" or article.category == "Úvod" or article.category == "Editor" %}
          {% include components/ArticleCard.html 
             title=article.title 
             excerpt=article.excerpt 
             category=article.category 
             image=article.image 
             url=article.url 
             date=article.date 
             author=article.author %}
        {% endif %}
      {% endfor %}
    </div>
  </div>
</section>