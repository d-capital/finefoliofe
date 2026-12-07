import { Component, Input, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SearchComponent } from '../search/search.component';
import { BrowserStorageService } from '../../services/browser-storage.service';

@Component({
  selector: 'app-valuation-hero',
  imports: [RouterModule, SearchComponent],
  templateUrl: './valuation-hero.component.html',
  styleUrl: './valuation-hero.component.css'
})
export class ValuationHeroComponent implements OnInit {
  @Input() headingText?: string;
  @Input() descriptionText?: string;
  @Input() compact = false;
  @Input() valuationMethod: 'peter-lynch' | 'dcf' = 'peter-lynch';

  title:string = "Peter Lynch Fair Value Calculator";
  subtitle:string = "Invest like Peter Lynch. Find out the fair value of a stock using Peter Lynch's formula. Before buying or selling a stock, find out whether it's undervalued or overvalued to make smart investment decisions.";

  titleRu: string = "Метод Питера Линча";
  subtitleRu: string = "Инвестируй, как Питер Линч. Узнай справедливую стоимость акции по формуле Питера Линча. Перед тем как покупать или продавать акцию выясни оценки недооцененности или переоцененности, потенциал роста или снижения, чтобы принимать разумные инвестиционные решения";
  
  titleEs: string = "Calculadora de Valor Justo de Peter Lynch";
  subtitleEs: string = "Invierte como Peter Lynch. Descubre el valor justo de una acción usando su fórmula. Antes de comprar o vender una acción, averigua si está infravalorada o sobrevalorada para tomar decisiones de inversión inteligentes.";

  pageLanguage:string = 'en';

  constructor(
    private browserStorageService: BrowserStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const routeLanguage = this.router.url.split('?')[0].split('/')[1];
    const language = routeLanguage === 'ru' || routeLanguage === 'es'
      ? routeLanguage
      : this.browserStorageService.getItem('language');
    this.pageLanguage = language ? language : 'en';
    if(language == 'ru'){
      this.title = this.titleRu;
      this.subtitle = this.subtitleRu;
    }
    else if(language == 'es'){
      this.title = this.titleEs;
      this.subtitle = this.subtitleEs;

    }
    this.title = this.headingText ?? this.title;
    this.subtitle = this.descriptionText ?? this.subtitle;
  }
}
