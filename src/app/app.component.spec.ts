import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ActivatedRoute, Router } from '@angular/router';
import { AnalyticsService } from './services/analytics.service';
import { BrowserStorageService } from './services/browser-storage.service';
import { SeoService } from './services/seo.service';
import { WindowService } from './services/window.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'finefolio-fe' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('finefolio-fe');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, finefolio-fe');
  });

  it('should prefer the URL language over a saved language preference', () => {
    const storage = jasmine.createSpyObj<BrowserStorageService>(
      'BrowserStorageService',
      ['getItem', 'setItem']
    );
    storage.getItem.and.callFake(key => key === 'isUserLangSet' ? 'yes' : 'es');
    const windowService = jasmine.createSpyObj<WindowService>(
      'WindowService',
      ['addEventListener'],
      ['pathname']
    );
    windowService.pathname = '/ru/stocks/nyse-agi/peter-lynch-fair-value-calculator';

    new AppComponent(
      {} as ActivatedRoute,
      document,
      {} as SeoService,
      {} as Router,
      storage,
      windowService,
      {} as AnalyticsService
    );

    expect(storage.setItem).toHaveBeenCalledWith('language', 'ru');
  });
});
