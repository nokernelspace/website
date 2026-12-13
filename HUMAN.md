# React Memoization
- React's caching system for repeating components in parent components

you should not blanket-memoize every repeating component. React is already very fast at rendering standard DOM elements, and React.memo adds its own overhead: on every parent render, React has to store the previous props in memory and run a shallow comparison loop over every prop before deciding whether to render.

If the props are changing frequently anyway (making the comparison fail) or the component itself is lightweight, React.memo actually makes your app slightly slower and uses more memory.
When to Memoize Repeating Components

    - Large or long lists: You are rendering dozens or hundreds of items (like table rows, feed cards, or grid tiles) and updating one item causes the parent to re-render the entire list.

    - Expensive item rendering: Each repeating item contains heavy sub-trees, complex SVGs, charts, or expensive formatting logic.

    - Frequent parent updates: The parent component re-renders rapidly (e.g., on every keystroke in a search bar, mouse movement, or live timer tick), while the list items themselves stay static.