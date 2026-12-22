# Oruga 0.15 migration TODOs

This checklist is specific to this repository's default CSS theme and demo. It is based on the [Oruga 0.15.0-pre.1 release notes](https://github.com/oruga-ui/oruga/releases/tag/v0.15.0-pre.1).

## Current baseline

- `package.json` targets `@oruga-ui/oruga-next` and `@oruga-ui/examples` at `^0.15.0-pre.1`.
- `package-lock.json` currently resolves both packages to `0.15.0-pre.1`.
- This repository is a CSS-only default theme. It does not provide Bootstrap styles or an Oruga JS theme config.

## Remaining work

- [ ] **Add styles and demo entries for the new components.**
    - Add `Drawer`, `Progress`, and `Rating` to `src/components.ts`; the router and demo navigation are generated from this list.
    - Add default-theme SCSS for `ODrawer`, `OProgress`, and `ORating`, following the existing `o-*` class and SCSS conventions.
    - Forward the new styles from `src/assets/scss/theme.scss`.
    - Check that the matching examples are available through the installed `@oruga-ui/examples` package.

- [x] **Migrate tooltip positioning styles.**
    - The content is styled as a native popover (no border, `overflow: visible`, gap via `margin`). The arrow is placed from `data-position` for `top`, `bottom`, `left`, `right` and the corner combinations such as `top,left`. The old position classes and `--teleport` offsets were removed.
    - `$tooltip-content-multiline-width` and `&--multiline` were removed. `white-space: nowrap` stays, because `maxWidth` sets `white-space: wrap` inline and overrides it.
    - The content fades in with `@starting-style` on `:popover-open`.
    - Checked in headless Chrome: all positions, corner arrows, variant arrow colors and `maxWidth` wrapping.
    - Known limitation: when a `position-try` fallback flips the content near the viewport edge, the arrow still points in the original direction. A fix with `@container anchored(fallback: …)` is not possible yet, because the build's lightningcss minifier cannot parse it.

- [x] **Review overlay animations.**
    - The theme defines no transition rules for `ODialog`, `OPopover`, `ODropdown` or `OAutocomplete` content, so nothing conflicts with the Web Animations API presets.
    - The Vue transition rules in `src/assets/scss/utils/_animations.scss` stay: `OModal`, `OSidebar`, `OLoading`, `ONotification`, `OMenu`, `OTree`, `OListbox` and `OTable` still use `<transition>`.

- [x] **Check the shared demo examples.**
    - Every tooltip example puts a button in the default slot.
    - Upstream issues in `@oruga-ui/examples` 0.15.0-pre.1 (to fix in the `oruga` repo, not here): `tooltip/examples/templates.vue` still uses the removed `multiline`, `open-on-click`, `close-on-outside` and `close-on-escape` props, and `dialog/examples/closing.vue` still uses the removed `block-scroll` prop.
    - The examples for the new components are still open, together with the new components above.

## Audited: no local migration found

- No uses of the removed/renamed component APIs were found in this theme's `src` or `README.md`: `ariaIconLeftLabel`, the `iconLeft` prop on buttons/breadcrumb items, table `default-sort` / `sort-change`, `blockScroll` / `clipScroll`, `dragable`, the singular timepicker ARIA config keys, or the removed tooltip props.
- No component-level scroll-lock props or custom scroll-lock class settings are configured here. `src/plugins/theme.ts` exports nothing, and `src/main.ts` only configures icons. Therefore, there is no scroll-lock config to migrate. If custom scroll classes are added later, Oruga 0.15 expects `scrollClipClass` and `scrollKeepClass` in the global Oruga config.
- The dependency manifest and lockfile already target the 0.15 prerelease noted above.

## Validation after implementation

- Run `npm run test:ts` and `npm run build`.
- Smoke-test the demo routes for Drawer, Progress, and Rating, and visually check tooltip placement/wrapping and overlay animations.
