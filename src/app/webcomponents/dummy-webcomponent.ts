import { Directive, effect, inject, input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANGUAGE } from '../app.config';

@Directive()
export abstract class DummyWebcomponent {
  private readonly translateService = inject(TranslateService);

  readonly language = input<string>(DEFAULT_LANGUAGE);

  protected constructor() {
    effect(() => {
      this.translateService.use(this.language());
    });
  }
}
