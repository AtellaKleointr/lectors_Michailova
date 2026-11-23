import { useState, useEffect } from 'react';

/**
 * useLocalStorage — хук, работающий как useState,
 * но сохраняющий значение в localStorage между сессиями.
 *
 * @param {string} key          — ключ в localStorage
 * @param {*}      initialValue — значение по умолчанию (если в localStorage пусто)
 * @returns {[*, Function]}     — [значение, setЗначение]
 */
function useLocalStorage(key, initialValue) {
    // Ленивая инициализация: читаем из localStorage только при первом рендере
    const [value, setValue] = useState(() => {
        try {
            const stored = window.localStorage.getItem(key);
            return stored !== null ? JSON.parse(stored) : initialValue;
        } catch (error) {
            console.warn(`useLocalStorage: не удалось прочитать ключ "${key}"`, error);
            return initialValue;
        }
    });

    // Синхронизация: при каждом изменении value записываем в localStorage
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn(`useLocalStorage: не удалось записать ключ "${key}"`, error);
        }
    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;