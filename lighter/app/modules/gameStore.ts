'use client';

import { useEffect, useState } from "react";

export const gameModels = [
    { id: "atom", name: "Atom", path: "/3D/atom.glb", price: 0 },
    { id: "light-2", name: "Light 2", path: "/3D/light-2.glb", price: 500 },
    { id: "light-3", name: "Light 3", path: "/3D/light-3.glb", price: 1000 },
] as const;

export type ModelId = (typeof gameModels)[number]["id"];

type GameData = {
    points: number;
    ownedModels: ModelId[];
    selectedModel: ModelId;
};

const storageKey = "lighter-game-data";
const changeEvent = "lighter-game-data-change";
const defaultData: GameData = {
    points: 0,
    ownedModels: ["atom"],
    selectedModel: "atom",
};

function isModelId(value: unknown): value is ModelId {
    return gameModels.some((model) => model.id === value);
}

export function getGameData(): GameData {
    if (typeof window === "undefined") return defaultData;

    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return defaultData;

    try {
        const data = JSON.parse(stored) as Partial<GameData>;
        return {
            points: typeof data.points === "number" && data.points >= 0 ? data.points : 0,
            ownedModels: Array.isArray(data.ownedModels)
                ? data.ownedModels.filter(isModelId)
                : ["atom"],
            selectedModel: isModelId(data.selectedModel) ? data.selectedModel : "atom",
        };
    } catch {
        return defaultData;
    }
}

function saveGameData(data: GameData) {
    window.localStorage.setItem(storageKey, JSON.stringify(data));
    window.dispatchEvent(new Event(changeEvent));
}

export function addPoints(amount: number) {
    const data = getGameData();
    saveGameData({ ...data, points: data.points + amount });
}

export function chooseModel(modelId: ModelId) {
    const data = getGameData();
    if (!data.ownedModels.includes(modelId)) return false;
    saveGameData({ ...data, selectedModel: modelId });
    return true;
}

export function buyModel(modelId: ModelId, price: number) {
    const data = getGameData();
    if (data.ownedModels.includes(modelId) || data.points < price) return false;
    saveGameData({
        points: data.points - price,
        ownedModels: [...data.ownedModels, modelId],
        selectedModel: modelId,
    });
    return true;
}

export function useGameData() {
    const [data, setData] = useState<GameData>(defaultData);

    useEffect(() => {
        const update = () => setData(getGameData());
        update();
        window.addEventListener(changeEvent, update);
        window.addEventListener("storage", update);
        return () => {
            window.removeEventListener(changeEvent, update);
            window.removeEventListener("storage", update);
        };
    }, []);

    return data;
}
