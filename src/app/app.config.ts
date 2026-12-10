import { HttpClient, provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject } from '@angular/core';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { MergedTranslateLoader } from './i18n/merged-translate-loader';
import { TRANSLATIONS_BASE_URL } from './i18n/translations-base-url';

export const DEFAULT_LANGUAGE = 'nl_BE';

export const TRANSLATION_BUNDLES = [''] as const;

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideTranslateService({
      lang: DEFAULT_LANGUAGE,
      fallbackLang: DEFAULT_LANGUAGE,
      loader: provideTranslateLoader(
        () => new MergedTranslateLoader(inject(HttpClient), inject(TRANSLATIONS_BASE_URL), TRANSLATION_BUNDLES),
      ),
    }),
  ],
};
