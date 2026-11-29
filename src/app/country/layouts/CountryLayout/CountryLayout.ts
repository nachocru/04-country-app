import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet],
  templateUrl: './CountryLayout.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CountryLayout {}
