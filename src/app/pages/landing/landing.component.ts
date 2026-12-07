import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ValuationHeroComponent } from '../../components/valuation-hero/valuation-hero.component';
import { ValuationMethodSelectorComponent } from '../../components/valuation-method-selector/valuation-method-selector.component';
import { ReliableDataComponent } from '../../components/reliable-data/reliable-data.component';
import { HowItWorksComponent } from '../../components/how-it-works/how-it-works.component';
import { ExamplesComponent } from '../../components/examples/examples.component';
import { BlogPreviewComponent } from '../../components/blog-preview/blog-preview.component';
import { FaqComponent } from '../../components/faq/faq.component';
import { ScreenerAfterScreeningComponent } from "../../components/screener-after-screening/screener-after-screening.component";

type LandingLanguage = 'en' | 'ru' | 'es';

@Component({
  selector: 'app-landing',
  imports: [
    ValuationHeroComponent,
    ValuationMethodSelectorComponent,
    ReliableDataComponent,
    HowItWorksComponent,
    ExamplesComponent,
    BlogPreviewComponent,
    FaqComponent,
    ScreenerAfterScreeningComponent
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit {
  language: LandingLanguage = 'en';
  peterLynchUrl = '/peter-lynch-stock-valuation';
  dcfUrl = '/dcf-valuation-calculator';
  title = 'Stock Valuation Tools for Informed Investing';
  subtitle = 'Explore a stock’s potential with clear, data-driven valuation tools. Choose a method that fits your analysis.';
  methodsHeading = 'Choose your valuation method';
  peterLynchTitle = 'Peter Lynch stock valuation';
  peterLynchDescription = 'Estimate fair value using Peter Lynch’s approach to growth at a reasonable price.';
  dcfTitle = 'Discounted cash flow (DCF) valuation';
  dcfDescription = 'Estimate intrinsic value by discounting a company’s projected future cash flows.';
  peterLynchLink = 'Peter Lynch valuation';
  dcfLink = 'DCF valuation';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private router: Router
  ) {}

  ngOnInit(): void {
    const languagePrefix = this.router.url.split('?')[0].split('/')[1];
    this.language = languagePrefix === 'ru' || languagePrefix === 'es' ? languagePrefix : 'en';

    if (this.language === 'ru') {
      this.peterLynchUrl = '/ru/peter-lynch-stock-valuation';
      this.dcfUrl = '/ru/dcf-valuation-calculator';
      this.title = 'Оценка акций — инструменты для инвесторов | Valestor';
      this.subtitle = 'Оцените потенциал акций с помощью понятных инструментов фундаментального анализа. Выберите подходящий метод.';
      this.methodsHeading = 'Выберите метод оценки';
      this.peterLynchTitle = 'Оценка акций по методу Питера Линча';
      this.peterLynchDescription = 'Оцените справедливую стоимость акций с помощью подхода Питера Линча к инвестициям в рост по разумной цене.';
      this.dcfTitle = 'Оценка акций методом DCF';
      this.dcfDescription = 'Рассчитайте внутреннюю стоимость, дисконтируя прогнозируемые денежные потоки.';
      this.peterLynchLink = 'Метод Питера Линча';
      this.dcfLink = 'Оценка методом DCF';
    } else if (this.language === 'es') {
      this.peterLynchUrl = '/es/peter-lynch-stock-valuation';
      this.dcfUrl = '/es/dcf-valuation-calculator';
      this.title = 'Herramientas de valoración de acciones para invertir | Valestor';
      this.subtitle = 'Analiza el potencial de una acción con herramientas claras de valoración fundamental. Elige el método que mejor se adapte a tu análisis.';
      this.methodsHeading = 'Elige un método de valoración';
      this.peterLynchTitle = 'Valoración de acciones de Peter Lynch';
      this.peterLynchDescription = 'Estima el valor razonable con el enfoque de Peter Lynch de crecimiento a un precio razonable.';
      this.dcfTitle = 'Valoración por flujo de caja descontado (DCF)';
      this.dcfDescription = 'Explora el valor intrínseco descontando los flujos de caja futuros proyectados.';
      this.peterLynchLink = 'Explora el método de Peter Lynch';
      this.dcfLink = 'Explora la valoración DCF';
    }

    this.titleService.setTitle(this.title);
    this.metaService.updateTag({
      name: 'description',
      content: this.subtitle
    });
  }
}
