import { ChangeDetectionStrategy, Component, inject, linkedSignal } from '@angular/core';
import { CountryList } from '../../components/country-list/country-list';
import { Region } from '../../interfaces/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { CountryService } from '../../services/country';
import { ActivatedRoute, Router } from '@angular/router';

function validateQueryParams(queryParam: string ): Region {
  queryParam = queryParam.toLowerCase().trim();

  const validRegions: Record<string,  Region> = {
    africa: 'Africa',
    americas: 'Americas',
    asia: 'Asia',
    europe: 'Europe',
    oceania: 'Oceania',
    antarctic: 'Antarctic',
  }

  return validRegions[queryParam] ?? 'Africa';

}

@Component({
  selector: 'app-by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ByRegionPage {

  countryService = inject(CountryService);

   public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('region') ?? '';

  selectedRegion = linkedSignal<Region>(() => validateQueryParams(this.queryParam));

  countryResources = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {
      if (!params) return of([])
      this.router.navigate(['/country/by-region'], {
        queryParams: { region: params.region },
      });
      return this.countryService.searchByRegion(params.region)


    }
  })
}
