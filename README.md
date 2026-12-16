# Fake Data Filler

A Manifest V3 Chrome extension that creates fake identities locally, then fills matching fields on the active web page.

It supports names, usernames, email addresses, phone numbers, passwords, companies, addresses, city/state/ZIP, website URLs, and bios. You can choose exactly which categories to fill and copy any visible value with one click.

## What's new in 1.0.5

- **Optional winter snowfall:** the snowflake button beside the appearance control toggles gently drifting, rotating ice crystals in the popup.
- Snowfall starts off, remembers your choice locally, and adapts to System, Dark, and Day modes. With reduced motion enabled, the crystals stay still.

## Previous update: 1.0.4

- **No popup scrolling:** the complete interface now fits below Chrome's 600-pixel action-popup limit without hiding or removing any controls.
- **Larger toolbar fox:** dedicated full-canvas 16, 24, 32, and 48-pixel action icons make the fox easier to recognize in Chrome's toolbar, including Retina displays.
- **Correct icon separation:** toolbar icons no longer reuse the transparent padding required by the Chrome Web Store listing icon.
- **Web Store-ready package icon:** the extension still includes a 128 × 128 PNG with 96 × 96 artwork and 16 pixels of transparent padding on every side.
- **Updated popup branding:** the popup badge now uses the larger action artwork while keeping the existing glow animation.

## Previous update: 1.0.3

- **Fox identity:** the fox mascot is now used in the popup and as the Chrome toolbar icon at every required size.
- **Web Store-ready icon sizing:** the 128 × 128 PNG keeps the artwork inside a 96 × 96 safe area with 16 pixels of transparent padding on every side.
- **Animated theme transitions:** System, Dark, and Day modes switch with a restrained card transition and an animated theme button.
- **Fox glow effects:** the fox badge and eyes glow when the popup opens, the theme changes, or a fresh identity is generated.
- **Ambient pixel background:** subtle moving pixels appear behind the cards in every theme, with stronger contrast in Day mode.
- **Animated identity refresh:** generating new data animates the refresh control and identity card.
- **Reliable automatic filling:** pressing **Fill selected fields** injects the field detector when needed, including on pages that were already open.
- **Improved field matching:** visible text inputs, textareas, and compatible dropdowns are detected using labels, names, IDs, placeholders, autocomplete hints, and ARIA labels.

## Chrome Web Store description

Fake Data Filler saves time when testing, designing, or completing web forms. With one click, it generates realistic placeholder details—such as names, email addresses, phone numbers, passwords, companies, and addresses—and fills matching fields on the current page.

Install it to stop repeatedly typing dummy information into registration forms, checkout flows, profile pages, and other web forms. Choose what to fill, copy individual values when needed, and instantly generate a fresh identity. All generated data stays local in your browser: no account, tracking, or external data sharing.

The popup also includes optional winter snowfall. Select the snowflake beside the theme button to turn it on or off.

## Appearance

Use the appearance button in the popup header to cycle through **System**, **Dark**, and **Day**. System mode follows Chrome's standard light/dark appearance preference and updates automatically when that preference changes.

## Icon assets

- `icons/action16.png`, `action24.png`, `action32.png`, and `action48.png` are optimized for the Chrome toolbar without Web Store padding.
- `icons/icon128.png` is the normalized package icon required by the Chrome Web Store.
- `store-assets/rendered/store-icon-128.png` is the upload-ready 128 × 128 graphic for the Chrome Developer Dashboard.

## Install locally

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Select **Load unpacked** and choose this folder.
4. Pin **Fake Data Filler**, open a web form, choose the data categories, and select **Fill selected fields**.

Generated form data is created locally. Appearance and snowfall preferences are stored only in the browser.
