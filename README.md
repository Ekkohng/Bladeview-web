# BladeView for the Web

A web version of the **BladeView** control from the [UWP Community Toolkit](https://github.com/hawkerm/UWPCommunityToolkit/blob/master/docs/controls/BladeView.md). It is built as two dependency-free custom elements, `<blade-view>` and `<blade-item>`, and shown on an interactive hero page.

[Test BladeView on GitHub Pages](https://ekkohng.github.io/Bladeview-web/#demo)

Open **Settings** on desktop to choose **Normal** or **Full Screen** for each blade. Try changing the RF board to Full Screen, then uncheck **Show All resources** to give the board more room. Check it again to bring back the primary blade with its selection intact. Switch themes to see the abstract woven diamonds in the uncovered space.

## Animated preview

The walkthroughs show a working **BladeView** concept: select a resource, open its `<blade-item>`, then drill down into Configuration while retaining the earlier blades. The animations loop automatically; for actual interaction, open [the demo](https://ekkohng.github.io/Bladeview-web/#demo).

| Light — predominantly white | Dark — predominantly black |
|:--:|:--:|
| ![BladeView Light theme animated walkthrough](./assets/bladeview-light.svg) | ![BladeView Dark theme animated walkthrough](./assets/bladeview-dark.svg) |

The yellow signature dash, geometric line icons, single-line list rows, forward arrows, and progressive blades match the sample design. These are animated SVG illustrations of the behavior rather than executable components inside GitHub's README.

## Usage

```html
<blade-view auto-collapse-count-threshold="3">
  <blade-item primary header="Overview" width="320" is-open>Main detail content</blade-item>
  <blade-item header="Details" blade-mode="fullscreen">Secondary detail content</blade-item>
</blade-view>
```

```js
bladeView.open(newBlade, fromBlade); // drill down: closes transient blades opened after `fromBlade`
details.isOpen = true;               // or toggle the is-open attribute
bladeView.addEventListener('blade-opened', e => console.log(e.target.header));
```

## Full Screen

Set `blade-mode="fullscreen"` on a Blade Item or set its `.bladeMode` property. The item keeps its configured width as a base and grows into the remaining space. Multiple expanded items split the extra space equally. The view stays in place. When space runs out, normal scrolling and auto-collapse still apply.

Set the initial mode on each item. The demo keeps Settings choices when you close and reopen a blade until you reset or reload the page. Notifications defaults to Full Screen. Secondary blades retain Close and can still collapse automatically at the configured threshold.

Mark the main item with `primary`. It stays open, ignores Escape and close requests, and is exempt from automatic collapse. Hiding it on desktop preserves the item and its state.

On detected mobile and foldable devices, Settings is hidden, the primary blade remains available and each item uses its regular width. Hosts with additional device information can set `disable-fullscreen` on the view to enforce the same behaviour.

## Property map

| UWP | HTML | Notes |
|---|---|---|
| Primary blade | `primary` | Stays open and expanded |
| `BladeMode` | `blade-mode` | `normal` · `fullscreen` |
| `AutoCollapseCountThreshold` | `auto-collapse-count-threshold` | Collapses earlier blades when exceeded |
| `Header` | `header` | Title bar text |
| `IsOpen` | `is-open` / `.isOpen` | Two-way |
| `TitleBarVisibility` | `title-bar-visibility` | `visible` · `collapsed` (not counted for auto-collapse) |
| `Width` | `width` | Number (px) or CSS length |
| `ActiveBlades` | `.activeBlades` | Open blades, in order |

Events: `blade-opened`, `blade-closed`, `blade-collapsed`, `blade-expanded`, `blades-changed`.

Open `index.html` in a browser. There is no build step. The demo data is made up.
