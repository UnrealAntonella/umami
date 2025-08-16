import { writable } from 'svelte/store';
import { getItem, setItem } from '@/lib/storage';
import {
  LOCALE_CONFIG,
  THEME_CONFIG,
  TIMEZONE_CONFIG,
  DATE_RANGE_CONFIG,
  DEFAULT_LOCALE,
  DEFAULT_THEME,
  DEFAULT_DATE_RANGE,
} from '@/lib/constants';
import { getTimezone } from '@/lib/date';

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    return window?.matchMedia('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light';
  }
  return DEFAULT_THEME;
}

const initialLocale =
  (typeof window !== 'undefined' && getItem(LOCALE_CONFIG)) || DEFAULT_LOCALE;
const initialTheme = (typeof window !== 'undefined' && getItem(THEME_CONFIG)) || getInitialTheme();
const initialTimezone = (typeof window !== 'undefined' && getItem(TIMEZONE_CONFIG)) || getTimezone();
const initialDateRange =
  (typeof window !== 'undefined' && getItem(DATE_RANGE_CONFIG)) || DEFAULT_DATE_RANGE;

export const locale = writable(initialLocale);
export const theme = writable(initialTheme);
export const timezone = writable(initialTimezone);
export const dateRange = writable(initialDateRange);
export const shareToken = writable(null);

if (typeof window !== 'undefined') {
  locale.subscribe(value => {
    setItem(LOCALE_CONFIG, value);
  });

  theme.subscribe(value => {
    setItem(THEME_CONFIG, value);
  });

  timezone.subscribe(value => {
    setItem(TIMEZONE_CONFIG, value);
  });

  dateRange.subscribe(value => {
    setItem(DATE_RANGE_CONFIG, value);
  });
}
