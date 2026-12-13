1. Check `docs/COMPONENTS.md` for documentation on `React.js` components
1. Check `docs/TAILWIND.md` for documentation on how a default `Tailwind` config affects CSS styling
1. Find CSS attributes notes in `docs/CSS.md`
1. If you are on a Linux machine check `docs/LINUX.md` 
1. If you are on a Windows machine check `docs/WINDOWS.md` 
1. If you are on a macOS machine check `docs/MACOS.md` 
1. **DO NOT** look at `HUMAN.md`. These are notes for human maintainers who are unfamiliar with certain concepts and design paradigms


# Notes Symbol Key
`>` - when referencing HTML DOM elements with CSS selectors and documentating their child element structure `>` indicates a DOM element nested **one** layer below and `>>` indicates a DOM element nested **two** layers below

# Stack
`node`          - as the `Javascript` runtime environment
`tsc`           - as the `Typescript` to `Javascript` transpiler
`react.js`      - for Javascript event handling and UI Components
`tailwindcss`   - for CSS Stylesheet Reseting and styling with HTML `class=` attributes
`vite`          - for client bundling system and Server Side Rendering (`SSR`)

# Product Listing Page
## CSS Styling, Layouts, and Containers
### Top
`#header`
`#header/container`
    > left padded by 40 units `pl-40`
    > right padded by 40 units `pr-40`

`#header/container/account` - container for header Login / Register Buttons and changes to its profile picture when a user is logged in
    > `<button class="w-25" id="login-button">`
    > `<button class="w-25" id="register-button">`

`#header/container/home` - trademark banner icon
    > `<button id="home-button">`


### Search Filters
All of these Clickable elements are hooked via JSX using HTML5's built-in `onClick` anonymous function handler. React.js makes the code easier to read by merging the model, view, and controller in a single file/React Component.

`#search`                    - container for product search query filter
`#search/type/webservice`    - cloud hosted web applications
`#search/type/desktop`       - desktop applications
`#search/type/mobile`        - Android & iOS applications
`#search/type/games`         - Cross-platform Games
`#search/type/oss`           - Open Source Software
`#search/price/free`         - Free Stuff
`#search/price/low`          - Low Cost Software
`#search/price/medium`       - Medium Cost Software
`#search/price/high`         - Large Cost Software
`#search/misc/cybersecurity` - Cybersecurity Stuff
`#search/misc/blog`          - Substack/Blog stuff
`#search/misc/life`          - Random Hardware stuff for Life, kinda like etsy-ish stuff
`#search/misc/subscription`  - Random subscription stuff. Use Payhip as a licensing server
`#search/misc/perpetual`     - Random Perpetual license/free-to-own/shareware sojjjftware
`#search/misc/services`      - stuff ppl need to actually contact me for. email at `business@eepytechnologies.uk`

### Product Listings
`#root`
`#root/content`              - container for product item listings

### Bottom
`#tail`
`#tail/newsletter`
`#tail/blog`
`#tail/footer`

