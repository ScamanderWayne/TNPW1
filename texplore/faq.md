---
layout: default
title: FAQ
description: Často kladené otázky o LaTeXu a projektu TeXplore.
---

<section class="section" aria-labelledby="faq-heading">
  <div class="container">
    <h1 id="faq-heading" class="section__title text-center">Často kladené otázky</h1>
    <div class="faq">
      {% for item in site.data.faq %}
        {% include components/FAQItem.html 
           id=item.id 
           question=item.question 
           answer=item.answer %}
      {% endfor %}
    </div>
  </div>
</section>