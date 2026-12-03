/* TORO FINANCE GROUP — SITE-WIDE HOMEPAGE LANGUAGE COMPLETION */
(function () {
  "use strict";

  const labels = {
    fr: { legalLink:"Informations légales", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"votre@email.com", phonePlaceholder:"+33 6 12 34 56 78", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    de: { legalLink:"Rechtliche Informationen", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"ihre@email.com", phonePlaceholder:"+49 151 23456789", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    en: { legalLink:"Legal information", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"your@email.com", phonePlaceholder:"+44 7700 900123", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    es: { legalLink:"Información legal", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"su@email.com", phonePlaceholder:"+34 612 345 678", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    it: { legalLink:"Informazioni legali", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"tu@email.com", phonePlaceholder:"+39 312 345 6789", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    pt: { legalLink:"Informações legais", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"seu@email.com", phonePlaceholder:"+55 11 91234-5678", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    lt: { legalLink:"Teisinė informacija", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"jusu@email.com", phonePlaceholder:"+370 612 34567", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    cs: { legalLink:"Právní informace", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"vas@email.com", phonePlaceholder:"+420 601 123 456", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    hr: { legalLink:"Pravne informacije", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"vas@email.com", phonePlaceholder:"+385 91 234 5678", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    nl: { legalLink:"Juridische informatie", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"uw@email.com", phonePlaceholder:"+31 6 12345678", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    pl: { legalLink:"Informacje prawne", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"twoj@email.com", phonePlaceholder:"+48 600 123 456", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    sk: { legalLink:"Právne informácie", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"vas@email.com", phonePlaceholder:"+421 901 123 456", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" },
    ro: { legalLink:"Informații juridice", footerCopyright:"© 2026 Toro Finance Group.", emailPlaceholder:"adresa@email.com", phonePlaceholder:"+40 721 234 567", amountPlaceholder:"10000", referencePlaceholder:"TF-2026-123456" }
  };

  if (typeof translations !== "undefined") {
    Object.keys(labels).forEach(function (language) {
      if (translations[language]) {
        translations[language].legalLink = labels[language].legalLink;
        translations[language].footerCopyright = labels[language].footerCopyright;
      }
    });
  }

  function applySiteLabels(language) {
    const current = labels[language] ? language : "en";
    const dictionary = labels[current];

    if (typeof translations !== "undefined" && translations[current]) {
      translations[current].legalLink = dictionary.legalLink;
      translations[current].footerCopyright = dictionary.footerCopyright;
    }

    const email = document.querySelector('#demoForm [name="email"]');
    const phone = document.querySelector('#demoForm [name="whatsapp"]');
    const amount = document.querySelector('#demoForm [name="amount"]');
    const reference = document.getElementById("trackReferenceInput");

    if (email) email.placeholder = dictionary.emailPlaceholder;
    if (phone) phone.placeholder = dictionary.phonePlaceholder;
    if (amount) amount.placeholder = dictionary.amountPlaceholder;
    if (reference) reference.placeholder = dictionary.referencePlaceholder;

    const description = {
      fr:"Solutions de financement pour vos projets personnels, professionnels, immobiliers et automobiles. Présentez votre demande et suivez son évolution.",
      de:"Finanzierungslösungen für private, geschäftliche, Immobilien- und Fahrzeugprojekte. Stellen Sie Ihre Anfrage und verfolgen Sie den Bearbeitungsstand.",
      en:"Financing solutions for personal, business, property and vehicle projects. Submit a request and follow its progress.",
      es:"Soluciones de financiación para proyectos personales, empresariales, inmobiliarios y de vehículos. Envíe una solicitud y consulte su estado.",
      it:"Soluzioni di finanziamento per progetti personali, aziendali, immobiliari e automobilistici. Invia una richiesta e segui lo stato.",
      pt:"Soluções de financiamento para projetos pessoais, empresariais, imobiliários e automóveis. Envie um pedido e acompanhe o seu estado.",
      lt:"Finansavimo sprendimai asmeniniams, verslo, nekilnojamojo turto ir transporto projektams. Pateikite paraišką ir stebėkite jos būseną.",
      cs:"Finanční řešení pro osobní, podnikatelské, realitní a automobilové projekty. Podejte žádost a sledujte její stav.",
      hr:"Financijska rješenja za osobne, poslovne, nekretninske i automobilske projekte. Podnesite zahtjev i pratite njegov status.",
      nl:"Financieringsoplossingen voor persoonlijke, zakelijke, vastgoed- en voertuigprojecten. Dien een aanvraag in en volg de status.",
      pl:"Rozwiązania finansowe dla projektów osobistych, biznesowych, nieruchomości i pojazdów. Złóż wniosek i śledź jego status.",
      sk:"Finančné riešenia pre osobné, podnikateľské, realitné a automobilové projekty. Podajte žiadosť a sledujte jej stav.",
      ro:"Soluții de finanțare pentru proiecte personale, de afaceri, imobiliare și auto. Trimiteți o solicitare și urmăriți stadiul acesteia."
    }[current];

    const metaDescription = document.querySelector('meta[name="description"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (metaDescription) metaDescription.content = description;
    if (ogDescription) ogDescription.content = description;
    if (twitterDescription) twitterDescription.content = description;
    document.title = "Toro Finance Group";
  }

  function refresh() {
    const language = (window.getToroLanguage && window.getToroLanguage()) ||
      document.documentElement.lang || "en";
    applySiteLabels(language);
    if (typeof window.applyToroLanguage === "function") {
      window.applyToroLanguage(language);
    }
  }

  window.addEventListener("toro:languagechange", function (event) {
    applySiteLabels(event.detail && event.detail.language);
  });

  refresh();
})();
