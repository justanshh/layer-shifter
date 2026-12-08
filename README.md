# Layer Shifter

![Layer Shifter](assets/preview.png)

A ScriptUI panel for [EffectCraft](https://effectcraft.dev) that staggers, offsets, trims and sequences layers, keyframes and properties with eased timing.

Pick a mode, choose an amount in frames or seconds, and apply it to your selection. Easing curves turn a flat stagger into an organic one.

![Version](https://img.shields.io/badge/version-1.2-2f6bdc)
![License](https://img.shields.io/badge/license-proprietary-6b7280)
![Platform](https://img.shields.io/badge/platform-EffectCraft-2f6bdc)

## Demo

![Layer Shifter panel](assets/panel.png)

*The panel: mode and order, easing, amount, and the two actions.*

## Features

- **Stagger with easing** - spread layers, keyframes or values with In, Out or In+Out timing and Linear through Expo curves.
- **Shift without easing** - move everything by the same amount with one click, or Shift+click Stagger.
- **Edit real keyframes** - preserves interpolation types, temporal and spatial beziers, tangents and roving state.
- **Offset property values** - nudge 1D, 2D and 3D values with separate X / Y / Z amounts.
- **Trim and sequence** - move in/out points or chain layers back to back.
- **Live preview** - the header shows the current mode, amount and easing before you apply it.

## Install

Copy `Layer_Shifter.jsx` into the `ScriptUI Panels` folder inside EffectCraft's settings folder:

| OS | Folder |
| --- | --- |
| Windows | `%APPDATA%\EffectCraft\Scripts\ScriptUI Panels` |
| macOS | `~/Library/Application Support/EffectCraft/Scripts/ScriptUI Panels` |
| Linux | `$XDG_CONFIG_HOME/effectcraft/Scripts/ScriptUI Panels` (or `~/.config/effectcraft/Scripts/ScriptUI Panels`) |

Portable builds keep their data in `EffectCraftData` next to the executable, and `EFFECTCRAFT_CONFIG_DIR` overrides the settings location.

Restart EffectCraft if the panel is not in the **Window** menu, then open **Layer Shifter** from it.

## Quick start

1. Open a comp and select two or more layers.
2. Open **Layer Shifter** from the **Window** menu.
3. Keep **Shift Layers**, set **Offset** to `10` and the unit to **Frames**, then click **Stagger**.

Each selected layer now starts 10 frames after the one before it.

## Usage

### Modes

| Mode | What it does |
| --- | --- |
| Shift Layers | Moves each selected layer's start time |
| Trim In | Moves layer in-points, keeping out-points |
| Trim Out | Moves layer out-points |
| Shift Keyframes | Shifts the selected keyframes |
| Shift Properties | Adds X / Y / Z offsets to selected property values |
| Sequence Layers | Chains selected layers back to back |

### Controls

| Control | What it does |
| --- | --- |
| Mode | Which kind of edit to apply |
| Order | Process the selection in its order, or shuffled |
| Easing | Ease In, Ease Out or Ease In & Out |
| Curve | Linear, Quad, Cubic, Quart, Quint, Expo |
| Offset | The amount, in frames or seconds |
| Frames / Seconds | Time unit for the offset |
| X / Y / Z | Property offsets, shown in Shift Properties mode only |
| Stagger | Apply the offset with a stagger |
| Shift | Apply the same offset to everything |
| Gear | Settings and defaults |

## Compatibility

- **EffectCraft 0.26.0, Windows** - tested: the panel builds, controls drive real edits, and the layer, keyframe and property modes were exercised in the EffectCraft script engine.
- **macOS and Linux** - not tested (the install paths above come from the EffectCraft source).

### Limitations

- Shift Properties supports 1D, 2D and 3D property values. Other value types show a warning and stop.
- With Stagger, the first selected item is the anchor and does not move. Use **Shift**, or Shift+click **Stagger**, to move a single property.
- An active comp with a selection is required. Keyframe mode needs selected keyframes on time-varying properties.
- Widget appearance is drawn by the host application; the script cannot set colors or fonts.

## FAQ

**The panel is not in the Window menu.**
Check that the file is directly in `ScriptUI Panels` (not a subfolder), then restart EffectCraft.

**Clicking Stagger does nothing.**
Make sure layers or properties are selected in the active comp. In Shift Properties mode only 1D/2D/3D time-varying properties are supported. With one selected property, Stagger anchors it in place - use Shift instead.

**The X/Y/Z fields are missing.**
They only appear in **Shift Properties** mode.

**Text is cut off in a narrow panel.**
Widen the panel; the layout recalculates on resize.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

**Proprietary** - see [LICENSE.md](LICENSE.md).

Copyright (c) 2026 justanshh. All rights reserved. The script is published for viewing and private use only: no copying, modification, distribution or sublicensing without written permission. It builds on a licensed commercial script, so the original vendor's End User License Agreement also applies.

## Support

- Bugs and feature requests: [GitHub Issues](https://github.com/justanshh/layer-shifter/issues)
- Contributing: see [CONTRIBUTING.md](CONTRIBUTING.md)
- Security reports: see [SECURITY.md](SECURITY.md)
