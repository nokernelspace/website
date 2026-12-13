# CSS

# [Global Values](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values).
```css
* : * !important;
* : inherit;
* : initial;
* : revert;
* : revert-layer;
* : unset;
```

# [Box Sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing)
```
box-sizing: border-box | content-box | <GLOBAL VALUE>
```

1. `content-box` : This is the initial and default value as specified by the CSS standard. The width and height properties include the `content`, but **DOES NOT** include the `padding`, `border`, or `margin`. (`Tailwind` opts for the latter since you can have Z-fighting if elements are spaced too close together)
1. `border-box` : The width and height properties include the `content`, `padding`, and `border`, but **DO NOT** include the `margin`.


# [Sizing Units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)
| Unit | Name | Equivalent to |
| :--- | :--- | :--- |
| `cm` | Centimeters | 1cm = 37.8px = 25.2/64in |
| `mm` | Millimeters | 1mm = 1/10th of 1cm |
| `Q` | Quarter-millimeters | 1Q = 1/40th of 1cm |
| `in` | Inches | 1in = 2.54cm = 96px |
| `pc` | Picas | 1pc = 1/6th of 1in |
| `pt` | Points | 1pt = 1/72nd of 1in |
| `px` | Pixels | 1px = 1/96th of 1in (automatically scales on HiDPI/Retina displays via device pixel ratio) |
| `rem` | Root em | Relative to the font-size of the root (`<html>`) element (typically 16px; scales with user browser font-size settings) |
| `em` | Ephemeral unit / Element | Relative to the font-size of the current element (for typography) or its parent (for `font-size`) |