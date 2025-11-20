import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HeaderHeuristicaComponent } from "../componets/header-heuristica/header-heuristica";

@Component({
  selector: 'app-h8-page',
  imports: [CommonModule, HeaderHeuristicaComponent],
  templateUrl: './h8-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class H8Page {
  avanzado = signal(false);

  toggleAvanzado() {
    this.avanzado.update(v => !v);
  }
}
