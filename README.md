# Mono Studio Template Registry

Mono Studio Quick Templates (`v1.2.0`, 20 templates).

## Structure

- `catalog/templates.json` — Master catalog consumed by Mono Studio via jsDelivr.
- `<template-id>/template.json` — Individual template metadata.
- `<template-id>/icon.png` — 3:2 thumbnail preview (768×512).
- `<template-id>/icon.svg` — Vector icon asset.
- `<template-id>/README.md` — Short overview of the template.
- `<template-id>/files/` — Starter files (contains at least a `README.md`).

## Templates

| ID | Title | Category | Kind |
| --- | --- | --- | --- |
| `blank-file` | Blank File | tools | blank |
| `mono-extension` | Mono Studio Extension | tools | terminal-scaffold |
| `html` | HTML / CSS / JS | web | project |
| `expo-web` | Expo Web (React Native) | mobile | terminal-scaffold |
| `vanilla-js` | Vanilla JavaScript | scripting | project |
| `python` | Python | scripting | project |
| `typescript` | TypeScript | programming | project |
| `react-vite` | React + Vite | web | project |
| `vue-vite` | Vue + Vite | web | project |
| `node-express` | Node.js + Express | web | project |
| `cpp` | C++ | programming | project |
| `sql-sqlite` | SQL (SQLite) | database | project |
| `rust` | Rust Starter | programming | project |
| `java` | Java Starter | programming | project |
| `kotlin` | Kotlin Starter | mobile | project |
| `dart` | Dart Starter | mobile | project |
| `php-lamp` | PHP / LAMP Starter | web | project |
| `bash-script` | Bash Script | scripting | project |
| `markdown-docs` | Markdown Docs | tools | project |
| `json-config` | JSON Config | tools | project |
