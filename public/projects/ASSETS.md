# Product asset manifest

All displayed raster product screenshots are real. Placeholder UI explicitly says “Product screen / pending capture”. No illustrated interface is represented as a real screen.

## Well Mode
Available: `well-mode/home.webp`, `eye-reset.webp`, `eye-session.webp`, `relax.webp`, `breathing.webp`.
Needed: `well-mode/sleep.webp`, `well-mode/progress.webp`. Original `progress.jpg` was not a history screenshot.
Optional: `well-mode/breathing.webm` (3–5 seconds).

## StacheCups
Available: `stachecups/product.webp`, `artwork.webp`, `stickers.webp`, `color.webp`, and `configured.webp` (selected from the supplied product screenshots), plus `customizer.webp` (the earlier supplied screenshot).
Optional: `stachecups/customization.webm`, `model.glb` with materials/textures.

## Live project captures

The archive captures below were taken from the deployed projects on 17 September 2026 at a 1440 × 900 viewport, then converted to local WebP files. They are served locally so the portfolio does not embed or repeatedly load remote project URLs.

- `e-sargodha/home.webp` — deployed homepage hero from `freelance-marketplace-eta.vercel.app`.
- `e-sargodha/marketplace.webp` — deployed “Why Choose Sargodha?” marketplace value proposition section.
- `zubzen-store/hero.webp` — deployed ecommerce homepage hero from `ecommerce-fronted-psi.vercel.app`.
- `zubzen-store/products.webp` — deployed “New Arrivals” product shelf captured after scrolling the homepage.
- `tdog/hero.webp` — deployed TDOG hero from `tdog-nine.vercel.app`.
- `tdog/features.webp` — deployed TDOG product explanation and breakthrough section.
- `profitzon/step-01.webp` through `step-04.webp` — real RTL questionnaire states from `profitzon.vercel.app`, advanced using visible options only.

Profitzon does not include a `result.webp`: the public flow requires a phone number and consent before any final state, so no external form was submitted and no result was fabricated.

To add a capture, place the file here and reference it from the relevant entry in `projects` (`src/data/projects.ts`) as a `screenshot` or `phones` media item. Never rename a placeholder as a real screenshot.
