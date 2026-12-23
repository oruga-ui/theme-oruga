import { ref, watch } from "vue";

export type ColorScheme = "auto" | "light" | "dark";

const STORAGE_KEY = "oruga-theme-color-scheme";

const media = window.matchMedia("(prefers-color-scheme: dark)");

export const colorSchemes: ColorScheme[] = ["auto", "light", "dark"];

/**
 * Read the stored color scheme preference.
 * @returns the stored color scheme or `auto`
 */
function readStored(): ColorScheme {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === "light" || value === "dark") return value;
    } catch {
        // storage is not available
    }
    return "auto";
}

/**
 * Apply the color scheme to the document: `auto` follows the system setting.
 * @param scheme color scheme to apply
 */
export function applyColorScheme(scheme: ColorScheme): void {
    const root = document.documentElement;
    if (scheme === "auto") delete root.dataset.theme;
    else root.dataset.theme = scheme;

    // the examples package styles the demo only with a `dark` class
    const dark = scheme === "auto" ? media.matches : scheme === "dark";
    root.classList.toggle("dark", dark);
}

export const colorScheme = ref<ColorScheme>(readStored());

/** apply the stored color scheme as early as possible and persist changes */
export function initColorScheme(): void {
    applyColorScheme(colorScheme.value);
    // follow system changes while in auto mode
    media.addEventListener("change", () => {
        if (colorScheme.value === "auto") applyColorScheme("auto");
    });
    watch(colorScheme, (scheme) => {
        applyColorScheme(scheme);
        try {
            if (scheme === "auto") localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, scheme);
        } catch {
            // storage is not available
        }
    });
}
