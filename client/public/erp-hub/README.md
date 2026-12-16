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

Continuation sections (`codevente_continuation_assets`):

```bash
cp ~/Downloads/codevente_continuation_assets/*.png client/public/erp-hub/continuation/
```

Key files in `continuation/`: `why-choose-mosque-scene.png`, `services-laptop-dashboard-plant.png`, `faq-question-illustration.png`, `footer-islamabad-banner.png`, benefit/process/service icons, testimonial avatars. See `ERP_HUB_CONTINUATION_ASSETS` in `erp-hub-landing-content.ts`.

Older sliced assets (`hero-bg.jpg`, `compare-erpnext.png`, etc.) are optional and can be removed after the PNGs above are in place.