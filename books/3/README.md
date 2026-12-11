# 3వ తరగతి పుస్తకాలు

## సెమిస్టర్-1 (వర్క్‌బుక్స్)
- Class3_Workbook_Languages_Sem1.pdf, Class3_Workbook_Maths_EVS_Sem1.pdf

## సెమిస్టర్-2 (పాఠ్యపుస్తకాలు – యూజర్ పంపిన PDFలు, 110dpi JPEG గా కుదించాను)
| ఫైల్ | విషయం | ముద్రిత పుట |
|---|---|---|
| Class3_Telugu_Textbook_Sem2.pdf | తెలుగు వికాసం-3 సెమ్-2 (56 పుటలు) | PDF − 8 (పాఠం 6 = PDF 9–19, 7 = 20–32, 8 = 33–43, 9 = 44–55, భావనా పటం 56) |
| Class3_English_Textbook_Sem2.pdf | Blossoms-3 Sem-2 (52) | PDF + 48 (Unit 5 = PDF 3–15, 6 = 16–28, 7 = 29–39, 8 = 40–51, Mind map 52) |
| Class3_Maths_Textbook_Sem2_Telugu.pdf | గణితంతో గమ్మత్తు సెమ్-2 – తెలుగు పేజీలు మాత్రమే (76) | 2×PDF − 1 |
| Class3_EVS_Textbook_Sem2_Telugu.pdf | మన అద్భుత ప్రపంచం సెమ్-2 – తెలుగు పేజీలు మాత్రమే (55) | 2×PDF + 151 |

బిల్డ్: `python3 tools/class3/build3.py` (ch/*.py → notes-3.js, answers-3.js; సెమ్-1 పాఠాలు అలాగే).

## సెమ్-2 గణితం వర్క్‌బుక్ (2026-11-19, యూజర్ PDF → 110dpi JPEG)
Class3_Maths_Workbook_Sem2.pdf – 88 పుటలు, PDF = ముద్రిత + 4. ద్విభాషా: చాలా వర్క్‌షీట్లు ఇంగ్లీష్ పేజీ + తెలుగు పేజీ జతలు. 5 భాగహారం PDF 6–27, 6 భిన్నాలు 28–37, 7 దత్తాంశ నిర్వహణ 38–43, 8 జ్యామితి 44–57, 9 కొలతలు 58–85, అపోహల పోస్టర్ 86–88.
జవాబులు: `tools/class3/wb/w<N>.py` (WB, WSEC=[((పేజీలు), శీర్షిక, జవాబులు)]) – build3.py ma<N> పాఠం wb ని వర్క్‌బుక్‌కు మార్చి, పాఠ్యపుస్తకం పరిధిని wb.tb లో ఉంచుతుంది (index.html ansLessonOf wb.tb చూస్తుంది).

## సెమ్-2 తెలుగు సాధన (వర్క్‌బుక్) (2026-12-09)
Class3_Telugu_Workbook_Sem2.pdf – తెలుగు వికాసం-3 సాధన సెమ్-2 (44 పుటలు; యూజర్ Languages Sem2 PDF – తెలుగు భాగం మాత్రమే). ముద్రిత = PDF − 4: 6 మేమే మేకపిల్ల = PDF 6–14, 7 పద్యరత్నాలు 15–23, 8 మావూరి ఏరు 24–32, 9 తొలి పండుగ 33–41, అపోహలు 42–44. జవాబులు `tools/class3/wb/t06–t09.py` (build3: wb = సాధన, wb.tb = పాఠ్యపుస్తకం).

## సెమ్-2 English + EVS వర్క్‌బుక్స్ (2026-12-11, యూజర్ PDFలు → 110dpi JPEG)
- Class3_English_Workbook_Sem2.pdf – Blossoms-3 వర్క్‌బుక్ సెమ్-2 (63 పుటలు, అసలు Languages PDF 47–109), ముద్రిత = PDF + 40: 5 Good Samaritan = PDF 2–15, 6 Do Good = 16–29 + Check Point-3 30–32, 7 Hardwork = 33–46, 8 King Sibi = 47–60 + Check Point-4 61–62, అపోహల పోస్టర్ 63. Text pdftotext తో సాదాగా చదవగలం (అసలు PDF లో). జవాబులు `tools/class3/wb/e05–e08.py` (build3 `WBOOK`).
- Class3_EVS_Workbook_Sem2.pdf – Our Wonderful World వర్క్‌బుక్ సెమ్-2, English medium (105 పుటలు, అసలు Non-Languages PDF 91–195), ముద్రిత = PDF + 84. జవాబులు `tools/class3/wb/v07–v11.py`. (ఆ PDF లోని గణితం భాగం = ముందే ఉన్న Class3_Maths_Workbook_Sem2.pdf.)
