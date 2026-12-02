# Day 1 Exercises

Build each component in a Vite project (see `setup.md`) or in `playground.html`. Compare with `solutions/solutions.jsx` afterwards.

## 1. Badge
A `Badge` component with props `label` and `color` (default `"gray"`). It renders a small coloured pill with the label.

## 2. Counter with limits
A `Counter` with `+`, `-` and `Reset` buttons.
- It never goes below 0 or above a `max` prop (default 10).
- Disable `-` at 0 and `+` at the max.

## 3. SearchableList
`SearchableList` takes an `items` array of strings and renders a text input. The list shows only items that contain the typed text, ignoring case. Show `"No matches"` when nothing fits.

## Stretch
- Show `"3 of 10 shown"` under the search box.
- Add a `step` prop to `Counter`.
- Give `Badge` a `children` version: `<Badge>New</Badge>`.
