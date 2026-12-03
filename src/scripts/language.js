// Language toggle script
import { content } from '../data/content.js';
import { pricingContent } from '../data/pricing.js';

let currentLanguage = 'id';

export function initLanguage() {
  const stored = localStorage.getItem('language');
  if (stored && (stored === 'en' || stored === 'id')) {
    currentLanguage = stored;
  }
  return currentLanguage;
}

export function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'id') return;
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  updateContent();
}

export function getLanguage() {
  return currentLanguage;
}

export function getContent() {
  return content[currentLanguage];
}

export function getPricingContent() {
  return pricingContent[currentLanguage];
}

function updateContent() {
  const t = content[currentLanguage];
  const pricing = pricingContent[currentLanguage];

  // Update nav links
  document.querySelectorAll('[data-lang-nav]').forEach(el => {
    const key = el.getAttribute('data-lang-nav');
    if (key && t.navLinks[key]) {
      el.textContent = t.navLinks[key].label;
    }
  });

  // Update hero section
  const heroLocation = document.querySelector('[data-hero-location]');
  if (heroLocation) heroLocation.textContent = t.hero.location;

  const heroHeadline = document.querySelector('[data-hero-headline]');
  if (heroHeadline) {
    const parts = t.hero.headline.split(',');
    heroHeadline.innerHTML = parts.length > 1
      ? `${parts[0]},<br>${parts.slice(1).join(',').trim()}`
      : t.hero.headline;
  }

  const heroDesc = document.querySelector('[data-hero-description]');
  if (heroDesc) heroDesc.textContent = t.hero.description;

  const heroCtaPrimary = document.querySelector('[data-hero-cta-primary]');
  if (heroCtaPrimary) heroCtaPrimary.textContent = t.hero.ctaPrimary;

  const heroCtaSecondary = document.querySelector('[data-hero-cta-secondary]');
  if (heroCtaSecondary) heroCtaSecondary.textContent = t.hero.ctaSecondary;

  const heroTechLabel = document.querySelector('[data-hero-tech-label]');
  if (heroTechLabel) heroTechLabel.textContent = t.hero.techLabel;

  // Update tech stack
  document.querySelectorAll('[data-tech-item]').forEach(el => {
    const index = parseInt(el.getAttribute('data-tech-item'));
    if (t.techStack[index]) {
      el.textContent = t.techStack[index].name;
    }
  });

  // Update services section
  const servicesTitle = document.querySelector('[data-services-title]');
  if (servicesTitle) servicesTitle.textContent = t.services.title;

  const servicesDesc = document.querySelector('[data-services-description]');
  if (servicesDesc) servicesDesc.textContent = t.services.description;

  const servicesCta = document.querySelector('[data-services-cta]');
  if (servicesCta) servicesCta.textContent = t.services.cta;

  document.querySelectorAll('[data-service-title]').forEach(el => {
    const index = parseInt(el.getAttribute('data-service-title'));
    if (t.services.items[index]) {
      el.textContent = t.services.items[index].title;
    }
  });

  document.querySelectorAll('[data-service-description]').forEach(el => {
    const index = parseInt(el.getAttribute('data-service-description'));
    if (t.services.items[index]) {
      el.textContent = t.services.items[index].description;
    }
  });

  // Update pricing section
  const pricingTitle = document.querySelector('[data-pricing-title]');
  if (pricingTitle) pricingTitle.textContent = pricing.title;

  const pricingSubtitle = document.querySelector('[data-pricing-subtitle]');
  if (pricingSubtitle) pricingSubtitle.textContent = pricing.subtitle;

  const mobileTeaser = document.querySelector('[data-mobile-teaser]');
  if (mobileTeaser) mobileTeaser.textContent = pricing.mobileReveal?.teaser || '';

  const mobileCta = document.querySelector('[data-mobile-cta]');
  if (mobileCta) mobileCta.textContent = pricing.mobileReveal?.cta || '';

  document.querySelectorAll('[data-pricing-name]').forEach(el => {
    const index = parseInt(el.getAttribute('data-pricing-name'));
    if (pricing.packages[index]) {
      el.textContent = pricing.packages[index].name;
    }
  });

  document.querySelectorAll('[data-pricing-price]').forEach(el => {
    const index = parseInt(el.getAttribute('data-pricing-price'));
    if (pricing.packages[index]) {
      el.textContent = pricing.packages[index].price;
    }
  });

  document.querySelectorAll('[data-pricing-duration]').forEach(el => {
    const index = parseInt(el.getAttribute('data-pricing-duration'));
    if (pricing.packages[index]) {
      el.textContent = pricing.packages[index].duration;
    }
  });

  document.querySelectorAll('[data-pricing-revisions]').forEach(el => {
    const index = parseInt(el.getAttribute('data-pricing-revisions'));
    if (pricing.packages[index]) {
      el.textContent = pricing.packages[index].revisions;
    }
  });

  // Update projects section
  const projectsTitle = document.querySelector('[data-projects-title]');
  if (projectsTitle) projectsTitle.textContent = t.projects.title;

  const projectsCta = document.querySelector('[data-projects-cta]');
  if (projectsCta) projectsCta.textContent = t.projects.featuredCta;

  document.querySelectorAll('[data-project-title]').forEach(el => {
    const index = parseInt(el.getAttribute('data-project-title'));
    if (t.projects.items[index]) {
      el.textContent = t.projects.items[index].title;
    }
  });

  document.querySelectorAll('[data-project-description]').forEach(el => {
    const index = parseInt(el.getAttribute('data-project-description'));
    if (t.projects.items[index]) {
      el.textContent = t.projects.items[index].description;
    }
  });

  // Update gallery section
  const galleryTitle = document.querySelector('[data-gallery-title]');
  if (galleryTitle) galleryTitle.textContent = t.gallery.title;

  document.querySelectorAll('[data-gallery-title-item]').forEach(el => {
    const index = parseInt(el.getAttribute('data-gallery-title-item'));
    if (t.gallery.items[index]) {
      el.textContent = t.gallery.items[index].title;
    }
  });

  document.querySelectorAll('[data-gallery-description]').forEach(el => {
    const index = parseInt(el.getAttribute('data-gallery-description'));
    if (t.gallery.items[index]) {
      el.textContent = t.gallery.items[index].description;
    }
  });

  // Update about section
  const aboutTitle = document.querySelector('[data-about-title]');
  if (aboutTitle) aboutTitle.textContent = t.about.title;

  const aboutSubtitle = document.querySelector('[data-about-subtitle]');
  if (aboutSubtitle) aboutSubtitle.textContent = t.about.subtitle;

  document.querySelectorAll('[data-about-paragraph]').forEach(el => {
    const index = parseInt(el.getAttribute('data-about-paragraph'));
    if (t.about.paragraphs[index]) {
      el.textContent = t.about.paragraphs[index];
    }
  });

  const aboutCtaPrimary = document.querySelector('[data-about-cta-primary]');
  if (aboutCtaPrimary) aboutCtaPrimary.textContent = t.about.ctaPrimary;

  const aboutCtaSecondary = document.querySelector('[data-about-cta-secondary]');
  if (aboutCtaSecondary) aboutCtaSecondary.textContent = t.about.ctaSecondary;

  // Update FAQ section
  const faqTitle = document.querySelector('[data-faq-title]');
  if (faqTitle) faqTitle.textContent = t.faq.title;

  const faqSubtitle = document.querySelector('[data-faq-subtitle]');
  if (faqSubtitle) faqSubtitle.textContent = t.faq.subtitle;

  document.querySelectorAll('[data-faq-question]').forEach(el => {
    const index = parseInt(el.getAttribute('data-faq-question'));
    if (t.faq.items[index]) {
      el.textContent = t.faq.items[index].question;
    }
  });

  document.querySelectorAll('[data-faq-answer]').forEach(el => {
    const index = parseInt(el.getAttribute('data-faq-answer'));
    if (t.faq.items[index]) {
      el.textContent = t.faq.items[index].answer;
    }
  });

  // Update contact section
  const contactLabel = document.querySelector('[data-contact-label]');
  if (contactLabel) contactLabel.textContent = t.contact.label;

  const contactTitle = document.querySelector('[data-contact-title]');
  if (contactTitle) contactTitle.textContent = t.contact.title;

  const contactDescription = document.querySelector('[data-contact-description]');
  if (contactDescription) contactDescription.textContent = t.contact.description;

  // Update form labels
  const formFullName = document.querySelector('[data-form-fullname]');
  if (formFullName) formFullName.textContent = t.contact.form.fullName;

  const formEmail = document.querySelector('[data-form-email]');
  if (formEmail) formEmail.textContent = t.contact.form.email;

  const formPhone = document.querySelector('[data-form-phone]');
  if (formPhone) formPhone.textContent = t.contact.form.phone;

  const formSubject = document.querySelector('[data-form-subject]');
  if (formSubject) formSubject.textContent = t.contact.form.subject;

  const formMessage = document.querySelector('[data-form-message]');
  if (formMessage) formMessage.textContent = t.contact.form.message;

  const formCta = document.querySelector('[data-form-cta]');
  if (formCta) formCta.textContent = t.contact.form.cta;

  // Update footer
  const footerBrand = document.querySelector('[data-footer-brand]');
  if (footerBrand) footerBrand.textContent = t.footer.brand;

  const footerDescription = document.querySelector('[data-footer-description]');
  if (footerDescription) footerDescription.textContent = t.footer.description;

  const footerResumeCta = document.querySelector('[data-footer-resume]');
  if (footerResumeCta) footerResumeCta.textContent = t.footer.resumeCta;

  const footerContactTitle = document.querySelector('[data-footer-contact]');
  if (footerContactTitle) footerContactTitle.textContent = t.footer.contactTitle;

  const footerMenuTitle = document.querySelector('[data-footer-menu]');
  if (footerMenuTitle) footerMenuTitle.textContent = t.footer.menuTitle;

  const footerCopyright = document.querySelector('[data-footer-copyright]');
  if (footerCopyright) footerCopyright.textContent = t.footer.copyright;

  // Update contact button
  const contactButton = document.querySelector('[data-contact-button]');
  if (contactButton) contactButton.textContent = t.contactButton;
}
