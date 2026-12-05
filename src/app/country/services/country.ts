import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError } from 'rxjs';
import type { CountryFinal } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';

const API_URL = 'https://api.restcountries.com/countries/v5'


@Service()
export class CountryService {

  private http = inject(HttpClient);
  private apiKey = 'rc_live_20fa4860cc3048908152ebe327be0e44';

  searchByCapital(query: string): Observable<CountryFinal[]> {
    query = query.toLowerCase().trim();

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`
    });

    return this.http.get<RESTCountry>(
      `${API_URL}/capitals?q=${encodeURIComponent(query)}`,
      { headers }
    ).pipe(
      map(restCountries => {

        const countries = restCountries.data.objects;

        // Comprobamos si hay resultados
        if (countries.length === 0) {
          throw new Error(`No se encontraron países con la capital: ${query}`);
        }

        // Transformamos los resultados
        return CountryMapper.mapRestCountryArrayToCountryArray(countries);
      }),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }

  searchByCountry(query: string): Observable<CountryFinal[]> {
    query = query.toLowerCase().trim();

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`
    });

    return this.http.get<RESTCountry>(
      `${API_URL}/name?q=${encodeURIComponent(query)}`,
      { headers }
    ).pipe(
      map(restCountries => {

        const countries = restCountries.data.objects;
        console.log(countries)

        // Comprobamos si hay resultados
        if (countries.length === 0) {
          throw new Error(`No se encontraron países con: ${query}`);
        }

        // Transformamos los resultados
        console.log(CountryMapper.mapRestCountryArrayToCountryArray(countries))
        return CountryMapper.mapRestCountryArrayToCountryArray(countries);
      }),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }
}
