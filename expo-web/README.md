# Expo Web (React Native)

Build cross-platform Expo & React Native apps with instant Web preview and Expo Go support.

## Options

- **Blank (JavaScript)** — Clean Expo JavaScript project with minimal setup.
- **Blank (TypeScript)** — Recommended TypeScript starter ready for Expo Web & Expo Go.
- **Tabs (Expo Router)** — Multi-screen file-based navigation with Expo Router tabs.
- **Single Screen Demo** — Quick interactive counter & theme demo configured for Web preview.

## Scaffold

```bash
npx -y create-expo-app@latest . --template {{choice:template}} --yes && npx expo install react-dom react-native-web @expo/metro-runtime
```

## Run

```bash
npx expo start --web
```

## Recommended Extensions

- Expo Web (`monostudio.expo-web`)
- React Language Support (`sou6900.language-support.react`)
- TypeScript Language Support (`sou6900.language-support.typescript`)
- JSON Language Support (`sou6900.language-support.json`)
- Prettier Code Formatter (`sou6900.code-formatter.prettier`)
