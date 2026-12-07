import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-valuation-method-selector',
  imports: [RouterLink],
  templateUrl: './valuation-method-selector.component.html',
  styleUrl: './valuation-method-selector.component.css'
})
export class ValuationMethodSelectorComponent {
  @Input() title = 'Choose your valuation method';
  @Input() peterLynchTitle = 'Peter Lynch stock valuation';
  @Input() peterLynchDescription = 'Estimate fair value using Peter Lynch’s approach to growth at a reasonable price.';
  @Input() peterLynchUrl = '/peter-lynch-stock-valuation';
  @Input() peterLynchLink = 'Peter Lynch valuation';
  @Input() dcfTitle = 'Discounted cash flow (DCF) valuation';
  @Input() dcfDescription = 'Estimate intrinsic value by discounting a company’s projected future cash flows.';
  @Input() dcfUrl = '/dcf-valuation-calculator';
  @Input() dcfLink = 'DCF valuation';
}
