import { SeoService } from './seo.service';

describe('SeoService', () => {
  it('uses the localized article slug for its canonical and removes guessed alternates', () => {
    const dom = document.implementation.createHTMLDocument('Article');
    const canonical = dom.createElement('link');
    canonical.rel = 'canonical';
    dom.head.appendChild(canonical);
    const alternate = dom.createElement('link');
    alternate.rel = 'alternate';
    alternate.hreflang = 'es';
    dom.head.appendChild(alternate);
    const service = new SeoService(dom);

    service.updateArticleSeo('ru', 'metod-dcf');

    expect(dom.documentElement.lang).toBe('ru');
    expect(canonical.href).toBe('https://valestor.com/ru/article/metod-dcf');
    expect(dom.querySelector("link[rel='alternate'][hreflang='es']")).toBeNull();
  });
});
