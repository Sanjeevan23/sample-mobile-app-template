# sample-mobile-app-template

Starter Expo + React Native app with a minimal navigation setup. Clone it as the
base for a new app.

## Why this exists

Every new app needs the same thing: a stack navigator and a place to hang
screens off it. This repo is that skeleton, already wired up. Instead of
re-installing React Navigation and re-figuring the `NavigationContainer` /
`Stack.Navigator` / `RootStackParamList` boilerplate each time, clone this and
start adding screens.

The pattern to follow:

- **One navigator file** — `src/navigator/StackNavigator.tsx` holds the container,
  the stack, and `RootStackParamList` (the typed list of every screen + its
  params). This is the single source of truth for what screens exist.
- **One file per screen** in `src/screens/`, each a plain `React.FC`.
- To maintain screens you touch two places: add the screen to
  `RootStackParamList`, and add a `<Stack.Screen>` for it. Nothing else.

## Stack

- Expo SDK 54, React Native 0.81, React 19
- TypeScript
- React Navigation (native-stack)

## Run

```bash
npm install
npm start        # then press i / a / w
```

## Structure

```
App.tsx                          # renders <StackNavigator />
src/
  navigator/StackNavigator.tsx   # NavigationContainer + stack + RootStackParamList
  screens/SampleScreen.tsx       # example screen
  assets/                        # icons / splash (referenced from app.json)
```

## Add a screen

1. Create `src/screens/MyScreen.tsx` exporting a `React.FC`.
2. Add it to `RootStackParamList` in `src/navigator/StackNavigator.tsx`
   (`MyScreen: undefined;`, or `MyScreen: { id: string };` if it takes params).
3. Add `<Stack.Screen name="MyScreen" component={MyScreen} />` to the navigator.

Navigate with `navigation.navigate("MyScreen")`.

Building this setup by hand in another project instead of cloning? See
[DevNotes.md](./DevNotes.md) for the step-by-step.

## Notes

- After installing new native deps, restart the bundler with `npx expo start -c`.
