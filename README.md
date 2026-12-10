# shared-medication-prescription-webcomponent

Product repository for the shared medication prescription web components (Angular Elements).

## Stack

Angular 22, Angular Material 22, EVF 21 (`@smals-belgium-shared/vas-evaluation-form-ui-*`), ngx-translate, ESLint and Jest.

## Web components

| Tag           | Purpose        |
| ------------- | -------------- |
| `smp-create`  | Create (dummy) |
| `smp-list`    | List (dummy)   |
| `smp-details` | Details (dummy)|

All three accept a `language` attribute (`nl_BE` or `fr_BE`, default `nl_BE`).

## Usage

`npm run build` produces `dist/main.js`, `dist/styles.css` and `dist/assets/i18n/*.json`. Load the script as a module
and the stylesheet from the same folder:

```html
<link rel="stylesheet" href="https://host/styles.css" />
<script type="module" src="https://host/main.js"></script>
<smp-create language="nl_BE"></smp-create>
```

Translations are fetched from `assets/i18n/` next to `main.js`.

## Commands

- `npm run build`: build the web components
- `npm run lint`: ESLint
- `npm test`: Jest

## Translations

Translations are plain JSON files per language in `public/assets/i18n/`. There is no Loco tooling.
