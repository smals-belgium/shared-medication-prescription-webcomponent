import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { AlertComponent } from '@shared';
import { DummyWebcomponent } from './dummy-webcomponent';

@Component({
  selector: 'smp-create',
  imports: [TranslatePipe, MatButton, AlertComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dummy-webcomponent.html',
})
export class CreateWebcomponent extends DummyWebcomponent {
  readonly name = 'smp-create';

  constructor() {
    super();
  }
}
