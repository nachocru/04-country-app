import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { CountryService } from '../../services/country';

@Component({
  selector: 'app-country-page',
  imports: [],
  templateUrl: './country-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryPage {
  countryCode = inject(ActivatedRoute).snapshot.params['code'];
  countryService = inject(CountryService);

  countryResource = rxResource({
    params: () => this.countryCode,
    stream: ({ params: code }) => {
      return this.countryService.searchCountryByAlphaCode(code);
    }
  });
}
