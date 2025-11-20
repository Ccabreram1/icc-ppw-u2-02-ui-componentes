import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderHeuristicaComponent } from "../componets/header-heuristica/header-heuristica";

@Component({
  selector: 'app-h4-page',
  imports: [HeaderHeuristicaComponent],
  templateUrl: './h4-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class H4Page { }
