# Historia zmian / Changelog

Daty dotyczą zachowanych wersji z 25.12.2026. Starsze zmiany nie zostały odtworzone z niepełnych danych.

## 1.3.6 — 2026-12-25
- Odczyt X/Y/Z całego modelu oraz zaznaczonej części (mm), w osiach świata, niezależnie od rozsunięcia podglądu; aktualizacja po edycji.
- Windows: przenośny launcher x64 otwierający HTML, zamiast poprzedniego lokalnego serwera.
- Android: nowy identyfikator `pl.modelownia.v36` i nowy podpis; instalacja obok poprzedniej aplikacji. Silnik geometrii bez zmian względem 1.3.5.

EN: Live model/selected-part dimensions; portable Windows HTML launcher; new Android package ID and signature; unchanged geometry engine.

## 1.3.5 — 2026-12-25
- Poprawiony układ mobilny i Android WebView; długie komunikaty nie rozszerzają widoku.
- Pełny komunikat po dotknięciu paska stanu.
- Ponowna próba walidacji zamkniętej siatki z ujednoliconą orientacją ścian przed cięciem; bez przesuwania wierzchołków i wypełniania otworów.

EN: Mobile layout and status message fixes; automatic retry with corrected face winding for closed meshes.

## 1.3.4 — 2026-12-25
- Dokładniejsze kontakty otwartej linii odręcznej.
- Cięcie obrysem 3D: przywracanie fragmentów poza obrysem, zachowanie wnęk.
- Kontrole objętości, ścian rozdzielenia, kontaktu pinów, gniazd i kolizji.
- Odrzucanie niedzielących obrysów bez modyfikacji modelu.

EN: Improved freehand and surface-contour separation, preservation of adjacent geometry and cavities, extra validity and pin/socket checks. Historical test results: [report](docs/VALIDATION_1.3.4_PL.txt).
