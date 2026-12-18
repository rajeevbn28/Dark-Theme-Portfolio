import { FC, useEffect } from "react";

import { useColorMode } from "@chakra-ui/react";

import { MoonIcon, SunIcon } from "utils/Icons";

export const ColorModeButton: FC = () => {
    const { colorMode, toggleColorMode } = useColorMode();

    useEffect(() => {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(colorMode);

        const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        themeColor?.setAttribute("content", colorMode === "dark" ? "#1A202C" : "#FFFFFF");
    }, [colorMode]);

    return (
        <button
            aria-label="appearance"
            style={{
                background: "transparent",
                color: colorMode === "light" ? "#1A202C" : "#FFFFFF",
                fontSize: "18px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "32px",
                height: "32px",
            }}
            onClick={() => {
                toggleColorMode();
                window.scrollBy(0, 1);
                window.scrollBy(0, -1);
            }}
        >
            {colorMode === "light" ? <MoonIcon /> : <SunIcon />}
        </button>
    );
};
