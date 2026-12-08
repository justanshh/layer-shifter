# Contributing

This is a private, single-maintainer project. Issues and pull requests are welcome from people who have access to the repository.

## Report a bug

Open an issue with:

- EffectCraft version
- operating system
- the mode and selection used
- what happened, what you expected, and steps to reproduce

## Pull requests

- Keep changes small and focused on one problem.
- Test in EffectCraft before opening the PR and say which version you used.
- Write ExtendScript-compatible JavaScript for `Layer_Shifter.jsx`: ES3 syntax only. No `let`/`const`, arrow functions, template literals or ES5+ array methods.
- Follow the surrounding style. Some of the file is intentionally flat because it was ported.
- Keep the copyright header and proprietary notices intact.
- Do not add third-party code you do not have the right to contribute.
- By contributing, you agree that your changes become part of this project under its [LICENSE.md](LICENSE.md).

## Testing

Headless smoke test in EffectCraft:

```sh
effectcraft-cli script Layer_Shifter.jsx --empty --json
```

Expected: `{"ok":true,"error":null,...}`.

For UI changes, open the panel in EffectCraft and exercise each mode: Shift Layers, Trim In, Trim Out, Shift Keyframes, Shift Properties, Sequence Layers, with both Stagger and Shift.
