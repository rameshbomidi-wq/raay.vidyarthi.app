4వ తరగతి పుస్తకాలు

## సెమ్-2 (2026-11-17, యూజర్ PDFలు – 110dpi JPEG గా కుదించాను)
| ఫైల్ | విషయం | ముద్రిత పుట |
|---|---|---|
| Class4_Telugu_Textbook_Sem2.pdf | తెలుగు వికాసం-4 సెమ్-2 (54 పుటలు) | PDF − 10 (పాఠం 6 = PDF 11–21, 7 = 22–31, 8 = 32–43, 9 = 44–53, భావనపటం 54) |
| Class4_Maths_Textbook_Sem2_Telugu.pdf | గణితంతో గమ్మత్తు సెమ్-2 – తెలుగు పేజీలు మాత్రమే (92) | 2×PDF + 1 (యూనిట్ 5 = PDF 1–14, 6 = 15–37, 7 = 38–47, 8 = 48–66, 9 = 67–92) |
| Class4_EVS_Textbook_Sem2_Telugu.pdf | మన అద్భుత ప్రపంచం సెమ్-2 – తెలుగు పేజీలు మాత్రమే (56) | 2×PDF + 187 (పాఠం 7 = PDF 1–11, 8 = 12–22, 9 = 23–33, 10 = 34–44, 11 = 45–53; 53–56 చివరి పేజీలు) |

| Class4_English_Textbook_Sem2.pdf | Blossoms-4 English Reader సెమ్-2 (64) | PDF + 44 (5 Magic Fish = PDF 3–17, 6 Seed of Truth 18–30, 7 Birbal 31–43, 8 Tree and the River 44–62); text = pdftotext -layout (సాదా, cipher లేదు) |
| Class4_English_Workbook_Sem2.pdf | Blossoms-4 Workbook సెమ్-2 (64, బొమ్మలు మాత్రమే – text లేదు) | PDF + 40 (5 = PDF 2–14, 6 = 15–30, 7 = 31–43, 8 = 44–59, అపోహల పోస్టర్ 60–61) |

(2026-12-09) English సెమ్-2: జవాబులు `tools/class4/ch/e05–e08.py` (పాఠ్యపుస్తకం) + `tools/class4/wb/e05–e08.py` (వర్క్‌బుక్ – build4 `WBOOK`; wb = వర్క్‌బుక్, wb.tb = పాఠ్యపుస్తకం). తెలుగు/గణితం/EVS సెమ్-2 వర్క్‌బుక్స్ రాలేదు (wb = పాఠ్యపుస్తకం).
బిల్డ్: `python3 tools/class4/build4.py` (ch/*.py → notes-4.js, answers-4.js; సెమ్-1 పాఠాలు అలాగే). మూలం PDFలు: గణితం (192 పే.) PDF = ముద్రిత + 6, English/తెలుగు పేజీలు జతలు (English సరి, తెలుగు బేసి); EVS (111) PDF = ముద్రిత − 186, English/తెలుగు జతలు. రెండూ text layer లేదు → tesseract OCR 150dpi + పేజీ బొమ్మలు.

## సెమ్-2 తెలుగు + గణితం + EVS వర్క్‌బుక్స్ (2026-12-11, 110dpi JPEG)
- Class4_Telugu_Workbook_Sem2.pdf – తెలుగు సాధన సెమ్-2 (40 పుటలు = అసలు Languages PDF 7–46), ముద్రిత = PDF. జవాబులు `tools/class4/wb/t06–t09.py`.
- Class4_Maths_Workbook_Sem2.pdf – Maths Magic-4 వర్క్‌బుక్ సెమ్-2 (68 పుటలు = Non-Languages PDF 7–74), ముద్రిత = PDF. జవాబులు `tools/class4/wb/m05–m09.py`.
- Class4_EVS_Workbook_Sem2.pdf – EVS వర్క్‌బుక్ సెమ్-2 (100 పుటలు = PDF 75–174), ముద్రిత = PDF + 68. జవాబులు `tools/class4/wb/v07–v11.py`.
