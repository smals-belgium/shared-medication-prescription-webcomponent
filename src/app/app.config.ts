import { HttpClient, provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject } from '@angular/core';
import { TranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { AuthService, FHIR_GATEWAY_CLIENT_ID, WcAuthService } from '@shared';
import { MergedTranslateLoader } from './i18n/merged-translate-loader';
import { TRANSLATIONS_BASE_URL } from './i18n/translations-base-url';

export const DEFAULT_LANGUAGE = 'nl_BE';

export const TRANSLATION_BUNDLES = ['shared/', ''] as const;

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideTranslateService({
      defaultLanguage: DEFAULT_LANGUAGE,
      loader: {
        provide: TranslateLoader,
        useFactory: () =>
          new MergedTranslateLoader(inject(HttpClient), inject(TRANSLATIONS_BASE_URL), TRANSLATION_BUNDLES),
      },
    }),
    { provide: FHIR_GATEWAY_CLIENT_ID, useValue: 'fhir-gateway' },
    { provide: AuthService, useExisting: WcAuthService },
  ],
};
