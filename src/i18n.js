import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend) // carrega os textos dos arquivos JSON em /public/locales
  .use(LanguageDetector) // descobre o idioma do visitante
  .use(initReactI18next) // liga o i18next ao React
  .init({
    fallbackLng: 'pt',
    supportedLngs: ['pt', 'en'],
    load: 'languageOnly', // "pt-BR" vira "pt", "en-US" vira "en"

    detection: {
      order: ['queryString', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    backend: {
      // BASE_URL é o "endereço base" do site.
      // No seu PC é "/", mas no GitHub Pages vira "/nome-do-repositorio/".
      // Assim os textos carregam nos dois lugares.
      loadPath: `${import.meta.env.BASE_URL}locales/{{lng}}/translation.json`,
    },

    react: {
      useSuspense: false,
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
