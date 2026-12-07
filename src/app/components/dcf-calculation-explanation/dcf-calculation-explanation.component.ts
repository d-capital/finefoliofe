import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';

interface DcfCalculationCard {
  title: string;
  description: string;
  formula: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-dcf-calculation-explanation',
  imports: [NgFor],
  templateUrl: './dcf-calculation-explanation.component.html',
  styleUrl: './dcf-calculation-explanation.component.css'
})
export class DcfCalculationExplanationComponent implements OnInit {
  title = 'How We Calculate DCF Value';
  cards: DcfCalculationCard[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const languagePrefix = this.router.url.split('?')[0].split('/')[1];
    if (languagePrefix === 'ru') {
      this.title = 'Как рассчитывается стоимость по DCF';
      this.cards = [
        {
          title: 'Средневзвешенная стоимость капитала (WACC)',
          description: 'Стоимость собственного капитала оценивается по CAPM. Затем стоимость собственного капитала и долга взвешивается по их долям в структуре капитала, а для долга учитывается налоговый эффект.',
          formula: 'Стоимость капитала = Безрисковая ставка + beta x (Доходность рынка - Безрисковая ставка)\nWACC = Доля капитала x Стоимость капитала + Доля долга x Стоимость долга x (1 - Налоговая ставка)',
          image: 'capm-wacc.png',
          imageAlt: 'Схема расчета CAPM и WACC'
        },
        {
          title: 'Прогноз и дисконтирование FCF',
          description: 'Свободный денежный поток прогнозируется на основе последнего отчетного значения с постоянным темпом роста на протяжении трехлетнего периода. Каждый прогнозный поток дисконтируется по ставке WACC.',
          formula: 'Приведенная стоимость FCF_t = FCF_t / (1 + WACC)^t',
          image: 'fcf-pv.png',
          imageAlt: 'Схема дисконтирования денежных потоков к текущей стоимости'
        },
        {
          title: 'Терминальная стоимость',
          description: 'Для оценки денежных потоков после прогнозного периода используется модель постоянного роста Гордона. Терминальный темп роста основан на годовом темпе роста ВВП страны.',
          formula: 'Терминальная стоимость = FCF последнего года x (1 + g) / (WACC - g)\nПриведенная стоимость терминальной стоимости = Терминальная стоимость / (1 + WACC)^3',
          image: 'terminal-value.png',
          imageAlt: 'Схема терминальной стоимости за пределами прогнозного периода'
        },
        {
          title: 'От стоимости компании к стоимости акции',
          description: 'Стоимость компании складывается из приведенной стоимости прогнозных денежных потоков и терминальной стоимости. После корректировки на чистый долг стоимость собственного капитала делится на число акций в обращении.',
          formula: 'Стоимость компании = сумма приведенных FCF + приведенная терминальная стоимость\nСправедливая стоимость акции = Скорректированная стоимость собственного капитала / Акции в обращении',
          image: 'final.png',
          imageAlt: 'Пример итоговой оценки акции с потенциалом роста'
        }
      ];
    } else if (languagePrefix === 'es') {
      this.title = 'Cómo calculamos el valor DCF';
      this.cards = [
        {
          title: 'Coste medio ponderado del capital (WACC)',
          description: 'El coste del patrimonio se estima mediante CAPM. Después, se ponderan el coste del patrimonio y el de la deuda según su proporción en la estructura de capital, teniendo en cuenta el efecto fiscal de la deuda.',
          formula: 'Coste del patrimonio = Tasa libre de riesgo + beta x (Rentabilidad del mercado - Tasa libre de riesgo)\nWACC = Proporción del patrimonio x Coste del patrimonio + Proporción de deuda x Coste de deuda x (1 - Tasa fiscal)',
          image: 'capm-wacc.png',
          imageAlt: 'Diagrama del cálculo de CAPM y WACC'
        },
        {
          title: 'Proyección y descuento del FCF',
          description: 'El flujo de caja libre se proyecta desde el último valor reportado con una tasa de crecimiento constante durante el período de previsión de tres años. Cada flujo proyectado se descuenta utilizando el WACC.',
          formula: 'Valor presente del FCF_t = FCF_t / (1 + WACC)^t',
          image: 'fcf-pv.png',
          imageAlt: 'Diagrama del descuento de flujos de caja a valor presente'
        },
        {
          title: 'Valor terminal',
          description: 'El modelo de crecimiento de Gordon estima los flujos de caja posteriores al período de previsión. La tasa de crecimiento terminal se basa en el crecimiento interanual del PIB del país.',
          formula: 'Valor terminal = FCF del último año x (1 + g) / (WACC - g)\nValor presente del valor terminal = Valor terminal / (1 + WACC)^3',
          image: 'terminal-value.png',
          imageAlt: 'Diagrama del valor terminal después del período de previsión'
        },
        {
          title: 'Del valor empresarial al valor por acción',
          description: 'El valor empresarial suma el valor presente de los flujos proyectados y del valor terminal. Tras ajustar por la deuda neta, el valor del patrimonio se divide entre las acciones en circulación.',
          formula: 'Valor empresarial = suma del valor presente de los FCF + valor presente del valor terminal\nValor razonable por acción = Valor del patrimonio ajustado / Acciones en circulación',
          image: 'final.png',
          imageAlt: 'Ejemplo del resultado final de valoración de una acción'
        }
      ];
    } else {
      this.cards = [
        {
          title: 'Weighted Average Cost of Capital (WACC)',
          description: 'The cost of equity is estimated using CAPM. The costs of equity and debt are then weighted by their shares of the capital structure, with the tax effect of debt included.',
          formula: 'Cost of equity = Risk-free rate + beta x (Market return - Risk-free rate)\nWACC = Equity share x Cost of equity + Debt share x Cost of debt x (1 - Tax rate)',
          image: 'capm-wacc.png',
          imageAlt: 'Diagram of CAPM and WACC calculations'
        },
        {
          title: 'Projecting and Discounting FCF',
          description: 'Free cash flow is projected from the latest reported value using a constant growth rate over a three-year forecast period. Each projected cash flow is discounted using WACC.',
          formula: 'Present value of FCF_t = FCF_t / (1 + WACC)^t',
          image: 'fcf-pv.png',
          imageAlt: 'Diagram showing cash flows discounted to present value'
        },
        {
          title: 'Terminal Value',
          description: 'The Gordon Growth Model estimates cash flows beyond the forecast period. The terminal growth rate is based on the country’s year-over-year GDP growth.',
          formula: 'Terminal value = Last-year FCF x (1 + g) / (WACC - g)\nPresent value of terminal value = Terminal value / (1 + WACC)^3',
          image: 'terminal-value.png',
          imageAlt: 'Diagram showing terminal value beyond the forecast period'
        },
        {
          title: 'From Enterprise Value to Value per Share',
          description: 'Enterprise value combines the present value of projected cash flows and terminal value. After adjusting for net debt, equity value is divided by the number of shares outstanding.',
          formula: 'Enterprise value = Sum of present values of FCF + present value of terminal value\nFair value per share = Adjusted equity value / Shares outstanding',
          image: 'final.png',
          imageAlt: 'Example of a completed stock valuation showing upside potential'
        }
      ];
    }
  }
}
