import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountryFinal } from '../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'country-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryList {

  countries = input.required<CountryFinal[]>();

  errorMessage = input<string|unknown|null>()
  isLoading = input<boolean>(false)
  isEmpty = input<boolean>(false)
}
