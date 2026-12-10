import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DummyWebcomponent } from './dummy-webcomponent';

@Component({
  selector: 'smp-create',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 class="name">smp-create</h2>
    <p class="text">{{ 'DUMMY.TEXT' | translate }}</p>
  `,
})
export class CreateWebcomponent extends DummyWebcomponent {
  constructor() {
    super();
  }
}
