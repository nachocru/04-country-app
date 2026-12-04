import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable } from 'rxjs';
import type { CountryFinal } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';

const API_URL = 'https://api.restcountries.com/countries/v5'


@Service()
export class CountryService {

  private http = inject(HttpClient);
  private apiKey = 'rc_live_20fa4860cc3048908152ebe327be0e44';

  searchByCapital( query: string ): Observable<CountryFinal[]> {
    query = query.toLocaleLowerCase();

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`
    });

    return this.http.get<RESTCountry>(
      `${API_URL}/capitals?q=${query}`,
      { headers }
    ).pipe( map( (restCountries) => CountryMapper.mapRestCountryArrayToCountryArray(restCountries.data.objects))
  );
  }
}
