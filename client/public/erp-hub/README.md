# ERP hub assets (high-res)

Copy from your design export folder:

```bash
cp ~/Downloads/codevente_website_assets/*.png client/public/erp-hub/
```

Required files:

| File | Usage |
|------|--------|
| `hero-header.png` | Full hero banner (mosque + headline + dashboard) |
| `erpnext-card.png` | ERP comparison column |
| `odoo-card.png` | ERP comparison column |
| `tally-card.png` | ERP comparison column |
| `trading-distribution-card.png` | Industry tile |
| `manufacturing-card.png` | Industry tile |
| `retail-ecommerce-card.png` | Industry tile |
| `services-card.png` | Industry tile |

Referenced in `client/src/lib/erp-hub-landing-content.ts` as `ERP_HUB_ASSETS`.

Older sliced assets (`hero-bg.jpg`, `compare-erpnext.png`, etc.) are optional and can be removed after the PNGs above are in place.