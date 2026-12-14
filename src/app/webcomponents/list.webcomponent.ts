import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { AlertComponent } from '@shared';
import { DummyWebcomponent } from './dummy-webcomponent';

@Component({
  selector: 'smp-list',
  imports: [TranslatePipe, MatButton, AlertComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dummy-webcomponent.html',
})
export class ListWebcomponent extends DummyWebcomponent {
  readonly name = 'smp-list';

  constructor() {
    super();
  }
}
