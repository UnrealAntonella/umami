import { register, init, getLocaleFromNavigator, locale as i18nLocale } from 'svelte-i18n';
import { locale as appLocale } from './stores';

const locales = [
  'am-ET',
  'ar-SA',
  'be-BY',
  'bg-BG',
  'bn-BD',
  'bs-BA',
  'ca-ES',
  'cs-CZ',
  'da-DK',
  'de-CH',
  'de-DE',
  'el-GR',
  'en-GB',
  'en-US',
  'es-ES',
  'es-MX',
  'fa-IR',
  'fi-FI',
  'fo-FO',
  'fr-FR',
  'ga-ES',
  'he-IL',
  'hi-IN',
  'hr-HR',
  'hu-HU',
  'id-ID',
  'it-IT',
  'ja-JP',
  'km-KH',
  'ko-KR',
  'lt-LT',
  'mn-MN',
  'ms-MY',
  'my-MM',
  'nb-NO',
  'nl-NL',
  'pl-PL',
  'pt-BR',
  'pt-PT',
  'ro-RO',
  'ru-RU',
  'si-LK',
  'sk-SK',
  'sl-SI',
  'sv-SE',
  'ta-IN',
  'th-TH',
  'tr-TR',
  'uk-UA',
  'ur-PK',
  'vi-VN',
  'zh-CN',
  'zh-TW',
];

locales.forEach(locale => {
  register(locale, () => import(`./intl/messages/${locale}.json`));
});

init({
  fallbackLocale: 'en-US',
  initialLocale: getLocaleFromNavigator(),
});

appLocale.subscribe(value => {
  i18nLocale.set(value);
});
