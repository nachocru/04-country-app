import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { CountryService } from '../../services/country';
import { CountryFinal } from '../../interfaces/country.interface';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ByCapitalPage {

  countryService = inject(CountryService);

  isLoading = signal(false)
  isError = signal<string|null>(null)
  countries = signal<CountryFinal[]>([]);

  onSearch(query: string) {
    if( this.isLoading() ) return

    this.isLoading.set(true)
    this.isError.set(null)

    this.countryService.searchByCapital(query)
    .subscribe({
      next: (resp) => {
        this.isLoading.set(false);
        this.countries.set(resp);

      },
      error: (error) => {
        this.isLoading.set(false);
        this.isError.set('Error al buscar países');
        console.error(error);
      }
    });


    // this.countryService.searchByCapital(query)
    // .subscribe( (countries) => {
    //   this.isLoading.set(false)

    //   console.log('ESTO ES LO QUE ME LLEGA')
    //   console.log(countries)
    //   // this.countries.set(countries)
    //   this.countries.set(resp.data.objects);

    //   console.log(this.countries);
    // })
  }
}
