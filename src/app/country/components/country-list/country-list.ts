import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Country, RESTCountry } from '../../interfaces/rest-countries.interface';

@Component({
  selector: 'country-list',
  imports: [],
  templateUrl: './country-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryList {

  countries = input.required<Country[]>();
}
