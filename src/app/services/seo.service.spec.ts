import { SeoService } from './seo.service';

describe('SeoService', () => {
  let document: Document;
  let service: SeoService;

  beforeEach(() => {
    document = window.document.implementation.createHTMLDocument();
    service = new SeoService(document);
  });

  it('sets the document language for localized routes', () => {
    service.updateSeoTags('/ru/stocks/nyse-agi/peter-lynch-fair-value-calculator');
    expect(document.documentElement.lang).toBe('ru');

    service.updateSeoTags('/es/stocks/nyse-agi/peter-lynch-fair-value-calculator');
    expect(document.documentElement.lang).toBe('es');
  });

  it('uses English for the root-language routes', () => {
    service.updateSeoTags('/stocks/nyse-agi/peter-lynch-fair-value-calculator');
    expect(document.documentElement.lang).toBe('en');
  });
});
