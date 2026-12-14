import { Directive, effect, inject, input, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AlertType, AuthService } from '@shared';
import { DEFAULT_LANGUAGE } from '../app.config';

@Directive()
export abstract class DummyWebcomponent {
  private readonly translateService = inject(TranslateService);
  private readonly authService = inject(AuthService);

  protected readonly AlertType = AlertType;

  abstract readonly name: string;

  readonly language = input<string>(DEFAULT_LANGUAGE);
  readonly getAccessToken = input<((audience?: string) => Promise<string | null>) | undefined>();

  protected readonly alertOpen = signal(false);

  protected constructor() {
    effect(() => {
      this.translateService.use(this.language());
    });
    effect(() => {
      const getAccessToken = this.getAccessToken();
      if (getAccessToken) {
        this.authService.init(getAccessToken);
      }
    });
  }

  protected openAlert(): void {
    this.alertOpen.set(true);
  }

  protected closeAlert(): void {
    this.alertOpen.set(false);
  }
}
