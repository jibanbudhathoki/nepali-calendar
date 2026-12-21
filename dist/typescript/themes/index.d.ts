export declare const palettes: {
    light: {
        surface: string;
        ink: string;
        soft: string;
        accent: string;
        onAccent: string;
        weekend: string;
        range: string;
    };
    dark: {
        surface: string;
        ink: string;
        soft: string;
        accent: string;
        onAccent: string;
        weekend: string;
        range: string;
    };
};
export type ThemeOptions = {
    theme?: "light" | "dark" | "system";
    colors?: Partial<typeof palettes.light>;
};
//# sourceMappingURL=index.d.ts.map