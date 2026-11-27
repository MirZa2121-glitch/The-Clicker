'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const translations = {
    en: {
        home: "Lighter home",
        navigation: "Main navigation",
        play: "PLAY",
        back: "Back",
        score: "Score",
        reset: "Reset",
        resetMessage: "Current run score reset; saved points remain!",
        tapButton: "Tap to increase score. Current score:",
        doubled: "Doubled on x2!!!",
        tripled: "Tripled on x3!!!",
        settings: "Settings",
        store: "Store",
        points: "Points",
        buyModel: "Buy",
        useModel: "Use",
        selectedModel: "Selected",
        notEnoughPoints: "Not enough points",
        information: "Information",
        language: "Language",
        close: "Close",
        aboutTitle: "Project by Mirza",
        brandSuffix: "Glitch",
        version: "Version APATCH v3.2.2 ",
        hello: "Hello!",
        aboutText: "Second patch!! A shop for new balls and models has been added! We’ve also implemented a system for earning and saving points during gameplay. New models have been included, and more will be added in future updates! See you all soon :3",
        settingsMessage: "Choose the language for the website.",
    },
    ru: {
        home: "На главную Lighter",
        navigation: "Главное меню",
        play: "ИГРАТЬ",
        back: "Назад",
        score: "Счёт",
        reset: "Сбросить",
        resetMessage: "Счёт текущей игры сброшен, сохранённые очки остаются!",
        tapButton: "Нажмите, чтобы увеличить счёт. Текущий счёт:",
        doubled: "Удвоение x2!!!",
        tripled: "Утроение x3!!!",
        settings: "Настройки",
        store: "Магазин",
        points: "Очки",
        buyModel: "Купить",
        useModel: "Выбрать",
        selectedModel: "Выбрана",
        notEnoughPoints: "Недостаточно очков",
        information: "Информация",
        language: "Язык",
        close: "Закрыть",
        aboutTitle: "Проект Mirza",
        brandSuffix: "Glitch",
        version: "Версия APATCH v3.2.2 ",
        hello: "Привет!",
        aboutText: "Второй патч!! Было добавлен магазин новых шариков и моделей! А так же система покупки и сохранений очков набраные во время  игры. Так же были добавлены новые модели и будут добавлятся в дальнейших обновлениях! Всем до скорой встречи :3",
        settingsMessage: "Выберите язык сайта.",
    },
    az: {
        home: "Lighter ana səhifə",
        navigation: "Əsas menyu",
        play: "OYNA",
        back: "Geri",
        score: "Xal",
        reset: "Sıfırla",
        resetMessage: "Cari oyun xalı sıfırlandı, saxlanmış xallar qalır!",
        tapButton: "Xalı artırmaq üçün toxunun. Cari xal:",
        doubled: "2 dəfə artırıldı!!!",
        tripled: "3 dəfə artırıldı!!!",
        settings: "Parametrlər",
        store: "Mağaza",
        points: "Xallar",
        buyModel: "Al",
        useModel: "Seç",
        selectedModel: "Seçilib",
        notEnoughPoints: "Kifayət qədər xal yoxdur",
        information: "Məlumat",
        language: "Dil",
        close: "Bağla",
        aboutTitle: "Mirza layihəsi",
        brandSuffix: "Glitch",
        version: "Versiya APATCH v3.2.2 ",
        hello: "Salam!",
        aboutText: "İkinci yeniləmə!! Yeni toplar və modellər ala biləcəyiniz bir mağaza əlavə olundu! Həmçinin, oyun oynadıqca xal qazanıb onları toplaya biləcəyiniz bir sistem də tətbiq etdik. Yeni modellər əlavə olundu və gələcək yeniləmələrdə daha da çoxu olacaq! Tezliklə görüşənədək! :3",
        settingsMessage: "Veb-sayt üçün dili seçin.",
    },
};

type Language = keyof typeof translations;

const LanguageContext = createContext<{
    language: Language;
    setLanguage: (language: Language) => void;
    text: (typeof translations)[Language];
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, text: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const languageContext = useContext(LanguageContext);

    if (!languageContext) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }

    return languageContext;
}