import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { CreateWebcomponent } from './create.webcomponent';
import { DetailsWebcomponent } from './details.webcomponent';
import { ListWebcomponent } from './list.webcomponent';

describe('Dummy webcomponents', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTranslateService({ lang: 'nl_BE' })] });
    const translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('nl_BE', { DUMMY: { TEXT: 'nl tekst' } });
    translateService.setTranslation('fr_BE', { DUMMY: { TEXT: 'texte fr' } });
  });

  it.each([
    [CreateWebcomponent, 'smp-create'],
    [ListWebcomponent, 'smp-list'],
    [DetailsWebcomponent, 'smp-details'],
  ])('shouldDisplayNameAndTranslatedText_whenRendered (%p)', async (component, name) => {
    const fixture = TestBed.createComponent(component);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.name')?.textContent).toBe(name);
    expect(element.querySelector('.text')?.textContent).toBe('nl tekst');
  });

  it('shouldDisplayTextInChosenLanguage_whenLanguageInputChanges', async () => {
    const fixture = TestBed.createComponent(CreateWebcomponent);
    fixture.componentRef.setInput('language', 'fr_BE');
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.text')?.textContent).toBe('texte fr');
  });
});
