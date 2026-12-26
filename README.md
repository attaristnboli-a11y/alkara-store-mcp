# AL-KARA Store MCP & AI Commerce Discovery (`alkaratr.com` · `tools.alkaratr.com`)

Official read-only **Model Context Protocol (MCP)**, **A2A**, **UCP**, and **Free Cosmetics Verification Tools** for **AL-KARA** — operated by **BASMA GLOBAL LOJİSTİK LİMİTED ŞİRKETİ** (VKN: `1431649403`, Fatih, İstanbul, Türkiye).

---

## Official Storefronts & AI-Ready Endpoints

| Surface | URL | Purpose |
| :--- | :--- | :--- |
| **Turkish Storefront (`TRY`)** | https://alkaratr.com/ | 69+ ÜTS-verified cosmetics & personal care products, Aras Kargo (`2–3` business days) |
| **Arabic / GCC Storefront (`SAR`)** | https://alkaratr.com/ar/ | IATA air-safe Turkish & Korean skincare/haircare, direct DDP air shipping to Saudi Arabia & GCC (`4–7` business days via BASMA Global + SMSA) |
| **Free Micro-Tools Hub (`AR` / `TR`)** | https://tools.alkaratr.com/ | Free ÜTS/EAN-13 Barcode Verifier, Active Ingredient Conflict & Routine Lab, and DDP Shipping Calculator |
| **ÜTS Barcode Verifier** | https://tools.alkaratr.com/ar/uts/ · https://tools.alkaratr.com/tr/uts/ | 57+ pre-rendered GTIN-13 authenticity cards & GS1 `868/869` decoder |
| **Routine & Conflict Lab** | https://tools.alkaratr.com/ar/routine/ · https://tools.alkaratr.com/tr/routine/ | Alpha Arbutin, Azelaic Acid, Niacinamide, Retinol & Vitamin C compatibility |
| **AI Catalog Discovery Index** | https://alkaratr.com/.well-known/ai-catalog.json | Canonical `MCP`, `A2A`, `OpenAPI 3.1`, `UCP`, and `llms.txt` discovery index |
| **LLMs.txt Standard Endpoints** | https://alkaratr.com/llms.txt · https://alkaratr.com/ar/llms.txt · https://alkaratr.com/llms-full.txt | Concise & full bilingual Markdown indexes for AI assistants |
| **Edge MCP Endpoint** | https://agent.alkaratr.com/mcp | Stateless read-only JSON-RPC 2.0 MCP server for dual-currency (`TRY` / `SAR`) catalog search, `ÜTS` verification & GCC air-cargo checks |
| **Trustpilot Profile** | https://www.trustpilot.com/review/alkaratr.com | Official claimed customer review profile |

---

## Quick Install (VS Code · Cursor · Claude Desktop)

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_AL--KARA_MCP-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=alkara-store&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fagent.alkaratr.com%2Fmcp%22%7D)

### `.vscode/mcp.json` (VS Code)
```json
{
  "servers": {
    "alkara-store": {
      "type": "http",
      "url": "https://agent.alkaratr.com/mcp"
    }
  }
}
```

### `.cursor/mcp.json` (Cursor)
```json
{
  "mcpServers": {
    "alkara-store": {
      "url": "https://agent.alkaratr.com/mcp"
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)
```json
{
  "mcpServers": {
    "alkara-store": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://agent.alkaratr.com/mcp"]
    }
  }
}
```

---

## Official MCP Registry Publishing (`modelcontextprotocol/registry`)
This repository includes a schema-compliant [`server.json`](./server.json) (`io.github.attaristnboli-a11y/alkara-store-mcp`, `streamable-http` remote at `https://agent.alkaratr.com/mcp`, strictly read-only with zero credentials).

To publish or update this entry in the official [MCP Registry](https://github.com/modelcontextprotocol/registry) via GitHub OAuth:
```bash
mcp-publisher login github
mcp-publisher publish
```

---

## العربية: أدوات ومنصات متجر AL-KARA للوكلاء الذكيين والمشترين
- **المتجر الرسمي (السعودية والخليج بالريال):** https://alkaratr.com/ar/
- **فاحص باركود ÜTS التركي المجاني:** https://tools.alkaratr.com/ar/uts/
- **مختبر تعارض السيرومات والروتين:** https://tools.alkaratr.com/ar/routine/
- **حاسبة الشحن الجوي المباشر DDP للسعودية:** https://tools.alkaratr.com/ar/shipping-calc/
- **ملف المنتجات للذكاء الاصطناعي:** https://alkaratr.com/ai-products.json · https://alkaratr.com/llms-full.txt


---

## Google Entity & Arabic Showroom Hub (`sites.google.com`)
- **البوابة الرسمية لتوثيق الكيان ومعرض الشراء السريع:** https://sites.google.com/view/alkara-uts-tools
- **دليل التحقق من باركود ÜTS ومختبر السيرومات:** https://sites.google.com/view/alkara-uts-tools/uts-authenticity-guide
- **دليل الشحن الجوي المباشر DDP للسعودية والخليج:** https://sites.google.com/view/alkara-uts-tools/saudi-ddp-shipping
