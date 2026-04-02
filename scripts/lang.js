const translations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_rules: "Rules",
        nav_join: "Join",

        hero_title: "SURVIVE TOGETHER.\nRAID SMARTER.",
        hero_slogan: "Join the Elite Egypt Raiders Community",
        hero_cta_discord: "Join Egypt Raiders",
        hero_cta_squad: "Find a Squad",

        about_title: "About <span>Egypt Raiders</span>",
        about_text: "Egypt Raiders is a well-organized, non-toxic ARC Raiders community built for players who value teamwork, strategy, and respect. We provide structured raids and a professional environment.",

        why_title: "Why <span>Join Us?</span>",
        why_1_title: "Organized Raids",
        why_1_desc: "Scheduled operations and strike teams.",
        why_2_title: "Active Community",
        why_2_desc: "Always find a squad, day or night.",
        why_3_title: "No Toxicity",
        why_3_desc: "Respect is our core rule. Zero tolerance.",

        trading_title: "Trading & <span>Marketplace</span>",
        trading_subtitle: "A trusted system for Trading & Selling inside Egypt Raiders.",

        sell_title: "SELLING",
        sell_desc: "A secure and organized place to sell in-game items with trusted community members.",

        trade_title: "TRADING",
        trade_desc: "Trade gear, weapons, and resources with other Raiders in a fair and controlled system.",

        maps_title: "Map <span>Intel</span>",
        map_stella: "Stella Montis",
        map_dam: "The Dam",
        map_spaceport: "Spaceport",

        rules_title: "Server <span>Rules</span>",
        rule_1: "Respect all members. No toxicity or harassment.",
        rule_2: "Follow chain of command during raids.",
        rule_3: "Use clear comms. Keep chatter to a minimum in-game.",
        rule_4: "No cheating, exploiting, or griefing.",

        join_title: "Deploy <span>Now</span>",
        footer_copy: "© 2026 Egypt Raiders. Unofficial Community.",
        footer_fan: "Inspired by ARC Raiders."
    },
    ar: {
        nav_home: "الرئيسية",
        nav_about: "عن السيرفر",
        nav_rules: "القوانين",
        nav_join: "انضم إلينا",

        hero_title: "نقاتل معاً.\nننتصر بذكاء.",
        hero_slogan: "انضم إلى نخبة مجتمع Egypt Raiders",
        hero_cta_discord: "انضم للسيرفر",
        hero_cta_squad: "ابحث عن فريق",

        about_title: "عن <span>Egypt Raiders</span>",
        about_text: "مجتمع مصري منظم للاعبي ARC Raiders، مبني على التعاون والاستراتيجية والاحترام. نوفر ريدّات منظمة وبيئة احترافية للجميع.",

        why_title: "لماذا <span>نحن؟</span>",
        why_1_title: "ريدّات منظمة",
        why_1_desc: "عمليات مجدولة وفرق هجومية تكتيكية.",
        why_2_title: "مجتمع نشط",
        why_2_desc: "ستجد دائماً فريقاً للعب معك.",
        why_3_title: "لا للسموم",
        why_3_desc: "الاحترام هو أساسنا. لا تهاون مع المسيئين.",

        trading_title: "التجارة <span>والسوق</span>",
        trading_subtitle: "نظام موثوق للبيع والتبادل داخل مجتمع Egypt Raiders.",

        sell_title: "البيع",
        sell_desc: "مكان آمن ومنظم لبيع عناصر اللعبة مع أعضاء موثوقين من المجتمع.",

        trade_title: "التبادل",
        trade_desc: "تبادل العتاد والأسلحة والموارد مع لاعبين آخرين في نظام عادل وتحت الرقابة.",

        maps_title: "معلومات <span>الخرائط</span>",
        map_stella: "ستيلا مونتيس",
        map_dam: "السد",
        map_spaceport: "الميناء الفضائي",

        rules_title: "قوانين <span>السيرفر</span>",
        rule_1: "احترام جميع الأعضاء. يمنع السب والشتم.",
        rule_2: "اتباع تعليمات القائد أثناء الريد.",
        rule_3: "التواصل بوضوح. تجنب التشويش أثناء اللعب.",
        rule_4: "يمنع الغش أو استغلال الثغرات.",

        join_title: "انضم <span>الآن</span>",
        footer_copy: "© 2026 Egypt Raiders. مجتمع غير رسمي.",
        footer_fan: "مستوحى من لعبة ARC Raiders."
    }
};

function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    const html = document.documentElement;

    // Update HTML attributes
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update text content
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // Check if key contains HTML (like spans)
            if (translations[lang][key].includes('<')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Save preference
    localStorage.setItem('preferredLang', lang);
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    setLanguage(savedLang);

    const btn = document.getElementById('langToggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = document.documentElement.lang;
            const next = current === 'en' ? 'ar' : 'en';
            setLanguage(next);
            btn.textContent = next === 'en' ? 'العربية' : 'English';
        });
        // Set initial button text based on what we are switching TO
        btn.textContent = savedLang === 'en' ? 'العربية' : 'English';
    }
});
