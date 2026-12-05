import { ChangeDetectionStrategy, Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { CountryService } from '../../services/country';
import { CountryFinal } from '../../interfaces/country.interface';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ByCapitalPage {

  countryService = inject(CountryService);
  query = signal('')

  countryResources = resource({
    params: () => ({ query: this.query() }),
    loader: async ({ params }) => {
      if (!params.query) return []
      return await firstValueFrom(
        this.countryService.searchByCapital(params.query)
      )
    }
  })

  // countryResource = rxResource({
  //   params: this.query,
  //   stream: ({ params }) => {
  //     if (!params) return of([])
  //     return this.countryService.searchByCapital(params)
  //   }
  // })

  // isLoading = signal(false)
  // isError = signal<string|null>(null)
  // countries = signal<CountryFinal[]>([]);

  // onSearch(query: string) {
  //   if( this.isLoading() ) return

  //   this.isLoading.set(true)
  //   this.isError.set(null)

  //   this.countryService.searchByCapital(query)
  //   .subscribe({
  //     next: (resp) => {
  //       this.isLoading.set(false);
  //       this.countries.set(resp);

  //     },
  //     error: (error) => {
  //       this.isLoading.set(false);
  //       this.countries.set([]);
  //       this.isError.set(error);
  //     }
  //   });

  // }
}
