# GOMART visual QA

## Source visual truth

- Dribbble source: `https://dribbble.com/shots/27161483-GOMART-AI-Shopping-Assistant-E-commerce-App`
- Captured source screens: `references/screen-assistant.png` (Discover), `references/screen-detail.png` (Assistant), `references/screen-cart.png` (Product Details).
- Normalized source crops used for comparison: `references/qa-source-discover.png`, `references/qa-source-assistant.png`, `references/qa-source-product.png`.

## Implementation evidence

- Discover: `qa-discover-reference-state-430.png`
- Assistant with the reference query: `qa-assistant-reference-state-430.png`
- Product Details with default quantity 03: `qa-product-reference-state-430.png`
- Bag after Buy Now: `qa-bag-reference-state-430.png`
- Explore: `qa-explore-reference-state-430.png`
- Side-by-side comparison inputs: `qa-comparison-discover.png`, `qa-comparison-assistant.png`, `qa-comparison-product.png`

The browser requested a 430 x 932 mobile viewport. The in-app browser content screenshot is 430 x 863 because browser chrome is outside the page capture. Source crops and implementation screenshots were normalized to the same 430 x 863 pixel canvas at device scale factor 1 before comparison. The source's iOS status bar, Dynamic Island, keyboard, and home indicator are device-owned chrome; the Expo Web capture intentionally excludes them. Native Expo Go receives the platform status bar and IME through the runtime.

## States and interactions checked

- Discover empty state, AI entry bar, all three quick prompts, and tab navigation.
- Assistant initial greeting, text submission, user bubble, recommendation response, and horizontal product rail.
- Product Details image, rating, price, compare-at price, quantity +/- controls, Add to Cart, and Buy Now.
- Bag quantity and subtotal/total calculation, Checkout clearing to the empty state, and Bag badge.
- Explore hero, category pills, trending product, and product navigation.
- Direct `/product/1` deep link returns to Discover when no navigation history exists; in-flow back navigation returns to the previous screen.
- A clean browser tab produced no console warnings or errors during the complete flow.

## Required fidelity surfaces

- **Fonts and typography:** Inter is loaded globally with regular, medium, semibold, and bold weights. Heading, body, price, and muted metadata hierarchy matches the reference. Assistant recommendation copy is constrained to the same two-line rhythm at 430px.
- **Spacing and layout:** Discover vertical rhythm, 430px shortcut fit, assistant bubble/card proportions, product detail grouping, quantity rail, and bottom action bar were adjusted against the normalized side-by-side captures.
- **Colors and tokens:** Off-white canvas, white surfaces, charcoal navigation/action bars, lavender brand accent, muted gray metadata, and orange rating star map to the reference palette.
- **Image quality and assets:** Product, avatar, assistant, and profile images are local raster assets under `assets/`; no hotlinked or placeholder imagery remains. The detail asset includes the source thumbnail rail and pagination dots.
- **Copy and content:** Reference copy, product name, prices, rating, feature labels, prompts, and assistant response are represented in the implemented states.

## Comparison history

1. Initial pass found clipped Discover shortcuts and a three-line assistant recommendation at narrow widths. Reduced shortcut padding/type size, widened the assistant bubble, and retook the 430px captures.
2. The Discover intro and composer sat above the source rhythm by roughly 17–19px after system chrome normalization. Increased the intro spacing and retook the Discover comparison.
3. The assistant rail was too large and the user bubble too wide. Reduced recommendation card width/height and tightened user copy sizing; the final side-by-side capture shows the intended two-line response and source-like card proportions.
4. A direct deep link could emit an unhandled back-action warning. Added `router.canGoBack()` fallbacks in Product Details and Bag; clean-tab regression now returns to `/` without a new warning.

## Residual polish

- The supplied Dribbble artwork directly shows Discover, Assistant, and Product Details. Bag and Explore have no matching source screens in the supplied artwork; their navigation and purchase behaviors were tested, but their visual fidelity is an implementation interpretation.
- Native device status-bar/keyboard rendering should be checked once on a physical iOS/Android device because those surfaces are supplied by Expo Go rather than the web renderer.

final result: passed
