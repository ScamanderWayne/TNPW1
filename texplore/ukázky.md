---
layout: default
title: Ukázky
description: Ukázkové LaTeX projekty, šablony a dokumenty.
---

{% include components/Hero.html 
   title="Ukázky LaTeX dokumentů" 
   subtitle="Inspirujte se připravenými šablonami a ukázkovými projekty."
   variant="centered"
%}

<section class="section" aria-labelledby="examples-heading">
  <div class="container">
    <h2 id="examples-heading" class="section__title">Ukázkové projekty</h2>
    <div class="articles-grid">
      {% for article in site.articles %}
        {% if article.tags contains "ukázky" %}
          {% include components/ContentCard.html 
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