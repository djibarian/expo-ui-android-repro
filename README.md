# expo-ui Android repro

Minimal reproduction for two independent Android `@expo/ui` issues.

1. **`TextInput.focus()` does not reopen the keyboard.** When the field still
   holds focus (for example after the keyboard is dismissed with the system
   back gesture), `inputRef.current.focus()` is a no-op.
2. **A custom font family ignores `fontWeight` and `fontStyle`.** With a family
   registered through the `expo-font` config plugin, `Text` always draws the
   regular face; the family's bold and italic faces are never selected.

## Run

```sh
npm install
npx expo run:android
```

Requires an Android development build, since `@expo/ui` is not available in
Expo Go.

On Android 17 and later the system may ask for local network access ("nearby
devices") so the app can reach the Metro server; allow it.

## Focus tab

1. Tap the field and type something.
2. Dismiss the keyboard with the system back gesture. The field keeps focus
   (`focused: true` in the status block).
3. Tap `inputRef.current.focus()`.

Expected: the keyboard opens again.

Actual: the keyboard stays hidden (`keyboard: hidden`, and the `focus()` call
is logged but does nothing). Calling `blur()` first and then `focus()` does
reopen it, because that produces a real focus transition.

| Keyboard shown | Keyboard dismissed, field still focused | After `focus()` |
| --- | --- | --- |
| ![Keyboard shown](docs/focus-keyboard-shown.png) | ![Keyboard dismissed, field still focused](docs/focus-before-focus-call.png) | ![After focus(), keyboard still hidden](docs/focus-after-focus-call.png) |

## Fonts tab

The `Rubik` family is registered as one family with 400, 700 and 400-italic
faces (see `app.json`).

Expected: `Rubik 400` and `Rubik 700` use different faces, and
`Rubik 400 italic` is italic.

Actual: all samples use the regular face. Compose does not synthesize a bold
face here either.

![Fonts tab](docs/fonts.png)
