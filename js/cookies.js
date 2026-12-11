/*
 * Cookie lišta (CookieConsent v3, orestbida) + Google Consent Mode v2.
 * Výchozí stav souhlasu (vše "denied") je nastaven inline v <head> před GTM.
 * Zde se po volbě návštěvníka a při každém načtení stránky (podle uložené volby)
 * posílá gtag('consent', 'update', ...) a událost consent_update do dataLayer.
 */
(function () {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }

    function updateConsent() {
        var analytics = CookieConsent.acceptedCategory('analytics');
        var marketing = CookieConsent.acceptedCategory('marketing');
        gtag('consent', 'update', {
            analytics_storage: analytics ? 'granted' : 'denied',
            ad_storage: marketing ? 'granted' : 'denied',
            ad_user_data: marketing ? 'granted' : 'denied',
            ad_personalization: marketing ? 'granted' : 'denied'
        });
        window.dataLayer.push({ event: 'consent_update' });
    }

    CookieConsent.run({
        cookie: { name: 'cc_cookie', expiresAfterDays: 182 },
        guiOptions: {
            consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true },
            preferencesModal: { layout: 'box', equalWeightButtons: true }
        },
        categories: {
            necessary: { enabled: true, readOnly: true },
            analytics: {},
            marketing: {}
        },
        // onConsent se volá po prvním souhlasu i při každém dalším načtení stránky
        onConsent: updateConsent,
        onChange: updateConsent,
        language: {
            default: 'cs',
            translations: {
                cs: {
                    consentModal: {
                        title: 'Používáme cookies',
                        description: 'Nezbytné cookies zajišťují fungování webu. S vaším souhlasem použijeme také analytické cookies, abychom věděli, jak web používáte, a marketingové cookies pro měření a zlepšování naší reklamy.',
                        acceptAllBtn: 'Přijmout vše',
                        acceptNecessaryBtn: 'Odmítnout',
                        showPreferencesBtn: 'Nastavení'
                    },
                    preferencesModal: {
                        title: 'Nastavení cookies',
                        acceptAllBtn: 'Přijmout vše',
                        acceptNecessaryBtn: 'Odmítnout vše',
                        savePreferencesBtn: 'Uložit nastavení',
                        closeIconLabel: 'Zavřít',
                        sections: [
                            {
                                description: 'Zde si můžete vybrat, které kategorie cookies povolíte. Svou volbu můžete kdykoli změnit odkazem „Nastavení cookies“ v patičce webu.'
                            },
                            {
                                title: 'Nezbytné cookies',
                                description: 'Jsou nutné pro správné fungování webu (např. uložení vaší volby cookies). Nelze je vypnout.',
                                linkedCategory: 'necessary'
                            },
                            {
                                title: 'Analytické cookies',
                                description: 'Pomáhají nám pochopit, jak návštěvníci web používají (Google Analytics). Údaje jsou souhrnné.',
                                linkedCategory: 'analytics'
                            },
                            {
                                title: 'Marketingové cookies',
                                description: 'Slouží k měření účinnosti a zlepšování reklamy (Google Ads).',
                                linkedCategory: 'marketing'
                            }
                        ]
                    }
                }
            }
        }
    });
})();
