import { Country } from './../interfaces/rest-countries.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import type { CountryFinal } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://api.restcountries.com/countries/v5'


@Service()
export class CountryService {

  private http = inject(HttpClient);
  private apiKey = 'rc_live_20fa4860cc3048908152ebe327be0e44';
  private queryCacheCapital = new Map<string, CountryFinal[]>();
  private queryCacheCountry = new Map<string, CountryFinal[]>();
  private queryCacheRegion = new Map<Region, CountryFinal[]>();


  searchByCapital(query: string): Observable<CountryFinal[]> {
    query = query.toLowerCase().trim();

    if ( this.queryCacheCapital.has(query) ){
      return of( this.queryCacheCapital.get(query) ?? []);
    }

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
      tap( countries => this.queryCacheCapital.set(query, countries)),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }

  searchByCountry(query: string): Observable<CountryFinal[]> {
    query = query.toLowerCase().trim();

    if ( this.queryCacheCountry.has(query) ){
      return of( this.queryCacheCountry.get(query) ?? []);
    }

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
      delay(2000),
      tap( countries => this.queryCacheCountry.set(query, countries)),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }

  searchCountryByAlphaCode(query: string) {
    query = query.toLowerCase().trim();

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`
    });

    return this.http.get<RESTCountry>(
      `${API_URL}/codes.ccn3/${encodeURIComponent(query)}`,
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
      map(countries => countries.at(0)),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }

  searchByRegion(region: Region) {
    const url = `${API_URL}/region/${region}`;

    if ( this.queryCacheRegion.has(region) ){
      return of( this.queryCacheRegion.get(region) ?? []);
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`
    });

    return this.http.get<RESTCountry>(
      url,
      { headers }
    ).pipe(
      map(restCountries => {

        const countries = restCountries.data.objects;
        console.log(countries)

        // Comprobamos si hay resultados
        if (countries.length === 0) {
          throw new Error(`No se encontraron países con: ${region}`);
        }

        // Transformamos los resultados
        console.log(CountryMapper.mapRestCountryArrayToCountryArray(countries))
        return CountryMapper.mapRestCountryArrayToCountryArray(countries);
      }),
      tap( countries => this.queryCacheRegion.set(region, countries)),
      catchError(error => {
        console.error('Error fetching countries:', error);

        return throwError(() => error);
      })
    );
  }
}
