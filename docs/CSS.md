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


# [Sizing Units]