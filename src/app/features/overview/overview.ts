import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'orbit-overview',
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Overview {}
