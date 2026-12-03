---
layout: default
title: O projektu
description: Informace o projektu TeXplore a kontakt na autora.
---

{% include components/Hero.html 
   title="O projektu TeXplore" 
   subtitle="Studentský projekt zaměřený na webové technologie a typografický systém LaTeX."
   variant="centered"
%}

<section class="section" aria-labelledby="about-heading">
  <div class="container flow">
    <h2 id="about-heading" class="section__title">Proč TeXplore?</h2>
    <p>Projekt vznikl jako moderní převzetí původního webu postaveného ve Webnode. Cílem bylo naučit se psát web ručně, bez vizuálního editoru, s důrazem na sémantické HTML, přístupnost a moderní CSS.</p>
  </div>
</section>

<section class="section" aria-labelledby="contact-heading" style="background-color: var(--color-bg-secondary);">
  <div class="container">
    <h2 id="contact-heading" class="section__title">Kontaktujte mě</h2>

    <form class="form" data-validate action="#" method="post" novalidate>
      <div class="form__group">
        <label class="form__label form__label-required" for="contact-name">Jméno</label>
        <input 
          class="form__input" 
          type="text" 
          id="contact-name" 
          name="name" 
          required 
          minlength="2"
          autocomplete="name"
          aria-describedby="name-hint"
          aria-errormessage="name-error"
        >
        <span id="name-hint" class="form__hint">Zadejte své skutečné jméno, pod kterým vás lze oslovit.</span>
        <span id="name-error" class="form__error">Zadejte své jméno (minimálně 2 znaky)</span>
      </div>

      <div class="form__group">
        <label class="form__label form__label-required" for="contact-email">E-mail</label>
        <input 
          class="form__input" 
          type="email" 
          id="contact-email" 
          name="email" 
          required
          autocomplete="email"
          aria-describedby="email-hint"
          aria-errormessage="email-error"
        >
        <span id="email-hint" class="form__hint">E-mailová adresa slouží výhradně pro odpověď na váš dotaz.</span>
        <span id="email-error" class="form__error">Zadejte platnou e-mailovou adresu</span>
      </div>

      <div class="form__group">
        <label class="form__label" for="contact-subject">Předmět</label>
        <input 
          class="form__input" 
          type="text" 
          id="contact-subject" 
          name="subject"
          autocomplete="off"
          aria-describedby="subject-hint"
        >
        <span id="subject-hint" class="form__hint">Nepovinné. Stručně uveďte téma zprávy.</span>
      </div>

      <div class="form__group">
        <label class="form__label form__label-required" for="contact-message">Zpráva</label>
        <textarea 
          class="form__textarea" 
          id="contact-message" 
          name="message" 
          rows="5" 
          required
          minlength="10"
          aria-describedby="message-hint"
          aria-errormessage="message-error"
        ></textarea>
        <span id="message-hint" class="form__hint">Popište váš dotaz nebo připomínku. Minimálně 10 znaků.</span>
        <span id="message-error" class="form__error">Zpráva musí obsahovat alespoň 10 znaků</span>
      </div>

      <div class="form__group">
        <div class="form__checkbox-group">
          <input 
            class="form__checkbox" 
            type="checkbox" 
            id="contact-consent" 
            name="consent" 
            required
            aria-describedby="consent-hint"
            aria-errormessage="consent-error"
          >
          <label class="form__checkbox-label" for="contact-consent">
            Souhlasím se zpracováním osobních údajů za účelem odpovědi na dotaz.
          </label>
        </div>
        <span id="consent-hint" class="form__hint">Bez souhlasu není možné odeslat zprávu.</span>
        <span id="consent-error" class="form__error">Pro odeslání formuláře je nutný souhlas se zpracováním údajů.</span>
      </div>

      <div class="form__actions">
        <button type="submit" class="button">Odeslat zprávu</button>
        <span class="form__hint">Tento formulář slouží jako ukázka přístupnosti. Vzhledem ke statickému charakteru webu data nejsou odesílána na server.</span>
      </div>
    </form>
  </div>
</section>
