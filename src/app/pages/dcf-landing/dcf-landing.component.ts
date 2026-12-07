import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { SearchComponent } from '../../components/search/search.component';

@Component({
  selector: 'app-dcf-landing',
  imports: [ SearchComponent],
  templateUrl: './dcf-landing.component.html',
  styleUrl: './dcf-landing.component.css'
})
export class DcfLandingComponent implements OnInit {
  homeUrl = '/';
  peterLynchUrl = '/peter-lynch-stock-valuation';
  title = 'DCF Valuation Calculator: Estimate Intrinsic Stock Value';
  subtitle = 'Use discounted cash flow analysis to estimate a company’s intrinsic value from projected future cash flows.';
  homeLink = 'Valestor stock valuation tools';
  peterLynchLink = 'Compare with Peter Lynch stock valuation';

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
      this.title = 'DCF-калькулятор: оценка внутренней стоимости акций | Valestor';
      this.subtitle = 'Оцените внутреннюю стоимость компании методом дисконтирования прогнозируемых денежных потоков.';
      this.homeLink = 'Инструменты оценки акций Valestor';
      this.peterLynchLink = 'Сравнить с методом Питера Линча';
    } else if (languagePrefix === 'es') {
      this.homeUrl = '/es';
      this.peterLynchUrl = '/es/peter-lynch-stock-valuation';
      this.title = 'Calculadora DCF: valor intrínseco de acciones | Valestor';
      this.subtitle = 'Utiliza el análisis de flujo de caja descontado para estimar el valor intrínseco de una empresa a partir de sus flujos futuros proyectados.';
      this.homeLink = 'Herramientas de valoración de acciones de Valestor';
      this.peterLynchLink = 'Comparar con la valoración de Peter Lynch';
    }

    this.titleService.setTitle(this.title);
    this.metaService.updateTag({
      name: 'description',
      content: this.subtitle
    });
  }
}
