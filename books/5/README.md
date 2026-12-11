# 5వ తరగతి పుస్తకాలు

## సెమిస్టర్-1 (వర్క్‌బుక్స్)
- Class5_Workbook_Languages_Sem1.pdf, Class5_Workbook_Maths_EVS_Sem1.pdf (PDF = ముద్రిత + 6)

## సెమిస్టర్-2 (పాఠ్యపుస్తకాలు – యూజర్ పంపిన PDFలు, 110dpi JPEG గా కుదించాను)
| ఫైల్ | విషయం | ముద్రిత పుట |
|---|---|---|
| Class5_Telugu_Textbook_Sem2.pdf | తెలుగు వికాసం-5 సెమ్-2 (70 పుటలు) | PDF − 10 (పాఠం 6 పెన్నేటి పాట = PDF 11–22, 7 పద్యరత్నాలు = 23–34, 8 ఇటిజ్ పండుగ = 35–46, 9 తరిగొండ వేంగమాంబ = 47–58, 10 మంచి బహుమతి = 59–69, భావనా పటం 70) |
| Class5_English_Textbook_Sem2.pdf | Blossoms-5 Sem-2 (72) | PDF + 60 (Unit 5 = PDF 3–18, 6 = 19–34, 7 = 35–53, 8 = 54–71, Mind map 72) |
| Class5_Maths_Textbook_Sem2_Telugu.pdf | గణితంతో గమ్మత్తు సెమ్-2 – తెలుగు పేజీలు మాత్రమే (98) | 2×PDF − 13 (అధ్యా. 5 = PDF 8–26, 6 = 27–36, 7 = 37–66, 8 = 67–84, 9 = 85–98) |
| Class5_EVS_Textbook_Sem2_English.pdf | Our Wonderful World సెమ్-2 – English పేజీలు మాత్రమే (61) | 2×PDF + 182 (పాఠం 7 = PDF 2–12, 8 = 13–23, 9 = 24–37, 10 = 38–47, 11 = 48–59) |

బిల్డ్: `python3 tools/class5/build5.py` (ch/*.py → notes-5.js, answers-5.js; సెమ్-1 పాఠాలు అలాగే).
OCR: తెలుగు పేజీలు legacy font → `pdftoppm -r 200` + `tesseract --tessdata-dir /home/claude/td/tb -l tel+eng --psm 4` (tessdata_best sparse clone); EVS = tesseract eng; English = pdftotext సాదా.

## సెమ్-2 తెలుగు సాధన (వర్క్‌బుక్) (2026-12-09)
Class5_Telugu_Workbook_Sem2.pdf – తెలుగు వికాసం-5 సాధన సెమ్-2 (58 పుటలు; Languages Sem2 – తెలుగు భాగం మాత్రమే). ముద్రిత = PDF − 4: 6 పెన్నేటి పాట = PDF 6–15, 7 పద్యరత్నాలు 16–25, 8 ఇటిజ్ పండుగ 26–35, 9 తరిగొండ వేంగమాంబ 36–45, 10 మంచి బహుమతి 46–56, అపోహలు 57–58. జవాబులు `tools/class5/wb/t06–t10.py` (build5 `WBOOK`).

## సెమ్-2 English + హిందీ + గణితం + EVS వర్క్‌బుక్స్ (2026-12-11, 110dpi JPEG)
- Class5_English_Workbook_Sem2.pdf – Blossoms-5 వర్క్‌బుక్ సెమ్-2 (59 పుటలు = Languages PDF 61–119), ముద్రిత = PDF + 54. జవాబులు `tools/class5/wb/e05–e08.py`.
- Class5_Hindi_Workbook_Sem2.pdf – హిందీ వర్ణమాల సెమ్-2 (15 పుటలు = PDF 120–134), ముద్రిత = PDF + 113.
- Class5_Maths_Workbook_Sem2.pdf – Maths Magic-5 వర్క్‌బుక్ సెమ్-2 (66 పుటలు = Non-Languages PDF 7–72), ముద్రిత = PDF. జవాబులు `tools/class5/wb/m05–m09.py`.
- Class5_EVS_Workbook_Sem2.pdf – EVS వర్క్‌బుక్ సెమ్-2 (121 పుటలు = PDF 73–193), ముద్రిత = PDF + 66. జవాబులు `tools/class5/wb/v07–v11.py`.
