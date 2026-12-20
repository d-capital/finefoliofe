import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { FairValueComponent } from '../../components/fair-value/fair-value.component';
import { ValuationHeroComponent } from '../../components/valuation-hero/valuation-hero.component';
import { QuoteSectionComponent } from '../../components/quote-section/quote-section.component';
import { ScreenerResultsComponent } from '../../components/screener-results/screener-results.component';

@Component({
  selector: 'app-peter-lynch-landing',
  imports: [
    ValuationHeroComponent,
    FairValueComponent,
    QuoteSectionComponent,
    ScreenerResultsComponent
  ],
  templateUrl: './peter-lynch-landing.component.html',
  styleUrl: './peter-lynch-landing.component.css'
})
export class PeterLynchLandingComponent implements OnInit {
  homeUrl = '/';
  dcfUrl = '/dcf-valuation-calculator';
  homeLink = 'Valestor stock valuation tools';
  dcfLink = 'Compare with DCF valuation';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private router: Router
  ) {}

  ngOnInit(): void {
    const languagePrefix = this.router.url.split('?')[0].split('/')[1];
    if (languagePrefix === 'ru') {
      this.homeUrl = '/ru';
      this.dcfUrl = '/ru/dcf-valuation-calculator';
      this.homeLink = 'Инструменты оценки акций Valestor';
      this.dcfLink = 'Сравнить с оценкой DCF';
      this.titleService.setTitle('Метод Питера Линча: оценка справедливой стоимости акций | Valestor');
      this.metaService.updateTag({
        name: 'description',
        content: 'Оцените справедливую стоимость акций по формуле Питера Линча. Узнайте, выглядит ли акция недооцененной или переоцененной, и изучите потенциал роста.'
      });
    } else if (languagePrefix === 'es') {
      this.homeUrl = '/es';
      this.dcfUrl = '/es/dcf-valuation-calculator';
      this.homeLink = 'Herramientas de valoración de acciones de Valestor';
      this.dcfLink = 'Comparar con la valoración DCF';
      this.titleService.setTitle('Valoración de acciones con el método de Peter Lynch | Valestor');
      this.metaService.updateTag({
        name: 'description',
        content: 'Estima el valor razonable de una acción con la fórmula de Peter Lynch. Comprueba si parece infravalorada o sobrevalorada y explora su potencial.'
      });
    } else {
      this.titleService.setTitle('Peter Lynch Stock Valuation Calculator | Valestor');
      this.metaService.updateTag({
        name: 'description',
        content: 'Estimate a stock’s fair value with the Peter Lynch formula. See whether a share may be undervalued or overvalued and explore its potential.'
      });
    }
  }
}
