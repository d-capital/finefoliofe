import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ValuationHeroComponent } from '../../components/valuation-hero/valuation-hero.component';
import { DcfCalculationExplanationComponent } from '../../components/dcf-calculation-explanation/dcf-calculation-explanation.component';
import { QuoteSectionComponent, QuoteSectionContent } from '../../components/quote-section/quote-section.component';

@Component({
  selector: 'app-dcf-landing',
  imports: [ValuationHeroComponent, QuoteSectionComponent, DcfCalculationExplanationComponent],
  templateUrl: './dcf-landing.component.html',
})
export class DcfLandingComponent implements OnInit {
  homeUrl = '/';
  peterLynchUrl = '/peter-lynch-stock-valuation';
  title = 'DCF Valuation Calculator: Estimate Intrinsic Stock Value';
  metaTitle = 'DCF Valuation Calculator: Estimate Intrinsic Stock Value | Valestor.com'
  subtitle = 'Use discounted cash flow analysis to estimate a company’s intrinsic value from projected future cash flows.';
  metaDescription = 'Use discounted cash flow analysis to estimate a company’s intrinsic value from projected future cash flows.';
  homeLink = 'Valestor stock valuation tools';
  peterLynchLink = 'Compare with Peter Lynch stock valuation';
  adamSmithQuote: QuoteSectionContent = {
    screenshot: 'adam-smith-portrait.png',
    screenshotAlt: 'Portrait of Adam Smith',
    text: 'The real price of every thing, what every thing really costs to the man who wants to acquire it, is the toil and trouble of acquiring it.',
    author: 'Adam Smith',
    authorSubtitle: 'Scottish economist and philosopher, 1723-1790'
  };

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private router: Router
  ) {}

  ngOnInit(): void {
    const languagePrefix = this.router.url.split('?')[0].split('/')[1];
    if (languagePrefix === 'ru') {
      this.homeUrl = '/ru';
      this.peterLynchUrl = '/ru/peter-lynch-stock-valuation';
      this.title = 'Калькулятор DCF: оценка внутренней стоимости акций';
      this.metaTitle = 'Калькулятор DCF: оценка внутренней стоимости акций | Valestor.com';
      this.subtitle = 'Оцените внутреннюю стоимость компании методом дисконтирования прогнозируемых денежных потоков.';
      this.metaDescription = 'Оцените внутреннюю стоимость компании методом дисконтирования прогнозируемых денежных потоков.';
      this.homeLink = 'Инструменты оценки акций Valestor';
      this.peterLynchLink = 'Сравнить с методом Питера Линча';
      this.adamSmithQuote = {
        screenshot: 'adam-smith-portrait.png',
        screenshotAlt: 'Портрет Адама Смита',
        text: 'Настоящая цена каждой вещи, то есть то, во что она действительно обходится тому, кто хочет её приобрести - это труд и хлопоты, затраченные на её получение.',
        author: 'Адам Смит',
        authorSubtitle: 'Шотландский экономист и философ, 1723–1790'
      };
    } else if (languagePrefix === 'es') {
      this.homeUrl = '/es';
      this.peterLynchUrl = '/es/peter-lynch-stock-valuation';
      this.title = 'Calculadora DCF: valor intrínseco de acciones';
      this.metaTitle = 'Calculadora DCF: valor intrínseco de acciones | Valestor.com';
      this.metaDescription = 'Utiliza el análisis de flujo de caja descontado para estimar el valor intrínseco de una empresa a partir de sus flujos futuros proyectados.';
      this.subtitle = 'Utiliza el análisis de flujo de caja descontado para estimar el valor intrínseco de una empresa a partir de sus flujos futuros proyectados.';
      this.homeLink = 'Herramientas de valoración de acciones de Valestor';
      this.peterLynchLink = 'Comparar con la valoración de Peter Lynch';
      this.adamSmithQuote = {
        screenshot: 'adam-smith-portrait.png',
        screenshotAlt: 'Retrato de Adam Smith',
        text: 'El precio real de cada cosa, lo que realmente cuesta a quien desea adquirirla, es el trabajo y la molestia de obtenerla.',
        author: 'Adam Smith',
        authorSubtitle: 'Economista y filósofo escocés, 1723-1790'
      };
    }

    this.titleService.setTitle(this.metaTitle);
    this.metaService.updateTag({
      name: 'description',
      content: this.metaDescription
    });
  }
}
