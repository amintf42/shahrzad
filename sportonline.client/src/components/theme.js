import { createTheme } from "@mui/material/styles";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";

export const theme = createTheme({
    direction: "rtl",
    typography: {
        fontFamily: "IRANSansXFaNum",
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    margin: 0,
                    color: "rgba(0, 0, 0, 0.87)",
                    fontFamily: "IRANSansXFaNum",
                    fontSize: "1rem",
                    lineHeight: 1.5,
                },
                a: {
                    color: "black",
                    textDecoration: "none",
                    "&:hover": {
                        color: "black",
                        direction: "rtl",
                        textDecoration: "none",
                    }
                }
            },
        },
    },
});
export const cacheRtl = createCache({
    key: "muirtl",
    stylisPlugins: [prefixer, rtlPlugin],
});