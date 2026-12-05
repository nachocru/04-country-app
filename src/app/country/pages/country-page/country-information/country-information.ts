import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CountryFinal } from '../../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'country-information',
  imports: [DecimalPipe],
  templateUrl: './country-information.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryInformation {
  country = input.required<CountryFinal>();

  currentYear = computed( () => {
    return new Date().getFullYear();
  })
}
