# Tailwind

## Preflight
Preflight is `Tailwind`'s base stylesheet for CSS-reseting. Find it's source code [here](https://github.com/tailwindlabs/tailwindcss/blob/main/packages/tailwindcss/preflight.css)

A CSS reset is a set of CSS rules that aim to override the default styles provided by web browsers. The purpose of a CSS reset is to establish a consistent design across different browsers by removing any default styling that may vary between them. This creates a certain amount of headaches for developers, who can’t find out how to make their websites look the same in every browser. ([Source](https://www.geeksforgeeks.org/css/what-is-a-css-reset/))


### Remove Padding and Margins from all Elements
```css
/*
  1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
  2. Remove default margins and padding
  3. Reset all borders.
*/

*,
::after,
::before,
::backdrop,
::file-selector-button {
  box-sizing: border-box; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 2 */
  border: 0 solid; /* 3 */
}
```

### Remove all the Font Styling from h1-h6 Elements
```css
/*
  Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}
```

### Link Highlighting
**In modern web apps, `<a>` tags aren't just used for inline text** hyperlinks—they wrap navigation items, cards, buttons, logos, and sidebar links. With browser defaults, every time you wrap a component in an `<a>` tag, you have to opt out of the default blue text and underline by writing overrides. If you forget, ur thingy suddenly turns bright blue and underlined.

```css
/*
  Reset links to optimize for opt-in styling instead of opt-out.
*/
a {
  color: inherit;
  -webkit-text-decoration: inherit;
  text-decoration: inherit;
}
```

## Variables and Themeing
Find the source code for `Tailwind`'s variables and themeing [here](
https://github.com/tailwindlabs/tailwindcss/blob/main/packages/tailwindcss/theme.css)

`--spacing: 0.25rem;` - Used when generated sizers (eg. `ml-[...]`, `mr-[...]`, `pl-[...]`, `pr-[...]`) are specified without a unit. Check `docs/CSS.md#sizing-units` for what `rem` represents.
`--color-black: #000;`
`--color-white: #fff;`

## 