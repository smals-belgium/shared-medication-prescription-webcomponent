import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { forkJoin, map, Observable } from 'rxjs';

export class MergedTranslateLoader implements TranslateLoader {
  constructor(
    private readonly http: HttpClient,
    private readonly baseUrl: string,
    private readonly bundles: readonly string[],
  ) {}

  getTranslation(lang: string): Observable<TranslationObject> {
    const requests = this.bundles.map((bundle) =>
      this.http.get<TranslationObject>(`${this.baseUrl}${bundle}${lang}.json`),
    );
    return forkJoin(requests).pipe(map((parts) => Object.assign({}, ...parts) as TranslationObject));
  }
}
