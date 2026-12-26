# Modelownia 3D

[English README](README.en.md) · [Instalacja](docs/INSTALL.md) · [Budowanie](docs/BUILD.md) · [Historia zmian](CHANGELOG.md)

**Modelownia 3D** to polskojęzyczny, działający offline edytor modeli do druku 3D. Umożliwia przygotowywanie osobnych części, dopasowanie połączeń montażowych i eksport do slicera.

Aktualne wydanie: **1.3.6** (25 grudnia 2026).

## Funkcje

- Import STL, OBJ i 3MF oraz zapis projektu .modelownia.
- Cięcie płaszczyzną, linią odręczną, obrysem z punktów 3D i gotowymi bryłami.
- Piny i dopasowane ślepe gniazda: średnica, długość, luz i minimalna grubość ścianki; automatyczne lub ręczne rozmieszczenie (dla obsługiwanych cięć).
- Skalowanie, podgląd rozmiarów X/Y/Z w mm dla modelu i wybranej części.
- Optymalizacja siatki, malowanie trójkątów i kolorowanie części.
- Cofanie i ponawianie, widok rozsuniętego modelu, eksport STL lub kolorowego 3MF.

## Pobieranie i uruchamianie

Gotowe pliki znajdziesz na stronie **Releases** tego repozytorium (tag `v1.3.6`).

| Platforma | Plik | Sposób uruchomienia |
| --- | --- | --- |
| Windows 10/11 x64 | `Modelownia3D_Windows_x64_1.3.6.zip` | Rozpakuj całość, otwórz EXE lub HTML w przeglądarce. |
| Android 10+ | `Modelownia3D_Android_1.3.6.apk` | Zainstaluj APK pobrane z zaufanego wydania. |
| Przeglądarka | `Modelownia3D_Przegladarka_1.3.6.html` | Otwórz lokalny plik w aktualnej przeglądarce. |

Wymagany WebGL 2 i JavaScript; Android wymaga aktualnego System WebView. Aplikacja nie jest slicerem i nie generuje G-code.

## Kod źródłowy

JavaScript, HTML, CSS, Three.js, Manifold/WASM, aplikacja Android Java oraz mały launcher Windows x64. 
```bash
npm ci
npm run build
npm test
```
Samodzielny plik HTML powstaje w `dist/index.html`. Więcej: [BUILD.md](docs/BUILD.md).

W folderze [docs](docs/) znajdziesz [szczegółową instrukcję](docs/USER_GUIDE_PL.txt), ograniczenia i raport historycznych testów. Operacje geometryczne wymagają poprawnej siatki; trudne kontury, otwory i samoprzecięcia mogą wymagać naprawy. Sprawdź każdy model po eksporcie w slicerze.

## Licencja

Copyright © 2026 Tomasz Piskorz.
Własny kod projektu: **GNU GPL v3.0 only** — [pełny tekst licencji](LICENSE). Biblioteki zewnętrzne zachowują własne, zgodne licencje; zobacz [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
