@echo off
:: Keep the terminal tab name stable across restarts.
title PERSONAL
:: Dev server (run from this folder). Served under /sankarvema on the guildtrek
:: gateway (guildtrek.lab/.qa, and guildtrek.com in prod), so run with the same
:: base URL. The port + host come from nuxt.config devServer (the canonical
:: apps.sankarvema port, 5004), which the Caddy /sankarvema route proxies to.
set "NUXT_APP_BASE_URL=/sankarvema/"
pnpm run dev
