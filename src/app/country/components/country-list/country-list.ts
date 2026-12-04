import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountryFinal } from '../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'country-list',
  imports: [DecimalPipe],
  templateUrl: './country-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryList {

  countries = input.required<CountryFinal[]>();
}
