# DevNotes — building the stack navigator from scratch

Follow this if you are recreating the navigation setup in another project by hand
(not cloning this repo). Do the steps in order.

---

## Step 1 — Install the libraries

```bash
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

- `@react-navigation/native` — the core (NavigationContainer, hooks).
- `@react-navigation/native-stack` — the stack navigator itself.
- `react-native-screens` + `react-native-safe-area-context` — native deps
  React Navigation needs. Install them even though you don't import them directly.

> After this install, if the Metro bundler is already running, stop it and
> restart with `npx expo start -c` (clears the cache).

---

## Step 2 — Make the folders

```
src/
  navigator/
    StackNavigator.tsx
  screens/
    SampleScreen.tsx
```

Just create the two empty files for now.

---

## Step 3 — Write a screen

`src/screens/SampleScreen.tsx`

```tsx
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const SampleScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sample Screen</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700" },
});
```

A screen is just a component. Nothing special.

---

## Step 4 — Write the stack navigator

`src/navigator/StackNavigator.tsx`

```tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { SampleScreen } from "../screens/SampleScreen";

// The list of every screen in the app and the params it accepts.
// `undefined` = screen takes no params.
export type RootStackParamList = {
  SampleScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const StackNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SampleScreen" component={SampleScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
```

What each piece is:

| Piece                    | Meaning                                                       |
| ------------------------ | ------------------------------------------------------------ |
| `RootStackParamList`     | Type map of screen name → params. Add a line per screen.     |
| `createNativeStackNavigator` | Builds the `Stack` object with `.Navigator` and `.Screen`. |
| `<NavigationContainer>`  | Wraps the whole tree. There is exactly one, at the top.      |
| `<Stack.Navigator>`      | The stack. `screenOptions` applies to all screens.           |
| `<Stack.Screen>`         | Registers one screen. `name` must match a `RootStackParamList` key. |

---

## Step 5 — Wire it into App.tsx

`App.tsx`

```tsx
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { StackNavigator } from "./src/navigator/StackNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <StackNavigator />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
```

`SafeAreaProvider` must be above `StackNavigator` so `SafeAreaView` inside screens
works.

Run `npm start` — you should see the Sample Screen.

---

## Step 6 — Add another screen later

Say you want a `DetailsScreen`.

1. **Create the file** — `src/screens/DetailsScreen.tsx`

   ```tsx
   import React from "react";
   import { StyleSheet, Text } from "react-native";
   import { SafeAreaView } from "react-native-safe-area-context";

   export const DetailsScreen: React.FC = () => (
     <SafeAreaView style={styles.container}>
       <Text>Details</Text>
     </SafeAreaView>
   );

   const styles = StyleSheet.create({
     container: { flex: 1, alignItems: "center", justifyContent: "center" },
   });
   ```

2. **Add it to `RootStackParamList`** in `StackNavigator.tsx`

   ```ts
   export type RootStackParamList = {
     SampleScreen: undefined;
     DetailsScreen: { id: string }; // this screen needs an `id`
   };
   ```

3. **Register it** in the navigator

   ```tsx
   import { DetailsScreen } from "../screens/DetailsScreen";
   // ...
   <Stack.Screen name="DetailsScreen" component={DetailsScreen} />
   ```

That's the whole change. Two edits to one file, plus the new screen file.

---

## Step 7 — Navigating between screens

From inside any screen, use the `useNavigation` hook:

```tsx
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigator/StackNavigator";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const SampleScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView>
      <Button
        title="Go to details"
        onPress={() => navigation.navigate("DetailsScreen", { id: "42" })}
      />
    </SafeAreaView>
  );
};
```

Reading params in the target screen:

```tsx
import { useRoute, type RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../navigator/StackNavigator";

const route = useRoute<RouteProp<RootStackParamList, "DetailsScreen">>();
console.log(route.params.id); // "42" — typed
```

Common calls:

| Call                                   | Effect                                  |
| -------------------------------------- | --------------------------------------- |
| `navigation.navigate("Screen", params)` | Go to a screen (reuses it if already open) |
| `navigation.push("Screen", params)`     | Always add a new copy on top            |
| `navigation.goBack()`                   | Pop the current screen                  |
| `navigation.popToTop()`                 | Back to the first screen                |

---

## Recap

1. Install 4 libraries.
2. `src/navigator/StackNavigator.tsx` = container + stack + `RootStackParamList`.
3. `src/screens/*` = one component per screen.
4. `App.tsx` renders `<StackNavigator />` inside `<SafeAreaProvider>`.
5. Add a screen = new file + 1 line in `RootStackParamList` + 1 `<Stack.Screen>`.
6. Move around with `useNavigation()` / `navigation.navigate()`.
