# Lock Speed Override

Slows the lock animation by scaling the time returned by `Date.now()` during selected `requestAnimationFrame` callbacks. The default is **25% of normal speed**.


## Firefox usage

1. Open the authorised practice page. Reload first if earlier overrides are still active.
2. Open the [Web Console](https://firefox-source-docs.mozilla.org/devtools-user/web_console/) with **Ctrl + Shift + K** (Windows/Linux) or **Cmd + Option + K** (macOS).
3. Paste the complete override script and press **Enter**. In the [multiline editor](https://firefox-source-docs.mozilla.org/devtools-user/web_console/the_command_line_interpreter/index.html), click **Run** or press **Ctrl + Enter** (**Cmd + Return** on macOS).
4. The default script prints `Lock speed override: 25%`.

## Speed values

Edit this line, then rerun the **whole script**:

```javascript
const speed = 0.25;
```

| Value | Movement speed |
| --- | --- |
| `1` | Normal (100%) |
| `0.5` | Half (50%) |
| `0.25` | Quarter (25%, default) |
| `0.1` | One tenth (10%) |

Use a value above `0` and at most `1` for practice slowdown. The console message is fixed text; update its percentage separately when changing the value.

## Restore normal speed

Run in the same page's console:

```javascript
restoreLockSpeed();
```

This restores the saved `requestAnimationFrame` and `Date.now` functions. An already queued wrapped frame may still run once. Reload the page for a clean reset; reloading also removes the override.

## Limitations

- Matches callbacks whose source contains both `Date.now()` and `setAttribute`. Page updates can break matching; unrelated callbacks can also match.
- Other synchronous code inside a matched callback also sees the altered clock. Other timing mechanisms are unaffected.
- Applying, changing, or restoring the override can cause a position jump. Display, input timing, and scoring may diverge; restoring does not undo previous game state.
- Temporary and specific to the current page. Rerun after a reload only when practice use is authorised.
