# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2] - 2026-12-08

### Added

- Live preview line in the panel header (mode, amount, easing).
- Responsive layout that fills the panel width and recalculates on resize.
- Separate **Shift** action for a uniform offset, alongside **Stagger**.
- Drawn header banner and uppercase section labels with separator lines.
- Copyright and proprietary notices in the script, README and LICENSE.

### Changed

- Clearer mode names: Shift Layers, Trim In, Trim Out, Shift Keyframes, Shift Properties, Sequence Layers.
- Order options renamed to Selection Order and Random Order.
- Settings dialog cleanup: OK/Cancel now close it, Reset Defaults restores values, tips are short lines.

### Removed

- Third-party product and vendor naming from the UI, metadata and README.

## [1.1] - 2026-12-08

### Added

- EffectCraft compatibility layer for ScriptUI panels.

### Changed

- Compact, left-aligned layout with fixed control widths.
- Renamed the panel to Layer Shifter.

### Fixed

- Hidden X/Y/Z group is now actually hidden outside Shift Properties mode.

## [1.0] - 2026-12-08

### Added

- Initial EffectCraft port of the ScriptUI panel: layer, keyframe and property offsets with easing, trimming and sequencing.
