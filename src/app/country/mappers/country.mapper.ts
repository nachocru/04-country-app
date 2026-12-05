import type { Country } from "../interfaces/rest-countries.interface";
import type { CountryFinal } from "../interfaces/country.interface";
import { Capital } from '../interfaces/rest-countries.interface';

export class CountryMapper {

  static mapRestCountryToCountry( restCountry: Country): CountryFinal {
    console.log('LLEGA AQUI??')
    return {
      capital: restCountry.capitals?.[0]?.name ?? 'No capital',
      code: restCountry.codes.ccn3,
      flag: restCountry.flag.emoji,
      flagSvg: restCountry.flag.url_svg,
      name: restCountry.names.translations['spa'].common ?? 'No Spanish name',
      population: restCountry.population,
      region: restCountry.region,
      subregion: restCountry.subregion,
    };
  }

  static mapRestCountryArrayToCountryArray( restCountries: Country[] ): CountryFinal[] {

    return restCountries.map(this.mapRestCountryToCountry)
  }
}
