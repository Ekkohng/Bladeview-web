# BladeView for the Web

A web version of the **BladeView** control from the [UWP Community Toolkit](https://github.com/hawkerm/UWPCommunityToolkit/blob/master/docs/controls/BladeView.md). It is built as two dependency-free custom elements, `<blade-view>` and `<blade-item>`, and shown on an interactive hero page.

## Usage

```html
<blade-view blade-mode="normal" auto-collapse-count-threshold="3">
  <blade-item header="Overview" width="320" is-open>Main detail content</blade-item>
  <blade-item header="Details">Secondary detail content</blade-item>
</blade-view>
```

```js
bladeView.open(newBlade, fromBlade); // drill down: closes transient blades opened after `fromBlade`
details.isOpen = true;               // or toggle the is-open attribute
bladeView.addEventListener('blade-opened', e => console.log(e.target.header));
```

## Property map

| UWP | HTML | Notes |
|---|---|---|
| `BladeMode` | `blade-mode` | `normal` · `fullscreen` |
| `AutoCollapseCountThreshold` | `auto-collapse-count-threshold` | Collapses earlier blades when exceeded |
| `Header` | `header` | Title bar text |
| `IsOpen` | `is-open` / `.isOpen` | Two-way |
| `TitleBarVisibility` | `title-bar-visibility` | `visible` · `collapsed` (not counted for auto-collapse) |
| `Width` | `width` | Number (px) or CSS length |
| `ActiveBlades` | `.activeBlades` | Open blades, in order |

Events: `blade-opened`, `blade-closed`, `blade-collapsed`, `blade-expanded`, `blades-changed`.

Open `index.html` in a browser. There is no build step. The demo data is made up.
