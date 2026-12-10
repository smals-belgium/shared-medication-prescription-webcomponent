import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { TRANSLATIONS_BASE_URL } from './app/i18n/translations-base-url';
import { CreateWebcomponent } from './app/webcomponents/create.webcomponent';
import { DetailsWebcomponent } from './app/webcomponents/details.webcomponent';
import { ListWebcomponent } from './app/webcomponents/list.webcomponent';

const translationsBaseUrl = new URL('assets/i18n/', import.meta.url).href;

createApplication({
  providers: [...appConfig.providers, { provide: TRANSLATIONS_BASE_URL, useValue: translationsBaseUrl }],
})
  .then(({ injector }) => {
    const elements = [
      ['smp-create', CreateWebcomponent],
      ['smp-list', ListWebcomponent],
      ['smp-details', DetailsWebcomponent],
    ] as const;
    elements.forEach(([tag, component]) => {
      if (!customElements.get(tag)) {
        customElements.define(tag, createCustomElement(component, { injector }));
      }
    });
  })
  .catch((error) => console.error(error));
