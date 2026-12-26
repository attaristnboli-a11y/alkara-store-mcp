# AL-KARA Store MCP — Copilot Engineering Instructions

Authoritative rules for `attaristnboli-a11y/alkara-store-mcp` (public read-only MCP catalog, OpenAPI spec, and AI discovery docs for `https://alkaratr.com/`).

## Core Guardrails
- **Read-Only Public Catalog:** Never add write endpoints, admin actions, private customer data, API keys, tokens, or internal server paths/credentials.
- **Zero Suspended WhatsApp (`WA_COUNT = 0`):** WhatsApp Business (`+90 553 650 65 53`) is suspended. Never include `wa.me` or `api.whatsapp.com` links anywhere. Use `https://alkaratr.com/`, `info@alkaratr.com`, or text-only `+90 553 650 65 53`.
- **Dual-Market Isolation (`TRY` vs `SAR`):**
  - Turkey (`/`): `TRY` (`₺`), local shipping, full ÜTS-verified catalog.
  - Saudi Arabia & GCC (`/ar/`): `SAR` (`ر.س`) via independent `_ak_sar_price` (NEVER auto-convert `TRY -> SAR`), air-safe products only (strict IATA ban on aerosols, acetone, and alcohol-based perfumes/colognes).
- **Truth & ÜTS Integrity:** Never invent GTIN/EAN, MPN, INCI, ÜTS registration numbers, prices, or medical claims.
