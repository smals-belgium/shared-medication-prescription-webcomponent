import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { AuthService, FHIR_GATEWAY_CLIENT_ID, WcAuthService } from '@shared';
import { CreateWebcomponent } from './create.webcomponent';
import { DetailsWebcomponent } from './details.webcomponent';
import { ListWebcomponent } from './list.webcomponent';

describe('Dummy webcomponents', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService({ defaultLanguage: 'nl_BE' }),
        { provide: FHIR_GATEWAY_CLIENT_ID, useValue: 'fhir-gateway' },
        { provide: AuthService, useExisting: WcAuthService },
      ],
    });
    const translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('nl_BE', { DUMMY: { TEXT: 'nl tekst' }, common: { tryAgain: 'Opnieuw' } });
    translateService.setTranslation('fr_BE', { DUMMY: { TEXT: 'texte fr' }, common: { tryAgain: 'Réessayer' } });
    translateService.use('nl_BE');
  });

  const components = [
    [CreateWebcomponent, 'smp-create'],
    [ListWebcomponent, 'smp-list'],
    [DetailsWebcomponent, 'smp-details'],
  ] as const;

  it.each(components)('shouldDisplayNameAndTranslatedText_whenRendered (%p)', async (component, name) => {
    const fixture = TestBed.createComponent(component);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.name')?.textContent).toBe(name);
    expect(element.querySelector('.text')?.textContent).toBe('nl tekst');
  });

  it.each(components)('shouldOpenAndCloseAlert_whenButtonPressed (%p)', async (component) => {
    const fixture = TestBed.createComponent(component);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('app-alert')).toBeNull();

    element.querySelector<HTMLButtonElement>('.open-alert')?.click();
    await fixture.whenStable();
    expect(element.querySelector('app-alert')?.textContent).toContain('nl tekst');

    element.querySelector<HTMLElement>('app-alert .top-right-icon')?.click();
    await fixture.whenStable();
    expect(element.querySelector('app-alert')).toBeNull();
  });

  it('shouldDisplayTextInChosenLanguage_whenLanguageInputChanges', async () => {
    const fixture = TestBed.createComponent(CreateWebcomponent);
    fixture.componentRef.setInput('language', 'fr_BE');
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.text')?.textContent).toBe('texte fr');
  });

  it('shouldInitialiseSharedAuthService_whenAccessTokenCallbackIsSet', async () => {
    const authService = TestBed.inject(AuthService);
    const init = jest.spyOn(authService, 'init');
    const getAccessToken = () => Promise.resolve('token');
    const fixture = TestBed.createComponent(ListWebcomponent);
    fixture.componentRef.setInput('getAccessToken', getAccessToken);
    await fixture.whenStable();

    expect(init).toHaveBeenCalledWith(getAccessToken);
  });
});
