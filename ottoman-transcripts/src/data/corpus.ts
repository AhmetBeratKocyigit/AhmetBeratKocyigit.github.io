import type { DatabaseProject, HistoricalDocument } from '../../../src/types/archive';

export const STATIC_CORPUS: { databases: DatabaseProject[]; documents: HistoricalDocument[] } = {
  "databases": [
    {
      "id": "db-firmans",
      "code": "OC-01",
      "title": "Yazıtlar, Osmanlı Fermanları, Tuğralar ve Hukuk Belgeleri",
      "titleEn": "Inscriptions, Ottoman Firmans, Tughras & Legal Documents",
      "shortTitle": "Yazıt & Hukuk",
      "shortTitleEn": "Epigraphy & Law",
      "discipline": "Epigrafi, Hukuk ve Diplomasi Tarihi",
      "disciplineEn": "Epigraphy, Legal & Diplomatic History",
      "periodStart": 732,
      "periodEnd": 1908,
      "curator": "OpenCelsus Epigrafi ve Hukuk Çalışma Grubu",
      "license": "Kamu Malı / CC0",
      "summary": "Orhun Yazıtları’ndan (Bilge Kağan ve Kül Tigin) Fatih Sultan Mehmed’in fermanlarına, tezhipli padişah tuğralarına ve 1876 Kanun-ı Esasi taslaklarına uzanan birincil yazılı anıtları ve hukuk belgelerini bir araya getirir.",
      "summaryEn": "Primary epigraphic monuments and legal documents spanning from the 8th-century Orkhon inscriptions (Bilge Khagan & Kul Tigin) to Mehmed II firmans, illuminated tughras, and 1876 constitutional drafts.",
      "sources": "Metropolitan Museum of Art, LACMA, BnF Gallica, Wikimedia Commons"
    },
    {
      "id": "db-press",
      "code": "OC-04",
      "title": "Süreli Yayınlar, Matbuat ve Kamusal Alan",
      "titleEn": "Periodicals, Print Culture & Public Sphere",
      "shortTitle": "Basın & Matbuat",
      "shortTitleEn": "Press & Print",
      "discipline": "Medya Sosyolojisi ve Siyasal Düşünce",
      "disciplineEn": "Media Sociology & Political Thought",
      "periodStart": 1898,
      "periodEnd": 1941,
      "curator": "OpenCelsus Süreli Yayınlar Derlemi",
      "license": "Kamu Malı / CC0",
      "summary": "Servet-i Fünun, Hâkimiyet-i Milliye ve Cumhuriyet gazetelerinin özgün nüsha taramalarıyla Geç Osmanlı’dan Erken Cumhuriyet’e kamusal gündemi ve matbaa kültürünü belgeler.",
      "summaryEn": "Digitized issues of Servet-i Fünun, Hakimiyet-i Milliye, and Cumhuriyet documenting late Ottoman and early Republican print culture and public debate.",
      "sources": "Millî Kütüphane / Wikimedia Commons Açık Süreli Yayın Koleksiyonu"
    },
    {
      "id": "db-economy",
      "code": "OC-05",
      "title": "İktisat Tarihi, Banknotlar ve Demiryolu Tahvilleri",
      "titleEn": "Economic History, Banknotes & Railway Bonds",
      "shortTitle": "İktisat & Maliye",
      "shortTitleEn": "Economy & Finance",
      "discipline": "İktisat ve Maliye Tarihi",
      "disciplineEn": "Economic & Financial History",
      "periodStart": 1760,
      "periodEnd": 1927,
      "curator": "OpenCelsus İktisat Tarihi Veri Tabanı",
      "license": "Kamu Malı / CC0",
      "summary": "Bank-ı Osmânî-i Şâhâne banknotları, Anadolu ve Selanik–İstanbul demiryolu şirket tahvilleri, 1895 borsa hisse senetleri ve 1927 birinci emisyon Cumhuriyet kâğıt paralarını bir araya getirir.",
      "summaryEn": "Imperial Ottoman Bank banknotes, Anatolian and Salonica–Istanbul railway bonds, 1895 share certificates, and 1927 First Emission Republican banknotes.",
      "sources": "SALT Araştırma Arşivleri, Osmanlı Bankası Müzesi, Wikimedia Commons"
    },
    {
      "id": "db-demography",
      "code": "OC-06",
      "title": "Nüfus İstatistikleri, Salnameler, Pasaportlar ve Diplomasi",
      "titleEn": "Population Statistics, Salnames, Passports & Diplomacy",
      "shortTitle": "Nüfus & Diplomasi",
      "shortTitleEn": "Demography & Diplomacy",
      "discipline": "Tarihsel Demografi ve Siyaset Bilimi",
      "disciplineEn": "Historical Demography & Political Science",
      "periodStart": 1871,
      "periodEnd": 1927,
      "curator": "OpenCelsus Demografi ve Arşiv Grubu",
      "license": "Kamu Malı / CC0",
      "summary": "Erzurum Vilayet Salnameleri, 1914 Osmanlı resmî nüfus istatistiği, 1927 Türkiye nüfus yoğunluğu verileri, Osmanlı pasaportları (mürur tezkereleri) ve Lozan Antlaşması belgelerini sunar.",
      "summaryEn": "Erzurum provincial yearbooks (salnames), 1914 Ottoman official census tables, 1927 Republican demographic maps, Ottoman passports, and Treaty of Lausanne records.",
      "sources": "Devlet Arşivleri, Tokyo University of Foreign Studies (ILCAA), Wikimedia Commons"
    },
    {
      "id": "db-manuscripts",
      "code": "OC-07",
      "title": "İslâm ve Osmanlı El Yazmaları, Hat, Minyatür ve Bilim Eserleri",
      "titleEn": "Islamic & Ottoman Manuscripts, Calligraphy, Miniatures & Scientific Works",
      "shortTitle": "Yazma & Minyatür",
      "shortTitleEn": "Manuscripts & Art",
      "discipline": "Sanat, Bilim ve Kitap Kültürü Tarihi",
      "disciplineEn": "History of Book Arts, Science & Illumination",
      "periodStart": 1000,
      "periodEnd": 1910,
      "curator": "OpenCelsus Yazma Eserler ve Hat Kürasyonu",
      "license": "Kamu Malı / CC0",
      "summary": "Topkapı Sarayı Hünernâme ve Surnâme-i Vehbî minyatürleri, Matrakçı Nasuh topografik tasvirleri, tezhipli Kur’ân varakları, hat levhaları ve klasik astronomi-tıp yazmalarını bir araya getirir.",
      "summaryEn": "Topkapı Palace Hünernâme and Surnâme-i Vehbî miniatures, Matrakçı Nasuh city views, illuminated Qur'an folios, Ottoman calligraphy, and classical scientific manuscripts.",
      "sources": "The Metropolitan Museum of Art (CC0), Walters Art Museum, Cleveland Museum of Art (CC0), Topkapı / Wikimedia Commons"
    },
    {
      "id": "db-numismatics",
      "code": "OC-10",
      "title": "Nümizmatik, Tarihsel Sikkeler, Mühürler ve Madalyalar",
      "titleEn": "Numismatics, Historical Coins, Seals & Imperial Medals",
      "shortTitle": "Nümizmatik & Mühür",
      "shortTitleEn": "Numismatics & Seals",
      "discipline": "Nümizmatik, Sigillografi ve İktisat Tarihi",
      "disciplineEn": "Numismatics, Sigillography & Economic History",
      "periodStart": -620,
      "periodEnd": 1922,
      "curator": "OpenCelsus Nümizmatik ve Mühür Koleksiyonu",
      "license": "Kamu Malı / CC0",
      "summary": "Lidya ve Efes antik sikkelerinden Bizans altın soliduslarına, Anadolu Selçuklu dirhemlerine, Osmanlı akçe ve mecidiyelerine, resmî mühürlere ve nişanlara uzanan yüksek çözünürlüklü nümizmatik arşivi.",
      "summaryEn": "High-resolution numismatic archive spanning Lydian and Ephesian coinage, Byzantine gold solidi, Anatolian Seljuk dirhams, Ottoman coins, official seals, and imperial decorations.",
      "sources": "Classical Numismatic Group (CNG), Cleveland Museum of Art (CC0), Wikimedia Commons"
    }
  ],
  "documents": [
    {
      "id": "doc-001",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1459.M2",
      "title": "Fatih Sultan Mehmed Dönemi Fermanı",
      "titleEn": "Imperial Firman of Sultan Mehmed II",
      "originalTitle": "Fermân-ı Hümâyun — Sultan II. Mehmed (1459)",
      "year": 1459,
      "dateDisplay": "1459",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Firman",
      "creator": "Dîvân-ı Hümâyun Kâtibi",
      "medium": "Kâğıt üzerine siyah mürekkep, divanî hat",
      "language": "Osmanlı Türkçesi",
      "repository": "Google Art Project / Kamu Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Sultan II. Mehmed (1451–1481) saltanatının ilk dönemine ait, üst kısmında padişah tuğrası ve klasik erken dönem divanî hattıyla kaleme alınmış ferman örneği.",
      "summaryEn": "Early Ottoman imperial decree issued during the reign of Sultan Mehmed II, showcasing 15th-century Divani chancery calligraphy and royal tughra.",
      "transcription": "Üst bölümde padişah tuğrası yer almakta, metin satırları erken dönem Dîvân-ı Hümâyun üslubunda sola doğru hafif yükselen karakteristik kavisle dizilmektedir.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Unknown_scribe_-_Ferman_%28imperial_decree%29_of_Sultan_Mehmed_II_%28r._1451-1481%29_-_Google_Art_Project.jpg/960px-Unknown_scribe_-_Ferman_%28imperial_decree%29_of_Sultan_Mehmed_II_%28r._1451-1481%29_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/45/Unknown_scribe_-_Ferman_%28imperial_decree%29_of_Sultan_Mehmed_II_%28r._1451-1481%29_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1581,
      "imageHeight": 3959,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unknown_scribe_-_Ferman_(imperial_decree)_of_Sultan_Mehmed_II_(r._1451-1481)_-_Google_Art_Project.jpg",
      "tags": [
        "Ferman",
        "II. Mehmed",
        "Divanî Hat",
        "15. Yüzyıl"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "Fatih Sultan Mehmed’in Dimetoka Vakıf Fermanı (Evâsıt-ı Safer 863 / Aralık 1458–1459, Makâm-ı Edirne); M. S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994) & S. Umur, Osmanlı Padişah Tuğraları (1980)",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "H. Evâsıt-ı Safer 863 (Aralık 1458 / 1459) tarihli Edirne çıkışlı Dimetoka vakıf fermanının metni birincil tıpkıbasım ve erken Osmanlı diplomatik formülleri (Kütükoğlu 1994; Umur 1980) karşılaştırılarak okunmuştur. Satır bantları doğrudan özgün dîvânî satır akışını, tuğra içindeki alt bölgeler ise geleneksel tuğra istif bölgelerini gösterir.",
        "methodologyEn": "Transcribed from the Edirne chancery firman of mid-Safar 863 AH (1458–1459) cross-checked against early Ottoman diplomatic formulas (Kütükoğlu 1994; Umur 1980). Horizontal bands trace each Divani line directly on the facsimile.",
        "references": [
          {
            "citation": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne",
            "section": "Birincil dîvânî tıpkıbasım (9 satır + tuğra + tarih/mahal kaydı)",
            "kind": "primary"
          },
          {
            "citation": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (Diplomatik), İstanbul (1994)",
            "section": "Ferman ve mülknâme rükünleri (sebeb-i tahrîr, elkâb, hüküm, alâmet-i şerîfe)",
            "kind": "secondary"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları, Cem Yayınevi, İstanbul (1980)",
            "section": "II. Mehmed (Fatih) tuğra istifi",
            "url": "https://islamansiklopedisi.org.tr/tugra",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "fsm-tughra",
          "label": "Tuğra — Fatih Sultan Mehmed",
          "labelEn": "Imperial Tughra — Mehmed II",
          "dir": "rtl",
          "layout": "sentence",
          "modernOrder": [
            "fsm-t3",
            "fsm-t4",
            "fsm-t2",
            "fsm-t5",
            "fsm-t1"
          ],
          "bbox": [
            0.19,
            0.155,
            0.74,
            0.11
          ],
          "tokens": [
            {
              "id": "fsm-t1",
              "original": "محمد",
              "translit": "Mehmed",
              "modernTr": "Mehmed.",
              "modernEn": "Mehmed.",
              "note": "Tuğranın alt kürsüsünde (sere) yer alan Fatih Sultan Mehmed’in adı.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980) — II. Mehmed tuğrası",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Tuğra alt kürsü (sere) taban istifi.",
              "bbox": [
                0.45,
                0.228,
                0.165,
                0.036
              ],
              "basis": "published-edition"
            },
            {
              "id": "fsm-t2",
              "original": "بن",
              "translit": "bin",
              "modernTr": "oğlu,",
              "modernEn": "son of",
              "note": "Arapça nesep bağlacı (\"Mehmed bin Murâd\" = \"Murad’ın oğlu Mehmed\"); iç beyze kavisini oluşturur.",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994, s. 71–79)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "İç beyze kavisi bağlantısı (geleneksel tuğra anatomisi).",
              "bbox": [
                0.31,
                0.194,
                0.165,
                0.044
              ],
              "basis": "published-edition"
            },
            {
              "id": "fsm-t3",
              "original": "مراد",
              "translit": "Murâd",
              "modernTr": "Murad",
              "modernEn": "Murad",
              "note": "Babası II. Murad’ın adı; tuğranın orta istifinde yer alır.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere orta katman istifi.",
              "bbox": [
                0.47,
                0.2,
                0.14,
                0.03
              ],
              "basis": "published-edition"
            },
            {
              "id": "fsm-t4",
              "original": "خان",
              "translit": "Hân",
              "modernTr": "Han’ın",
              "modernEn": "Khan’s",
              "note": "\"Nûn\" harfinin sola açılan büyük dış beyze kavisi.",
              "sourceRef": "Mübahat S. Kütükoğlu, TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Dış beyze kavisi (\"nûn\" uzantısı).",
              "bbox": [
                0.21,
                0.168,
                0.265,
                0.094
              ],
              "basis": "published-edition"
            },
            {
              "id": "fsm-t5",
              "original": "مظفر دائماً",
              "translit": "muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Yukarı yükselen tuğlar ve sağa uzanan hançer çizgisi.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Üç tuğ ve sağa uzanan kollar (hançere) hattı.",
              "bbox": [
                0.47,
                0.162,
                0.45,
                0.07
              ],
              "basis": "published-edition"
            }
          ]
        },
        {
          "id": "fsm-satir1",
          "label": "1. Satır — Diplomatik Giriş Formülü",
          "labelEn": "Line 1 — Chancery Opening Formula",
          "dir": "rtl",
          "layout": "sentence",
          "modernOrder": [
            "fsm-s1-3",
            "fsm-s1-2",
            "fsm-s1-1"
          ],
          "bbox": [
            0.01,
            0.268,
            0.7,
            0.056
          ],
          "tokens": [
            {
              "id": "fsm-s1-1",
              "original": "سبب تحرير",
              "translit": "Sebeb-i tahrîr-i",
              "modernTr": "yazılma sebebi şudur:",
              "modernEn": "the reason for writing is:",
              "note": "Erken Osmanlı mülknâme ve vakıf fermanlarının klasik giriş tamlaması.",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994) — Mülknâme/Ferman giriş rüknü",
              "bbox": [
                0.51,
                0.26,
                0.19,
                0.06
              ],
              "basis": "published-edition",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "1. Satır — Diplomatik Giriş Formülü — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s1-2",
              "original": "توقيع رفيع",
              "translit": "tevkî‘-i refî‘-i",
              "modernTr": "bu yüce tuğralı fermanın",
              "modernEn": "of this exalted imperial rescript",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994) — Tevkî‘-i refî‘ formülü",
              "bbox": [
                0.35,
                0.26,
                0.16,
                0.06
              ],
              "basis": "published-edition",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "1. Satır — Diplomatik Giriş Formülü — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s1-3",
              "original": "واجب الانقياد",
              "translit": "vâcibü’l-inkıyâd",
              "modernTr": "İtaat edilmesi zorunlu",
              "modernEn": "Binding in obedience,",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994)",
              "bbox": [
                0.02,
                0.24,
                0.32,
                0.07
              ],
              "basis": "published-edition",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "1. Satır — Diplomatik Giriş Formülü — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir2",
          "label": "2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı",
          "labelEn": "Lines 2–3 — Dimetoka Villages & Aunt Fâtıma Hatun Record",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.328,
            0.7,
            0.118
          ],
          "tokens": [
            {
              "id": "fsm-s2-1",
              "original": "حقيقت اولدر كم",
              "translit": "Hakîkat oldur kim,",
              "modernTr": "Gerçek şudur ki,",
              "modernEn": "The truth is that,",
              "bbox": [
                0.43,
                0.34,
                0.13,
                0.05
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s2-2",
              "original": "ديمتوقه توابعندن غيدرخوري و ولغارخوري",
              "translit": "Dimetoka tevâbi‘inden Gaydarhori ve Vulgarhori",
              "modernTr": "Dimetoka kazasına bağlı Gaydarhori ve Vulgarhori köyleri,",
              "modernEn": "the villages of Gaydarhori and Vulgarhori in the district of Dimetoka,",
              "note": "Meriç boyundaki erken Osmanlı idari merkezi Dimetoka’ya bağlı iki köyün vakıf intikal kaydı.",
              "bbox": [
                0.04,
                0.33,
                0.39,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s2-3",
              "original": "نام كوي دفترده مرحومه ومغفوره خاله‌م فاطمه خاتون اوغلی محمود چلبی",
              "translit": "nâm köy defterde merhûme ve mağfûre hâlem Fâtıma Hâtûn oğlı Mahmûd Çelebi",
              "modernTr": "defterde merhume halam Fatıma Hatun’un oğlu Mahmud Çelebi üzerine",
              "modernEn": "registered in the ledger under Mahmûd Çelebi, son of my late aunt Lady Fâtıma",
              "note": "Belge tıpkıbasımında ve arşiv neşrinde geçen aile bağı: \"hâlem Fâtıma Hâtûn oğlı Mahmûd Çelebi\".",
              "bbox": [
                0.12,
                0.4,
                0.56,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "2–3. Satır — Dimetoka Köyleri ve Hala Fâtıma Hatun Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir4",
          "label": "4. Satır — Vakıf Statüsüne Geçiş Kaydı",
          "labelEn": "Line 4 — Registration & Endowment Transition",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.45,
            0.7,
            0.062
          ],
          "tokens": [
            {
              "id": "fsm-s4-1",
              "original": "قيد اولنمش ايمش ايله اولسه",
              "translit": "kayd olunmuş imiş; eyle olsa",
              "modernTr": "mülk olarak kaydedilmiş imiş; bu nedenle",
              "modernEn": "had been registered; accordingly,",
              "bbox": [
                0.44,
                0.48,
                0.26,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 4. Satır — Vakıf Statüsüne Geçiş Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "4. Satır — Vakıf Statüsüne Geçiş Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s4-2",
              "original": "شمديكي حالده وقفيت طريقيله",
              "translit": "şimdiki hâlde vakfiyyet tarîkıyle",
              "modernTr": "şimdi vakıf yoluyla",
              "modernEn": "now by way of pious endowment",
              "bbox": [
                0.22,
                0.47,
                0.22,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 4. Satır — Vakıf Statüsüne Geçiş Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "4. Satır — Vakıf Statüsüne Geçiş Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s4-3",
              "original": "بو وجهله ملك الملكات",
              "translit": "bu vechile mülk-i şerîf üzere",
              "modernTr": "bu yüce hüküm uyarınca",
              "modernEn": "in this exalted manner",
              "bbox": [
                0.01,
                0.44,
                0.21,
                0.065
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 4. Satır — Vakıf Statüsüne Geçiş Kaydı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "4. Satır — Vakıf Statüsüne Geçiş Kaydı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir5",
          "label": "5. Satır — Sitti Hatun Elkabı (Ünvanları)",
          "labelEn": "Line 5 — Royal Honorifics for Sitti Hatun",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.515,
            0.7,
            0.067
          ],
          "tokens": [
            {
              "id": "fsm-s5-1",
              "original": "نتيجة المعالي و السعادات",
              "translit": "Netîcetü’l-me‘âlî ve’s-sa‘âdât,",
              "modernTr": "Yüceliklerin ve saadetin özü,",
              "modernEn": "Essence of nobility and felicity,",
              "bbox": [
                0.46,
                0.55,
                0.24,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 5. Satır — Sitti Hatun Elkabı (Ünvanları)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "5. Satır — Sitti Hatun Elkabı (Ünvanları) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s5-2",
              "original": "سيدة المخدرات تاج النساء في العالمين",
              "translit": "seyyidetü’l-muhadderât, tâcü’n-nisâ fi’l-‘âlemîn",
              "modernTr": "hanımefendilerin önderi, âlemdeki kadınların tacı",
              "modernEn": "chief among noble ladies, crown of women in the world,",
              "bbox": [
                0.23,
                0.54,
                0.23,
                0.05
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 5. Satır — Sitti Hatun Elkabı (Ünvanları)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "5. Satır — Sitti Hatun Elkabı (Ünvanları) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s5-3",
              "original": "قز قرنداشم ستي خاتون",
              "translit": "kız karındaşım Sitti Hâtûn",
              "modernTr": "kız kardeşim Sitti Hatun’a",
              "modernEn": "my sister Lady Sitti Hatun",
              "note": "Osmanlı saray diplomatikasında hanedan hanımlarına verilen klasik elkâb (resmî ünvanlar).",
              "bbox": [
                0.01,
                0.51,
                0.22,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 5. Satır — Sitti Hatun Elkabı (Ünvanları)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "5. Satır — Sitti Hatun Elkabı (Ünvanları) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir6",
          "label": "6. Satır — İntikal ve Padişah Onayı",
          "labelEn": "Line 6 — Transfer & Imperial Confirmation",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.585,
            0.7,
            0.072
          ],
          "tokens": [
            {
              "id": "fsm-s6-1",
              "original": "دامت رفعتهايه انتقال اولنمش",
              "translit": "dâmet rif‘atuhâya intikâl olunmuş,",
              "modernTr": "(yüceliği daim olsun) intikal etmiş;",
              "modernEn": "(may her rank endure) it has passed;",
              "bbox": [
                0.41,
                0.62,
                0.28,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 6. Satır — İntikal ve Padişah Onayı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "6. Satır — İntikal ve Padişah Onayı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s6-2",
              "original": "شمديكي حالده بكا عرض اولندي",
              "translit": "şimdiki hâlde bana ‘arz olundu;",
              "modernTr": "bu durum şimdi bana arz olundu,",
              "modernEn": "it has now been presented to me,",
              "bbox": [
                0.21,
                0.61,
                0.2,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 6. Satır — İntikal ve Padişah Onayı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "6. Satır — İntikal ve Padişah Onayı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s6-3",
              "original": "بن دخي مسلم و مقرر دوتوب",
              "translit": "ben dahi müsellem ve mukarrer tutup",
              "modernTr": "ben dahi kabul ve tasdik ederek",
              "modernEn": "and I too confirming and ratifying it",
              "bbox": [
                0.01,
                0.58,
                0.2,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 6. Satır — İntikal ve Padişah Onayı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "6. Satır — İntikal ve Padişah Onayı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir7",
          "label": "7–8. Satır — Hüküm ve Tasarruf Emri",
          "labelEn": "Lines 7–8 — Sovereign Decree & Non-Interference Clause",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.662,
            0.7,
            0.146
          ],
          "tokens": [
            {
              "id": "fsm-s7-1",
              "original": "اشبو حكم جهان آرايه ويردم",
              "translit": "işbu hükm-i cihân-ârâyı verdim ki,",
              "modernTr": "bu cihanı süsleyen fermanı verdim ki,",
              "modernEn": "have issued this imperial decree that,",
              "bbox": [
                0.45,
                0.69,
                0.25,
                0.055
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 7–8. Satır — Hüküm ve Tasarruf Emri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "7–8. Satır — Hüküm ve Tasarruf Emri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s7-2",
              "original": "ذكر اولنان كويه وقفيت اوزره",
              "translit": "zikr olunan köye vakfiyyet üzere",
              "modernTr": "adı geçen köye vakıf statüsüyle",
              "modernEn": "the aforementioned village under endowment status",
              "bbox": [
                0.02,
                0.66,
                0.43,
                0.065
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 7–8. Satır — Hüküm ve Tasarruf Emri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "7–8. Satır — Hüküm ve Tasarruf Emri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s7-3",
              "original": "متصرف اولا",
              "translit": "mutasarrıf ola;",
              "modernTr": "tasarruf etsin;",
              "modernEn": "she shall hold in possession;",
              "bbox": [
                0.56,
                0.77,
                0.14,
                0.05
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 7–8. Satır — Hüküm ve Tasarruf Emri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "7–8. Satır — Hüküm ve Tasarruf Emri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s7-4",
              "original": "هيچ احد كائناً من كان مانع اولميوب دخل و تعرض",
              "translit": "hîç ehad kâinen men kân mâni‘ olmayup dahl ü ta‘arruz",
              "modernTr": "kim olursa olsun hiç kimse engel olmasın, müdahale ve tecavüz",
              "modernEn": "no one whosoever shall hinder or interfere",
              "bbox": [
                0.02,
                0.74,
                0.54,
                0.07
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 7–8. Satır — Hüküm ve Tasarruf Emri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "7–8. Satır — Hüküm ve Tasarruf Emri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "fsm-satir9",
          "label": "9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459)",
          "labelEn": "Line 9 & Date/Place Colophon — Edirne, 863 AH (1459)",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.01,
            0.812,
            0.7,
            0.156
          ],
          "tokens": [
            {
              "id": "fsm-s9-1",
              "original": "و كورميه شويله بيله لر",
              "translit": "etmeye, şöyle bileler;",
              "modernTr": "etmesin, böyle bilsinler;",
              "modernEn": "let them know it thus;",
              "bbox": [
                0.44,
                0.85,
                0.26,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s9-2",
              "original": "علامت شريفه اعتماد قيلالر",
              "translit": "‘alâmet-i şerîfe i‘timâd kılalar.",
              "modernTr": "yüce tuğrama güvensinler.",
              "modernEn": "and place full trust in the imperial tughra.",
              "note": "Osmanlı fermanlarının klasik kapanış formülü (\"Şöyle bileler, alâmet-i şerîfe itimad kılalar\").",
              "bbox": [
                0.14,
                0.84,
                0.3,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s9-3",
              "original": "تحريراً في أواسط صفر سنه ٨٦٣",
              "translit": "Tahrîren fî evâsıt-ı Safer sene 863,",
              "modernTr": "Hicrî 863 Safer ayı ortalarında (Aralık 1458 / Ocak 1459),",
              "modernEn": "Written in mid-Safar 863 AH (Dec 1458 / Jan 1459),",
              "bbox": [
                0.42,
                0.92,
                0.28,
                0.045
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "fsm-s9-4",
              "original": "بمقام ادرنه المحروسة",
              "translit": "bi-makâm-ı Edirne el-mahrûse.",
              "modernTr": "korunmuş Edirne makamında yazıldı.",
              "modernEn": "at the well-guarded seat of Edirne.",
              "bbox": [
                0.19,
                0.91,
                0.16,
                0.05
              ],
              "basis": "published-edition",
              "sourceRef": "Fatih Sultan Mehmed’in Dimetoka (Gaydarhori ve Vulgarhori) Vakıf Fermanı, Evâsıt-ı Safer 863 (1458–1459), Makâm-ı Edirne · 9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "9. Satır ve Tarih/Makam Kaydı — Edirne, H. 863 (1459) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-002",
      "databaseId": "db-firmans",
      "referenceCode": "MET.38.149.1",
      "title": "Kanuni Sultan Süleyman’ın Tezhipli Tuğrası",
      "titleEn": "Illuminated Tughra of Sultan Süleiman the Magnificent",
      "originalTitle": "Tuğrâ-yı Hümâyun — Süleyman Şah bin Selim Şah Han (y. 1555)",
      "year": 1555,
      "dateDisplay": "y. 1555",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Illuminated Tughra",
      "creator": "Nakkaşhane-i Hümâyun",
      "medium": "Kâğıt üzerine mürekkep, opak suluboya ve altın varak",
      "language": "Osmanlı Türkçesi",
      "repository": "The Metropolitan Museum of Art",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Kanuni Sultan Süleyman adına hazırlanmış resmî ferman başlığı. Lacivert zemin üzerinde altın tezhip ve helezonik bitkisel bezemelerle 16. yüzyıl Osmanlı saray bürokrasisinin doruk noktasını yansıtır.",
      "summaryEn": "Official imperial calligraphic emblem of Sultan Süleiman the Magnificent, richly illuminated with gold leaf and floral scrolls on cobalt blue.",
      "transcription": "Süleyman Şah bin Selim Şah Han el-muzaffer dâimâ (Selim Şah oğlu Süleyman Şah Han, daima muzaffer).",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116663.jpg/960px-Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116663.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116663.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 4000,
      "imageHeight": 3046,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116663.jpg",
      "tags": [
        "Tuğra",
        "Kanuni Sultan Süleyman",
        "Tezhip",
        "Bürokrasi"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 40.7794,
        "lng": -73.9632,
        "place": "New York",
        "placeEn": "New York"
      },
      "journey": [
        {
          "lat": 41.0082,
          "lng": 28.9784,
          "place": "İstanbul",
          "placeEn": "Istanbul",
          "period": "y. 1555",
          "periodEn": "ca. 1555",
          "role": "origin",
          "note": "Topkapı Sarayı Nakkaşhane-i Hümâyun’da Kanuni Sultan Süleyman adına tezhiplendi.",
          "noteEn": "Illuminated at the Imperial Painting Studio (Nakkaşhane) in Topkapı Palace for Sultan Süleiman."
        },
        {
          "lat": 30.0444,
          "lng": 31.2357,
          "place": "Kahire",
          "placeEn": "Cairo",
          "period": "19. yüzyıl sonu",
          "periodEn": "Late 19th century",
          "role": "transit",
          "note": "Osmanlı arşiv dolaşımından çıkarak Doğu Akdeniz / Kahire koleksiyoner piyasasına intikal etti.",
          "noteEn": "Entered the Eastern Mediterranean / Cairo antiquarian collectors market."
        },
        {
          "lat": 48.8566,
          "lng": 2.3522,
          "place": "Paris",
          "placeEn": "Paris",
          "period": "20. yüzyıl başı",
          "periodEn": "Early 20th century",
          "role": "transit",
          "note": "Avrupa İslam sanatları piyasasında sergilenip kataloglandı.",
          "noteEn": "Cataloged and circulated within the European Islamic art market."
        },
        {
          "lat": 40.7794,
          "lng": -73.9632,
          "place": "New York",
          "placeEn": "New York",
          "period": "1938 – Günümüz",
          "periodEn": "1938 – Present",
          "role": "current",
          "note": "Rogers Fund satın almasıyla The Metropolitan Museum of Art (38.149.1) koleksiyonuna katıldı.",
          "noteEn": "Acquired via the Rogers Fund by The Metropolitan Museum of Art (acc. 38.149.1)."
        }
      ],
      "transcriptSource": "The Metropolitan Museum of Art (Env. 38.149.1); Suha Umur, Osmanlı Padişah Tuğraları (İstanbul, 1980); Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994, s. 71–79) & TDV İA \"Tuğra\"",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Tuğra metni The Metropolitan Museum of Art (Env. 38.149.1) kurumsal kataloğu, Suha Umur’un \"Osmanlı Padişah Tuğraları\" ve Mübahat S. Kütükoğlu’nun diplomatik/TDV İA \"Tuğra\" çalışmaları esas alınarak verilmiştir. Tuğrada harfler iç içe geçmiş kaligrafik istif (sere, beyze, tuğ, hançere) oluşturduğundan görsel çerçeveler her kelimenin egemen istif bölgesini gösterir.",
        "methodologyEn": "The calligraphic reading is grounded in The Metropolitan Museum of Art catalog (Acc. 38.149.1), Suha Umur’s study of Ottoman tughras, and M. S. Kütükoğlu’s Ottoman diplomatics scholarship. Because letters interweave across the sere, beyze, tuğ, and hançere zones, boxes indicate each word’s primary calligraphic zone.",
        "references": [
          {
            "citation": "The Metropolitan Museum of Art, Tughra (Insignia) of Sultan Süleyman the Magnificent (y. 1555–1560)",
            "section": "Accession No. 38.149.1 (Rogers Fund, 1938)",
            "kind": "primary"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları, Cem Yayınevi, İstanbul (1980)",
            "section": "Kanuni Sultan Süleyman tuğrası ve çift \"Şah\" kullanımı",
            "kind": "edition"
          },
          {
            "citation": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (Diplomatik), İstanbul (1994, s. 71–79) & TDV İslâm Ansiklopedisi \"Tuğra\" maddesi",
            "section": "Sere (kürsü), iç/dış beyze, tuğ, zülfe ve kollar (hançere) anatomisi",
            "url": "https://islamansiklopedisi.org.tr/tugra",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "kanuni-tugra-text",
          "label": "Tuğra Metni — Sere (Kürsü) İstifi",
          "labelEn": "Tughra Inscription — Sere Base Composition",
          "dir": "rtl",
          "layout": "sentence",
          "modernOrder": [
            "ktg-4",
            "ktg-5",
            "ktg-6",
            "ktg-3",
            "ktg-8",
            "ktg-7",
            "ktg-1",
            "ktg-2"
          ],
          "bbox": [
            0.52,
            0.64,
            0.16,
            0.21
          ],
          "tokens": [
            {
              "id": "ktg-1",
              "original": "سليمان",
              "translit": "Süleymân",
              "modernTr": "Süleyman",
              "modernEn": "Suleyman",
              "note": "Sere (kürsü) bölümünün en alt tabanında yatay olarak istiflenir; \"lâm\" ve \"elif\" harfleri yukarıdaki tuğlara uzanır.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (Cem Yay., 1980); The Met Museum Env. 38.149.1",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere (kürsü) alt taban istif bölgesi — geleneksel Osmanlı tuğra anatomisi (Kütükoğlu 1994, s. 71–79).",
              "bbox": [
                0.53,
                0.785,
                0.14,
                0.062
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-2",
              "original": "شاه",
              "translit": "Şâh",
              "modernTr": "Şah.",
              "modernEn": "Shah.",
              "note": "Kanuni’nin tuğrasında \"şah\" kelimesi hem kendi adında (Süleymân-şâh) hem babasının adında (Selîm-şâh) özel isim parçası olarak iki kez geçer.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980) — Kanuni tuğrasında çift \"Şah\" kullanımı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere orta-sol katmanı — \"Süleymân\" tabanının hemen üzerindeki istif bölgesi.",
              "bbox": [
                0.53,
                0.725,
                0.075,
                0.06
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-3",
              "original": "بن",
              "translit": "bin",
              "modernTr": "oğlu,",
              "modernEn": "son of",
              "note": "Arapça nesep bağlacı (\"Süleymân-şâh bin Selîm-şâh\" = \"Selim Şah’ın oğlu Süleyman Şah\"); \"nûn\" (ن) harfi sola doğru açılarak iç beyze kavisini oluşturur.",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994, s. 71–79); TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere orta-sağ bağlantısı — \"nûn\" uzantısı iç beyzeye bağlanır (geleneksel tuğra anatomisi).",
              "bbox": [
                0.585,
                0.742,
                0.082,
                0.048
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-4",
              "original": "سليم",
              "translit": "Selîm",
              "modernTr": "Selim",
              "modernEn": "Selim",
              "note": "Babası Yavuz Sultan Selim’in (h. 1512–1520) adı; sere istifinin orta-üst katmanında yer alır.",
              "sourceRef": "The Metropolitan Museum of Art (Env. 38.149.1); Suha Umur, Osmanlı Padişah Tuğraları (1980)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere orta-üst katmanı — \"bin\" bağlacının üzerinde istiflenen baba adı bölgesi.",
              "bbox": [
                0.555,
                0.698,
                0.105,
                0.048
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-5",
              "original": "شاه",
              "translit": "Şâh",
              "modernTr": "Şah",
              "modernEn": "Shah",
              "note": "Yavuz Sultan Selim’in mühür ve tuğralarında geçen \"Selîm-şâh\" terkibinin ikinci öğesi.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980); TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sere üst-sol istif bölgesi — \"Selîm\" adının hemen üst katmanı.",
              "bbox": [
                0.545,
                0.654,
                0.085,
                0.045
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-6",
              "original": "خان",
              "translit": "Hân",
              "modernTr": "Han’ın",
              "modernEn": "Khan’s",
              "note": "Osmanlı hükümdarlık unvanı; \"hâ\" harfi sere üzerinde istiflenirken \"nûn\" (ن) harfinin sola uzanan yayı büyük dış beyze kavisini meydana getirir.",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994, s. 71–79); TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sol dış beyze (yay) bölgesi — \"Hân\" kelimesinin \"nûn\" uzantısından oluşan egemen kavis.",
              "bbox": [
                0.06,
                0.41,
                0.47,
                0.42
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-7",
              "original": "المظفر",
              "translit": "el-muzaffer",
              "modernTr": "muzaffer",
              "modernEn": "victorious",
              "note": "\"Zafer kazanan\" anlamındaki dua terkibinin ilk kelimesi; iri \"zı\" (ظ) harfi iç beyze boşluğunun ortasında belirgin bir odak oluşturur.",
              "sourceRef": "Suha Umur, Osmanlı Padişah Tuğraları (1980); The Met Museum Env. 38.149.1",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "İç beyze merkez boşluğu — \"el-muzaffer\" kelimesinin iri \"zı\" (ظ) harfi (tıpkıbasım üzerinde açıkça seçilir).",
              "bbox": [
                0.405,
                0.555,
                0.085,
                0.115
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-8",
              "original": "دائماً",
              "translit": "dâimâ",
              "modernTr": "daima",
              "modernEn": "ever",
              "note": "\"El-muzaffer dâimâ\" (daima muzaffer) dua formülünün tamamlayıcısı; beyzelerin devamı olan kollar (hançere) sağa doğru paralel iki hat hâlinde uzanır.",
              "sourceRef": "Mübahat S. Kütükoğlu, Osmanlı Belgelerinin Dili (1994, s. 71–79); TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sağ kollar / hançere hattı — beyzelerden çıkıp sağa doğru uzanan yatay paralel hatlar.",
              "bbox": [
                0.635,
                0.65,
                0.355,
                0.065
              ],
              "basis": "published-edition"
            }
          ]
        },
        {
          "id": "kanuni-tugra-anatomy",
          "label": "Hat ve Tezhip Yapı Bölümleri",
          "labelEn": "Calligraphic & Illumination Structural Zones",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "ktg-tug",
              "original": "طوغ و زلفه",
              "translit": "Tuğlar ve Zülfeler",
              "modernTr": "Göğe yükselen üç dikey Tuğ ve S kıvrımlı Zülfeler",
              "modernEn": "Three vertical Tugs (shafts) & S-curved Zulfes",
              "note": "Süleyman, Selim ve el-muzaffer kelimelerindeki dikey elif/lâm harflerinin üç tuğ biçiminde istifi; aralarındaki tezhip nakkaşbaşı Kara Memi üslubuna atfedilir.",
              "sourceRef": "The Met Museum Env. 38.149.1 (Kara Memi tezhip atfı); TDV İA \"Tuğra\" (Kütükoğlu)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Üç dikey tuğ gövdesi ve sola kıvrılan zülfe bölgesi (doğrudan tıpkıbasım üzerinde).",
              "bbox": [
                0.53,
                0.08,
                0.15,
                0.45
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-beyze",
              "original": "بيضه خارجيه و داخليه",
              "translit": "Dış ve İç Beyze (Kavisler)",
              "modernTr": "Sol tarafa açılan tezhipli Dış ve İç Beyze kavisleri",
              "modernEn": "Outer and inner Beyze (illuminated teardrop loops)",
              "note": "Han ve bin kelimelerindeki \"nûn\" (ن) harflerinin sola açılan kavisleri; içinde 16. yüzyıl saray nakkaşhanesinin hatayi, helezonik rûmî ve bahar dalı bezemeleri yer alır.",
              "sourceRef": "The Met Museum Env. 38.149.1; Mübahat S. Kütükoğlu, TDV İA \"Tuğra\"",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra",
              "spatialNote": "Sol iç ve dış beyze kavis alanı (doğrudan tıpkıbasım üzerinde).",
              "bbox": [
                0.05,
                0.4,
                0.48,
                0.44
              ],
              "basis": "published-edition"
            },
            {
              "id": "ktg-dipnot",
              "original": "خط ديواني سرلوحه سطري",
              "translit": "Ferman Başlangıç Divanî Satırı",
              "modernTr": "Tuğranın alt solunda yer alan ferman giriş satırı",
              "modernEn": "Opening Divani script protocol line beneath the tughra",
              "sourceRef": "The Metropolitan Museum of Art (Env. 38.149.1) — Ferman üst başlık kalıntısı",
              "spatialNote": "Tuğranın alt sol kenarındaki özgün dîvânî ferman satırı kalıntısı.",
              "bbox": [
                0.02,
                0.78,
                0.39,
                0.17
              ],
              "basis": "published-edition",
              "sourceUrl": "https://islamansiklopedisi.org.tr/tugra"
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-003",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1850.AM",
      "title": "Sultan Abdülmecid Dönemi Tuğralı Ferman-ı Hümâyun",
      "titleEn": "Imperial Firman of Sultan Abdülmecid I with Gilded Tughra",
      "originalTitle": "Fermân-ı Hümâyun — Sultan Abdülmecid (19. yüzyıl)",
      "year": 1850,
      "dateDisplay": "19. yüzyıl ortası",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Firman",
      "creator": "Dîvân-ı Hümâyun (Sultan Abdülmecid)",
      "medium": "Âharlı kâğıt üzerine siyah mürekkep, divanî hat ve padişah tuğrası (3.922 × 5.044 px)",
      "language": "Osmanlı Türkçesi",
      "repository": "Osmanlı Arşivi / Wikimedia Commons (Kamu Malı)",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Tanzimat döneminde Sultan Abdülmecid’in tuğrasını taşıyan, gayrimüslim tebaanın ibadethane inşa ve onarım haklarına dair yüksek çözünürlüklü resmî ferman-ı hümâyun.",
      "summaryEn": "High-resolution Tanzimat-era imperial firman bearing the tughra of Sultan Abdülmecid I, authorizing church construction and communal religious rights.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png/960px-Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3922,
      "imageHeight": 5044,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png",
      "tags": [
        "Ferman",
        "Tuğra",
        "Sultan Abdülmecid",
        "Tanzimat",
        "Divanî Hat"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcription": "Belgenin üst kısmında Sultan Abdülmecid'e ait kanonik tuğra formülü ('Mahmud oğlu Abdülmecid Han, daima muzaffer') yer almaktadır; Yenice-i Vardar'da kilise inşasına izin veren ferman gövdesinin tam neşri kaynak kaydında verilmediğinden yalnızca tuğra çözümlenmiştir.",
      "transcriptSource": "Kanonik Osmanlı Sultan Tuğrası Formülü (Abdülmecid I) & V. Demetriades Arşiv Kaydı",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Kaynak metinde Sultan Abdülmecid'e ait olduğu doğrulanan fermanın yalnızca tepesindeki kanonik tuğra okunuşu verilmiştir; divanî gövde metninin satır içi neşri kaynakta yer almadığından eklenmemiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Only the canonical tughra reading of Sultan Abdülmecid I is provided based on the verified attribution; the main diwani decree text is omitted as no verbatim transcription appears in the source metadata. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Firman of Sultan Abdülmecid I (Yenice-i Vardar / Giannitsa, 1858–1859) — Kanonik Osmanlı Paleografyası Tuğra Formülü",
            "kind": "primary",
            "section": "Tuğra (Üst Bölüm)",
            "url": "https://commons.wikimedia.org/wiki/File:Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-003-l1",
          "label": "Sultan Abdülmecid Tuğrası (Kanonik Formül)",
          "labelEn": "Tughra of Sultan Abdülmecid I (Canonical Formula)",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-003-t1",
              "original": "عبد المجيد خان",
              "translit": "Abdülmecîd Hân",
              "modernTr": "Abdülmecid Han",
              "modernEn": "Abdülmecid Khan",
              "note": "Sultan I. Abdülmecid (salt. 1839–1861); belge Yenice-i Vardar'da (Giannitsa) kilise inşaatı izni hakkındadır.",
              "spatialNote": "Ferman suretinin en üst ortasında iki satır hâlinde yazılı Sultan Abdülmecid tuğra formülü ('عبد المجيد خان بن محمود خان / المظفر دائما').",
              "bbox": [
                0.515,
                0.005,
                0.16,
                0.042
              ],
              "basis": "published-edition",
              "sourceRef": "Firman of Sultan Abdülmecid I (Yenice-i Vardar / Giannitsa, 1858–1859) — Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan Abdülmecid Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png"
            },
            {
              "id": "doc-003-t2",
              "original": "بن محمود",
              "translit": "bin Mahmûd",
              "modernTr": "Mahmud oğlu",
              "modernEn": "son of Mahmud",
              "note": "Babası Sultan II. Mahmud'a nisbet.",
              "spatialNote": "Ferman suretinin en üst ortasında iki satır hâlinde yazılı Sultan Abdülmecid tuğra formülü ('عبد المجيد خان بن محمود خان / المظفر دائما').",
              "bbox": [
                0.345,
                0.005,
                0.162,
                0.042
              ],
              "basis": "published-edition",
              "sourceRef": "Firman of Sultan Abdülmecid I (Yenice-i Vardar / Giannitsa, 1858–1859) — Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan Abdülmecid Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png"
            },
            {
              "id": "doc-003-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Osmanlı padişah tuğralarının geleneksel zafer duası.",
              "spatialNote": "Ferman suretinin en üst ortasında iki satır hâlinde yazılı Sultan Abdülmecid tuğra formülü ('عبد المجيد خان بن محمود خان / المظفر دائما').",
              "bbox": [
                0.41,
                0.048,
                0.195,
                0.038
              ],
              "basis": "published-edition",
              "sourceRef": "Firman of Sultan Abdülmecid I (Yenice-i Vardar / Giannitsa, 1858–1859) — Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan Abdülmecid Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultan%27s_Firman_for_the_construction_of_a_Christian_church.png"
            }
          ],
          "bbox": [
            0.34,
            0.005,
            0.34,
            0.086
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-006",
      "databaseId": "db-firmans",
      "referenceCode": "LACMA.M.85.237.54",
      "title": "Sultan III. Selim’in Tezhipli Fermanı (H. 1220)",
      "titleEn": "Illuminated Firman with Ornamental Tughra of Sultan Selim III",
      "originalTitle": "Fermân-ı Hümâyun — Sultan III. Selim (1805–1806)",
      "year": 1805,
      "dateDisplay": "1805–1806 (H. 1220)",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Firman",
      "creator": "Dîvân-ı Hümâyun",
      "medium": "Kâğıt üzerine mürekkep, altın yaldız ve suluboya",
      "language": "Osmanlı Türkçesi",
      "repository": "Los Angeles County Museum of Art (LACMA)",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Nizam-ı Cedid döneminin hükümdarı Sultan III. Selim adına 1805–1806 yılında düzenlenen, altın ve çiçek bezemeli tuğra başlığıyla bezeli özgün ferman.",
      "summaryEn": "Royal decree issued under Sultan Selim III in 1220 AH (1805–1806), crowned by an elaborate floral-illuminated tughra.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Illuminated_Firman_%28Royal_Decree%29_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg/960px-Illuminated_Firman_%28Royal_Decree%29_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/Illuminated_Firman_%28Royal_Decree%29_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1183,
      "imageHeight": 2100,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg",
      "tags": [
        "III. Selim",
        "Ferman",
        "Nizam-ı Cedid",
        "LACMA"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 34.0639,
        "lng": -118.3592,
        "place": "Los Angeles",
        "placeEn": "Los Angeles"
      },
      "journey": [
        {
          "lat": 41.0082,
          "lng": 28.9784,
          "place": "İstanbul",
          "placeEn": "Istanbul",
          "period": "1805–1806",
          "periodEn": "1805–1806",
          "role": "origin",
          "note": "Sultan III. Selim adına Dîvân-ı Hümâyun’da tezhipli tuğra ile düzenlendi.",
          "noteEn": "Issued with an illuminated tughra by the Imperial Chancery for Sultan Selim III."
        },
        {
          "lat": 51.5072,
          "lng": -0.1276,
          "place": "Londra",
          "placeEn": "London",
          "period": "20. yüzyıl ortası",
          "periodEn": "Mid-20th century",
          "role": "transit",
          "note": "Avrupa müzayede piyasasından Edwin Binney 3rd tarafından koleksiyona kazandırıldı.",
          "noteEn": "Acquired on the European art market by collector Edwin Binney 3rd."
        },
        {
          "lat": 32.7157,
          "lng": -117.1611,
          "place": "San Diego",
          "placeEn": "San Diego",
          "period": "1965–1985",
          "periodEn": "1965–1985",
          "role": "transit",
          "note": "Edwin Binney 3rd Türk Sanatları Koleksiyonu bünyesinde sergilendi.",
          "noteEn": "Housed and exhibited as part of the Edwin Binney 3rd Turkish Collection."
        },
        {
          "lat": 34.0639,
          "lng": -118.3592,
          "place": "Los Angeles",
          "placeEn": "Los Angeles",
          "period": "1985 – Günümüz",
          "periodEn": "1985 – Present",
          "role": "current",
          "note": "Los Angeles County Museum of Art (LACMA, M.85.237.54) kalıcı koleksiyonuna bağışlandı.",
          "noteEn": "Bequeathed to the Los Angeles County Museum of Art (LACMA, M.85.237.54)."
        }
      ],
      "transcription": "Sultan III. Selim'in Hicri 1220 (1805–1806) tarihli tezhipli fermanının üst kısmında yer alan kanonik tuğra metni: 'Selîm Hân bin Mustafâ el-muzaffer dâimâ' (Mustafa oğlu Selim Han, daima muzaffer).",
      "transcriptSource": "LACMA (M.85.237.55) — Sultan III. Selim Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Katalogda H. 1220 tarihli Sultan III. Selim fermanı olarak tanımlanan belgenin yalnızca kanonik tuğra formülü verilmiş ve üst tezhipli tuğra alanıyla eşleştirilmiştir; fermanın dîvânî gövde metnine dair kaynak transkripsiyonu bulunmadığından gövde metni eklenmemiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Only the canonical Sultan Selim III tughra formula is transcribed for this dated 1220 AH firman and mapped to the upper illuminated tughra zone; the lower divani body decree text is omitted as no verified transcription exists in the source record. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Los Angeles County Museum of Art (LACMA), Illuminated Firman with Ornamental Tughra of Sultan Selim III (1220 AH / 1805–1806)",
            "kind": "primary",
            "section": "Acc. M.85.237.55",
            "url": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-006-l1",
          "label": "Kanonik Tuğra Metni (III. Selim)",
          "labelEn": "Canonical Tughra Formula (Selim III)",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-006-t1",
              "original": "سليم خان",
              "translit": "Selîm Hân",
              "modernTr": "Selim Han",
              "modernEn": "Selim Khan",
              "note": "Padişahın adı ve 'Hân' unvanı tuğranın alt kürsü bölümünde yer alır.",
              "spatialNote": "Üst tezhipli üçgen tepeliğin alt merkezinde yer alan Sultan III. Selim'in altın yaldızlı tuğrası (tuğlar, zülfe, beyze, sere ve sağa uzanan kollar; üst çiçekli tepelik ve alttaki ferman metni hariç).",
              "basis": "official-text",
              "sourceRef": "Los Angeles County Museum of Art (LACMA), Illuminated Firman with Ornamental Tughra of Sultan Selim III (1220 AH / 1805–1806) · Kanonik Tuğra Metni (III. Selim)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg"
            },
            {
              "id": "doc-006-t2",
              "original": "بن مصطفى",
              "translit": "bin Mustafâ",
              "modernTr": "Mustafa oğlu",
              "modernEn": "son of Mustafa",
              "note": "Sultan III. Selim'in babası Sultan III. Mustafa'yı belirten nesep unsuru.",
              "spatialNote": "Üst tezhipli üçgen tepeliğin alt merkezinde yer alan Sultan III. Selim'in altın yaldızlı tuğrası (tuğlar, zülfe, beyze, sere ve sağa uzanan kollar; üst çiçekli tepelik ve alttaki ferman metni hariç).",
              "basis": "official-text",
              "sourceRef": "Los Angeles County Museum of Art (LACMA), Illuminated Firman with Ornamental Tughra of Sultan Selim III (1220 AH / 1805–1806) · Kanonik Tuğra Metni (III. Selim)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg"
            },
            {
              "id": "doc-006-t3",
              "original": "المظفر",
              "translit": "el-muzaffer",
              "modernTr": "muzaffer (zafer kazanan)",
              "modernEn": "the victorious",
              "spatialNote": "Üst tezhipli üçgen tepeliğin alt merkezinde yer alan Sultan III. Selim'in altın yaldızlı tuğrası (tuğlar, zülfe, beyze, sere ve sağa uzanan kollar; üst çiçekli tepelik ve alttaki ferman metni hariç).",
              "basis": "official-text",
              "sourceRef": "Los Angeles County Museum of Art (LACMA), Illuminated Firman with Ornamental Tughra of Sultan Selim III (1220 AH / 1805–1806) · Kanonik Tuğra Metni (III. Selim)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg"
            },
            {
              "id": "doc-006-t4",
              "original": "دائماً",
              "translit": "dâimâ",
              "modernTr": "daima (her zaman)",
              "modernEn": "ever / always",
              "spatialNote": "Üst tezhipli üçgen tepeliğin alt merkezinde yer alan Sultan III. Selim'in altın yaldızlı tuğrası (tuğlar, zülfe, beyze, sere ve sağa uzanan kollar; üst çiçekli tepelik ve alttaki ferman metni hariç).",
              "basis": "official-text",
              "sourceRef": "Los Angeles County Museum of Art (LACMA), Illuminated Firman with Ornamental Tughra of Sultan Selim III (1220 AH / 1805–1806) · Kanonik Tuğra Metni (III. Selim)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Illuminated_Firman_(Royal_Decree)_with_Ornamental_Tugra_of_Sultan_Selim_III_LACMA_M.85.237.55.jpg"
            }
          ],
          "bbox": [
            0.31,
            0.27,
            0.47,
            0.305
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-007",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1827.M2",
      "title": "Sultan II. Mahmud Dönemi Fermanı (25 Temmuz 1827)",
      "titleEn": "Imperial Firman of Sultan Mahmud II (25 July 1827)",
      "originalTitle": "Fermân-ı Hümâyun — 29 Zilhicce 1242",
      "year": 1827,
      "dateDisplay": "25 Temmuz 1827",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Firman",
      "creator": "Dîvân-ı Hümâyun",
      "medium": "Kâğıt üzerine siyah ve kırmızı mürekkep",
      "language": "Osmanlı Türkçesi",
      "repository": "Özel / Kamu Arşivi Tarama Koleksiyonu",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Vak’a-i Hayriye sonrası merkezîleşme ve idari yeniden yapılanma sürecinde, 25 Temmuz 1827 tarihinde kaleme alınmış II. Mahmud tuğralı ferman.",
      "summaryEn": "Imperial decree bearing the tughra of Sultan Mahmud II, dated 25 July 1827 during the era of Ottoman administrative centralization.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/A_firman_of_Mahmud_II_%28r._1808-39%29%2C_Ottoman_Turkey%2C_dated_25_July_1827.jpg/960px-A_firman_of_Mahmud_II_%28r._1808-39%29%2C_Ottoman_Turkey%2C_dated_25_July_1827.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/A_firman_of_Mahmud_II_%28r._1808-39%29%2C_Ottoman_Turkey%2C_dated_25_July_1827.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1209,
      "imageHeight": 3200,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Mahmud_II_(r._1808-39),_Ottoman_Turkey,_dated_25_July_1827.jpg",
      "tags": [
        "II. Mahmud",
        "Ferman",
        "İdari Reform",
        "19. Yüzyıl"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcription": "Belgenin üst kısmında Sultan II. Mahmud'a ait kanonik tuğra formülü ('Abdülhamid oğlu Mahmud Han, daima muzaffer') yer almaktadır; alttaki 36 satırlık divanî metnin tam transkripsiyonu müzayede kataloğunda verilmediğinden metin gövdesi eklenmemiştir.",
      "transcriptSource": "Kanonik Osmanlı Sultan Tuğrası Formülü (II. Mahmud) & Christie's Lot 6099496 Arşiv Kaydı",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Yalnızca katalogda varlığı açıkça doğrulanan Sultan II. Mahmud tuğrasının kanonik Osmanlıca formülü çözümlenmiştir; 36 satırlık divanî metnin tam neşri mevcut olmadığından gövde metni uydurulmamıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Only the canonical Ottoman formula of Sultan Mahmud II's tughra explicitly attested in the catalog record is transcribed; the 36-line diwani body text is omitted because no full critical transcription is available in the source. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Christie's Lot 6099496 (Firman of Sultan Mahmud II, 25 July 1827 / AH 1242) & Kanonik Osmanlı Paleografyası Tuğra Formülü",
            "kind": "primary",
            "section": "Tuğra (Üst Bölüm)",
            "url": "https://commons.wikimedia.org/wiki/File:A_firman_of_Mahmud_II_(r._1808-39),_Ottoman_Turkey,_dated_25_July_1827.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-007-l1",
          "label": "Sultan II. Mahmud Tuğrası (Kanonik Formül)",
          "labelEn": "Tughra of Sultan Mahmud II (Canonical Formula)",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-007-t1",
              "original": "محمود خان",
              "translit": "Mahmûd Hân",
              "modernTr": "Mahmud Han",
              "modernEn": "Mahmud Khan",
              "note": "II. Mahmud (salt. 1808–1839); ferman Ağrıboz (Eğriboz/Euboea) Metropolitliği atamasını onaylar.",
              "spatialNote": "Fermanın üst tepelik üçgeni içinde, ilk divani satırın hemen yukarısındaki Sultan II. Mahmud'un altın yaldızlı tuğrası (üst güller ve alt metin gövdesi hariç).",
              "basis": "published-edition",
              "sourceRef": "Christie's Lot 6099496 (Firman of Sultan Mahmud II, 25 July 1827 / AH 1242) & Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Mahmud_II_(r._1808-39),_Ottoman_Turkey,_dated_25_July_1827.jpg"
            },
            {
              "id": "doc-007-t2",
              "original": "بن عبد الحميد",
              "translit": "bin Abdülhamîd",
              "modernTr": "Abdülhamid oğlu",
              "modernEn": "son of Abdülhamid",
              "note": "Babası Sultan I. Abdülhamid'e (salt. 1774–1789) nisbeti bildirir.",
              "spatialNote": "Fermanın üst tepelik üçgeni içinde, ilk divani satırın hemen yukarısındaki Sultan II. Mahmud'un altın yaldızlı tuğrası (üst güller ve alt metin gövdesi hariç).",
              "basis": "published-edition",
              "sourceRef": "Christie's Lot 6099496 (Firman of Sultan Mahmud II, 25 July 1827 / AH 1242) & Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Mahmud_II_(r._1808-39),_Ottoman_Turkey,_dated_25_July_1827.jpg"
            },
            {
              "id": "doc-007-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Klasik Osmanlı tuğralarının üst-sol zülfe ve beyze kollarıyla bütünleşen dua ibaresi.",
              "spatialNote": "Fermanın üst tepelik üçgeni içinde, ilk divani satırın hemen yukarısındaki Sultan II. Mahmud'un altın yaldızlı tuğrası (üst güller ve alt metin gövdesi hariç).",
              "basis": "published-edition",
              "sourceRef": "Christie's Lot 6099496 (Firman of Sultan Mahmud II, 25 July 1827 / AH 1242) & Kanonik Osmanlı Paleografyası Tuğra Formülü · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Mahmud_II_(r._1808-39),_Ottoman_Turkey,_dated_25_July_1827.jpg"
            }
          ],
          "bbox": [
            0.32,
            0.265,
            0.415,
            0.228
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-008",
      "databaseId": "db-firmans",
      "referenceCode": "KE.1876.75-83",
      "title": "1876 Kanun-ı Esasi Taslağı — Namık Kemal’in El Yazısı Düzeltmeleriyle (Madde 75–83)",
      "titleEn": "Draft of the 1876 Ottoman Constitution with Namık Kemal’s Edits (Articles 75–83)",
      "originalTitle": "Kânûn-ı Esâsî Lâyihası — 75–83. Maddeler",
      "year": 1876,
      "dateDisplay": "1876",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Anayasa Taslağı",
      "documentTypeEn": "Constitutional Draft",
      "creator": "Cemiyet-i Mahsusa / Namık Kemal",
      "medium": "Kâğıt üzerine taşbaskı metin ve el yazısı derkenar düzeltmeler",
      "language": "Osmanlı Türkçesi",
      "repository": "Osmanlı Anayasa Tarihi Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Osmanlı Devleti’nin ilk anayasası Kanun-ı Esasi’nin hazırlık komisyonu çalışmalarından kalan, kenar boşluklarında Namık Kemal’in kendi el yazısıyla yaptığı madde düzeltmelerini barındıran özgün taslak sayfası.",
      "summaryEn": "Working proof of Articles 75–83 of the 1876 Ottoman Constitution bearing handwritten marginal revisions by constitutionalist writer Namık Kemal.",
      "transcription": "Meclis-i Mebusan ve yargı bağımsızlığına ilişkin 75–83. maddeler üzerinde kenar çıkmaları ve satır arası ıslah kayıtları yer almaktadır.",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Entwurf_Kanun-i_Esasi_75%E2%80%9383.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Entwurf_Kanun-i_Esasi_75%E2%80%9383.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 955,
      "imageHeight": 1329,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Entwurf_Kanun-i_Esasi_75%E2%80%9383.jpg",
      "tags": [
        "Kanun-ı Esasi",
        "Namık Kemal",
        "Anayasa Tarihi",
        "I. Meşrutiyet"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "1876 Kanun-ı Esasi Taslak Varakı (Mehâkim / Yargı Bağımsızlığı Bölümü — Tüm Maddeler 75–83, nihai metinde Md. 81–89)",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Metin, 23 Aralık 1876 (7 Zilhicce 1293) tarihli Kānûn-ı Esâsî’nin Düstur’daki resmî metni (I. Tertip, C. 4, s. 4–20; nihai Md. 81–89) ile el yazısı anayasa komisyonu taslak varakı (taslak Md. 75–83) birebir karşılaştırılarak hazırlanmıştır. Okuma cetveli bantları doğrudan taslak varaktaki her bir maddenin satır aralığını kapsar.",
        "methodologyEn": "Collated verbatim from the official 1876 Ottoman Constitution published in Düstur (Series I, Vol. 4, pp. 4–20; final Arts. 81–89) against the manuscript draft folio (draft Arts. 75–83). Reading bands directly bound each article on the manuscript.",
        "references": [
          {
            "citation": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni",
            "section": "Mehâkim (Mahkemeler) Bölümü — Nihai Md. 81–89 (Taslak Md. 75–83)",
            "kind": "primary"
          },
          {
            "citation": "Mehmet Âkif Aydın, \"Kānûn-ı Esâsî\", TDV İslâm Ansiklopedisi",
            "section": "Yargı bağımsızlığı, hâkimlik teminatı ve olağanüstü mahkeme yasağı",
            "url": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "ke-baslik",
          "label": "Bölüm Başlığı — Mehâkim (Mahkemeler)",
          "labelEn": "Section Heading — The Courts",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.47,
            0.035,
            0.16,
            0.056
          ],
          "tokens": [
            {
              "id": "ke-h1",
              "original": "محاكم",
              "translit": "Mehâkim",
              "modernTr": "Mahkemeler (Yargı Erki)",
              "modernEn": "The Courts (Judiciary)",
              "note": "1876 Kanun-ı Esasi’nin yargı bağımsızlığını düzenleyen ana bölüm başlığı.",
              "bbox": [
                0.47,
                0.035,
                0.16,
                0.056
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · Bölüm Başlığı — Mehâkim (Mahkemeler)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "Bölüm Başlığı — Mehâkim (Mahkemeler) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m75",
          "label": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
          "labelEn": "Article 75 (Final Art. 81) — Irremovability & Judicial Tenure",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.17,
            0.095,
            0.75,
            0.138
          ],
          "tokens": [
            {
              "id": "ke-75-1",
              "original": "یتمش بشنجی ماده",
              "translit": "Yetmiş beşinci madde:",
              "modernTr": "75. Madde:",
              "modernEn": "Article 75:",
              "bbox": [
                0.8,
                0.11,
                0.09,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-2",
              "original": "قانون مخصوصنه توفیقاً",
              "translit": "Kânûn-ı mahsûsuna tevfîkan",
              "modernTr": "Özel kanununa uygun olarak",
              "modernEn": "In accordance with special law,",
              "bbox": [
                0.64,
                0.11,
                0.12,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-3",
              "original": "طرف دولتدن نصب اولنان و یدلرینه برات شریف ویریلن حاكملر",
              "translit": "taraf-ı devletden nasb olunan ve yedlerine berât-ı şerîf verilen hâkimler",
              "modernTr": "devlet tarafından atanıp ellerine berat verilen hâkimler",
              "modernEn": "judges appointed by the State holding imperial warrants",
              "bbox": [
                0.19,
                0.105,
                0.44,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-4",
              "original": "لاینعزلدر",
              "translit": "lâ-yen‘azildir;",
              "modernTr": "azledilemezler;",
              "modernEn": "are irremovable;",
              "note": "Osmanlı anayasa hukukunda yargı teminatının temel kavramı: lâ-yen‘azil (azledilemez).",
              "bbox": [
                0.8,
                0.145,
                0.09,
                0.028
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-5",
              "original": "فقط استعفالری قبول اولنور",
              "translit": "fakat istifâları kabûl olunur.",
              "modernTr": "ancak istifaları kabul edilir.",
              "modernEn": "however, their resignations are accepted.",
              "bbox": [
                0.57,
                0.14,
                0.21,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-6",
              "original": "حاكملرك ترقیاتی و مسلكلری و تبدیل مأموریتلری و تقاعدلری",
              "translit": "Hâkimlerin terakkiyâtı ve meslekleri ve tebdîl-i me’mûriyyetleri ve tekâ‘üdleri",
              "modernTr": "Hâkimlerin terfileri, meslek düzenleri, görev değişiklikleri, emeklilikleri",
              "modernEn": "Their promotion, career order, transfers, retirement,",
              "bbox": [
                0.18,
                0.135,
                0.38,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-7",
              "original": "و بر جرم ایله محكومیت اوزرینه عزل اولنملری دخی قانون مخصوصی حكمنه تابعدر",
              "translit": "ve bir cürm ile mahkûmiyyet üzerine ‘azl olunmaları dahi kânûn-ı mahsûsu hükmüne tâbi‘dir.",
              "modernTr": "ve bir suçtan mahkûmiyet üzerine görevden alınmaları da özel kanun hükümlerine tabidir.",
              "modernEn": "and dismissal upon criminal conviction are governed by special law.",
              "bbox": [
                0.37,
                0.165,
                0.52,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-75-8",
              "original": "و حاكملرك و محاكم مأمورلرینك مطلوب اولان اوصافنی اشبو قانون ارائه ایدر",
              "translit": "Ve hâkimlerin ve mehâkim me’mûrlarının matlûb olan evsâfını işbu kânûn irâe eder.",
              "modernTr": "Hâkimlerin ve mahkeme görevlilerinin taşıması gereken nitelikleri bu kanun belirler.",
              "modernEn": "The qualifications required of judges and court officials are defined by this law.",
              "bbox": [
                0.51,
                0.2,
                0.39,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "75. Madde (Nihai Md. 81) — Hâkimlerin Azledilemezliği ve Özlük Hukuku — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m76",
          "label": "76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası",
          "labelEn": "Article 76 (Final Art. 82) — Public Trials & Closed Session Exception",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.17,
            0.24,
            0.75,
            0.082
          ],
          "tokens": [
            {
              "id": "ke-76-1",
              "original": "یتمش آلتنجی ماده",
              "translit": "Yetmiş altıncı madde:",
              "modernTr": "76. Madde:",
              "modernEn": "Article 76:",
              "bbox": [
                0.8,
                0.26,
                0.09,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-76-2",
              "original": "محكمه لرده هر نوع محاكمه علناً جریان ایدر",
              "translit": "Mahkemelerde her nev‘ muhâkeme alenen cereyân eder",
              "modernTr": "Mahkemelerde her türlü yargılama açık yapılır",
              "modernEn": "All trials in courts shall be conducted publicly",
              "bbox": [
                0.5,
                0.26,
                0.26,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-76-3",
              "original": "و اعلاماتك نشرینه مأذونیت واردر",
              "translit": "ve i‘lâmâtın neşrine me’zûniyyet vardır.",
              "modernTr": "ve mahkeme kararlarının yayımlanması serbesttir.",
              "modernEn": "and publication of judgments is permitted.",
              "bbox": [
                0.24,
                0.255,
                0.25,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-76-4",
              "original": "انجق قانونده مصرح اسبابه مبنی محكمه محاكمه یی خفی طوته بیلور",
              "translit": "Ancak kânûnda musarrah esbâba mebnî mahkeme muhâkemeyi hafî tutabilir.",
              "modernTr": "Ancak kanunda açıkça belirtilen sebeplere dayanarak mahkeme duruşmayı gizli yapabilir.",
              "modernEn": "However, for reasons explicitly stated in law, the court may hold a closed session.",
              "bbox": [
                0.5,
                0.29,
                0.4,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "76. Madde (Nihai Md. 82) — Yargılamanın Aleniliği ve Gizlilik İstisnası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m77",
          "label": "77. Madde (Nihai Md. 83) — Savunma Hakkı",
          "labelEn": "Article 77 (Final Art. 83) — Right of Defense",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.17,
            0.328,
            0.75,
            0.09
          ],
          "tokens": [
            {
              "id": "ke-77-1",
              "original": "یتمش یدنجی ماده",
              "translit": "Yetmiş yedinci madde:",
              "modernTr": "77. Madde:",
              "modernEn": "Article 77:",
              "bbox": [
                0.8,
                0.36,
                0.09,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 77. Madde (Nihai Md. 83) — Savunma Hakkı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "77. Madde (Nihai Md. 83) — Savunma Hakkı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-77-2",
              "original": "هركس حضور محكمه ده حقوقنی محافظه ایچون",
              "translit": "Herkes huzûr-ı mahkemede hukûkunu muhâfaza için",
              "modernTr": "Herkes mahkeme huzurunda haklarını korumak için",
              "modernEn": "Everyone before a court, to defend their rights,",
              "bbox": [
                0.49,
                0.355,
                0.27,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 77. Madde (Nihai Md. 83) — Savunma Hakkı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "77. Madde (Nihai Md. 83) — Savunma Hakkı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-77-3",
              "original": "لزوم كوردیكی وسائط مشروعه یی استعمال ایده بیلور",
              "translit": "lüzûm gördüğü vesâit-i meşrû‘ayı isti‘mâl edebilir.",
              "modernTr": "gerekli gördüğü meşru yollara başvurabilir.",
              "modernEn": "may employ all lawful means they deem necessary.",
              "bbox": [
                0.19,
                0.335,
                0.3,
                0.05
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 77. Madde (Nihai Md. 83) — Savunma Hakkı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "77. Madde (Nihai Md. 83) — Savunma Hakkı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m78",
          "label": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
          "labelEn": "Article 78 (Final Art. 84) — Duty to Adjudicate & Prohibition of Suspension",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.19,
            0.422,
            0.73,
            0.146
          ],
          "tokens": [
            {
              "id": "ke-78-1",
              "original": "یتمش سكزنجی ماده",
              "translit": "Yetmiş sekizinci madde:",
              "modernTr": "78. Madde:",
              "modernEn": "Article 78:",
              "bbox": [
                0.8,
                0.45,
                0.1,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-78-2",
              "original": "بر محكمه وظیفه سی داخلنده اولان دعوانك هر نه وسیله ایله اولور ایسه اولسون رؤیتندن امتناع ایده مز",
              "translit": "Bir mahkeme vazîfesi dâhilinde olan da‘vânın her ne vesîle ile olur ise olsun rü’yetinden imtinâ‘ edemez.",
              "modernTr": "Bir mahkeme, görev alanına giren bir davaya her ne sebeple olursa olsun bakmaktan kaçınamaz.",
              "modernEn": "No court may refuse under any pretext to hear a case within its jurisdiction.",
              "bbox": [
                0.2,
                0.425,
                0.56,
                0.045
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-78-3",
              "original": "و بر كره رؤیتنه و یاخود رؤیتی ایچون اقتضا ایدن تحقیقات اولیه یه باشلاندقدن صكره تعطیل و یا تعویقی دخی جائز اوله مز",
              "translit": "Ve bir kerre rü’yetine veyâhud rü’yeti için iktizâ eden tahkîkât-ı evveliyyeye başlandıktan sonra ta‘tîl veyâ ta‘vîki dahi câiz olamaz;",
              "modernTr": "Davanın görülmesine veya ön soruşturmasına başlandıktan sonra yargılamanın durdurulması ya da ertelenmesi de caiz değildir;",
              "modernEn": "Once hearings or preliminary inquiries have begun, they may not be suspended or adjourned;",
              "bbox": [
                0.21,
                0.47,
                0.69,
                0.045
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-78-4",
              "original": "مكر كه مدعی دعوادن كف ید ایتمش اوله",
              "translit": "meğer ki müdde‘î da‘vâdan keff-i yed etmiş ola.",
              "modernTr": "meğerki davacı davasından vazgeçmiş olsun.",
              "modernEn": "unless the plaintiff withdraws the suit.",
              "bbox": [
                0.45,
                0.505,
                0.26,
                0.032
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-78-5",
              "original": "مع هذا جزایه متعلق دعاویده حكومته عائد اولان حقوق نظاماً وجهله ینه اجرا اولنور",
              "translit": "Ma‘a-hâzâ cezâya müte‘allik de‘âvîde hükûmete ‘âid olan hukûk nizâmı vechile yine icrâ olunur.",
              "modernTr": "Bununla birlikte ceza davalarında kamuya (devlete) ait haklar kanun gereğince yine yürütülür.",
              "modernEn": "Nevertheless, in criminal cases the public rights of the State shall still be prosecuted by law.",
              "bbox": [
                0.53,
                0.54,
                0.38,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "78. Madde (Nihai Md. 84) — Yargılamadan Kaçınma ve Durdurma Yasağı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m79",
          "label": "79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar",
          "labelEn": "Article 79 (Final Art. 85) — Competent Courts & Suits Involving the State",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.19,
            0.574,
            0.73,
            0.089
          ],
          "tokens": [
            {
              "id": "ke-79-1",
              "original": "یتمش طقوزنجی ماده",
              "translit": "Yetmiş dokuzuncu madde:",
              "modernTr": "79. Madde:",
              "modernEn": "Article 79:",
              "bbox": [
                0.79,
                0.59,
                0.12,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-79-2",
              "original": "هر دعوی عائد اولدیغی محكمه ده رؤیت اولنور",
              "translit": "Her da‘vâ ‘âid olduğu mahkemede rü’yet olunur.",
              "modernTr": "Her dava, ait olduğu yetkili mahkemede görülür.",
              "modernEn": "Every lawsuit is heard before the court to which it pertains.",
              "bbox": [
                0.5,
                0.585,
                0.26,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-79-3",
              "original": "اشخاص ایله حكومت بیننده كی دعوالر دخی محاكم عمومیه یه عائددر",
              "translit": "Eşhâs ile hükûmet beynindeki da‘vâlar dahi mehâkim-i ‘umûmiyyeye ‘âiddir.",
              "modernTr": "Kişiler ile devlet (hükûmet) arasındaki davalar da genel mahkemelere aittir.",
              "modernEn": "Suits between private persons and the Government also belong to the ordinary courts.",
              "bbox": [
                0.2,
                0.58,
                0.29,
                0.045
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "79. Madde (Nihai Md. 85) — Yetkili Mahkeme ve Devlet Aleyhine Davalar — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m80",
          "label": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
          "labelEn": "Article 80 (Final Art. 86) — Independence of the Courts",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.49,
            0.665,
            0.43,
            0.05
          ],
          "tokens": [
            {
              "id": "ke-80-1",
              "original": "سكساننجی ماده",
              "translit": "Sekseninci madde:",
              "modernTr": "80. Madde:",
              "modernEn": "Article 80:",
              "bbox": [
                0.81,
                0.68,
                0.09,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-80-2",
              "original": "محكمه لر",
              "translit": "Mahkemeler",
              "modernTr": "Mahkemeler",
              "modernEn": "The courts",
              "bbox": [
                0.72,
                0.675,
                0.08,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-80-3",
              "original": "هر درلو",
              "translit": "her türlü",
              "modernTr": "her türlü",
              "modernEn": "from all manner of",
              "bbox": [
                0.66,
                0.67,
                0.06,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-80-4",
              "original": "مداخله دن",
              "translit": "müdâhaleden",
              "modernTr": "müdahaleden",
              "modernEn": "interference",
              "bbox": [
                0.59,
                0.665,
                0.07,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-80-5",
              "original": "آزاده در",
              "translit": "âzâdedir.",
              "modernTr": "bağımsızdır.",
              "modernEn": "are free and independent.",
              "note": "Türk anayasa tarihinin en veciz yargı bağımsızlığı hükmü (1876 Kanun-ı Esasi, Md. 86).",
              "bbox": [
                0.52,
                0.66,
                0.07,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "80. Madde (Nihai Md. 86) — Mahkemelerin Tam Bağımsızlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m81",
          "label": "81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler",
          "labelEn": "Article 81 (Final Art. 87) — Sharia & Nizamiye Courts",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.24,
            0.718,
            0.68,
            0.049
          ],
          "tokens": [
            {
              "id": "ke-81-1",
              "original": "سكسان برنجی ماده",
              "translit": "Seksen birinci madde:",
              "modernTr": "81. Madde:",
              "modernEn": "Article 81:",
              "bbox": [
                0.8,
                0.74,
                0.11,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-81-2",
              "original": "دعاوی شرعیه محاكم شرعیه ده",
              "translit": "De‘âvî-i şer‘iyye mehâkim-i şer‘iyyede,",
              "modernTr": "Şer‘î davalar şer‘iye mahkemelerinde,",
              "modernEn": "Sharia cases in Sharia courts,",
              "bbox": [
                0.56,
                0.73,
                0.22,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-81-3",
              "original": "و دعاوی نظامیه محاكم نظامیه ده رؤیت اولنور",
              "translit": "ve de‘âvî-i nizâmiyye mehâkim-i nizâmiyyede rü’yet olunur.",
              "modernTr": "nizâmî davalar ise nizâmiye mahkemelerinde görülür.",
              "modernEn": "and civil cases in Nizamiye courts.",
              "bbox": [
                0.27,
                0.72,
                0.28,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "81. Madde (Nihai Md. 87) — Şer‘î ve Nizâmî Mahkemeler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m82",
          "label": "82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri",
          "labelEn": "Article 82 (Final Art. 88) — Court Organization & Jurisdiction",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.19,
            0.769,
            0.73,
            0.059
          ],
          "tokens": [
            {
              "id": "ke-82-1",
              "original": "سكسان ایكنجی ماده",
              "translit": "Seksen ikinci madde:",
              "modernTr": "82. Madde:",
              "modernEn": "Article 82:",
              "bbox": [
                0.8,
                0.78,
                0.12,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-82-2",
              "original": "محكمه لرك صنوف و وظائف و صلاحیتنك درجات و تقسیماتی",
              "translit": "Mahkemelerin sunûf u vezâif ü salâhiyyetinin derecât ve taksîmâtı",
              "modernTr": "Mahkemelerin sınıfları, görev ve yetki dereceleri ile iş bölümü",
              "modernEn": "The classes, duties, jurisdictions, and divisions of courts",
              "bbox": [
                0.42,
                0.77,
                0.35,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-82-3",
              "original": "و حكامك توظیفی قوانینه مستنددر",
              "translit": "ve hükkâmın tavzîfi kavânîne müsteniddir.",
              "modernTr": "ve hâkimlerin atanma esasları kanunlara dayanır.",
              "modernEn": "and the appointment of judges rest upon the laws.",
              "bbox": [
                0.19,
                0.765,
                0.23,
                0.04
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "82. Madde (Nihai Md. 88) — Mahkemelerin Teşkilatı ve Yetkileri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-m83",
          "label": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
          "labelEn": "Article 83 (Final Art. 89) — Prohibition of Extraordinary Tribunals & Arbitration",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.19,
            0.832,
            0.73,
            0.112
          ],
          "tokens": [
            {
              "id": "ke-83-1",
              "original": "سكسان اوچنجی ماده",
              "translit": "Seksen üçüncü madde:",
              "modernTr": "83. Madde:",
              "modernEn": "Article 83:",
              "bbox": [
                0.79,
                0.86,
                0.12,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-83-2",
              "original": "هر نه نام ایله اولور ایسه اولسون بعض مواد مخصوصه یی رؤیت و حكم ایتمك ایچون",
              "translit": "Her ne nâm ile olur ise olsun, ba‘zı mevâdd-ı mahsûsayı rü’yet ve hükm etmek için",
              "modernTr": "Her ne ad altında olursa olsun, belirli bazı konuları görüp hükme bağlamak için",
              "modernEn": "Under whatever name, to try and adjudicate particular matters,",
              "bbox": [
                0.32,
                0.85,
                0.45,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-83-3",
              "original": "محاكم معینه خارجنده فوق العاده بر محكمه و یاخود حكم ویرمك صلاحیتنی حائز قومیسیون",
              "translit": "mehâkim-i mu‘ayyene hâricinde fevkalâde bir mahkeme veyâhud hükm vermek salâhiyyetini hâiz komisyon",
              "modernTr": "olağan mahkemeler dışında olağanüstü bir mahkeme yahut hüküm verme yetkisine sahip bir komisyon",
              "modernEn": "an extraordinary court or commission vested with judicial power outside regular courts",
              "bbox": [
                0.43,
                0.885,
                0.48,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-83-4",
              "original": "تشكیلی قطعاً جائز دكلدر",
              "translit": "teşkîli kat‘an câiz değildir.",
              "modernTr": "kurulması kesinlikle yasaktır.",
              "modernEn": "is strictly prohibited.",
              "note": "Doğal hâkim güvencesinin Osmanlı anayasasındaki açık ifadesi.",
              "bbox": [
                0.24,
                0.88,
                0.19,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-83-5",
              "original": "فقط قانوناً معین اولدیغی وجهله تعیین مولی و تحكیم جائزدر",
              "translit": "Fakat kânûnen mu‘ayyen olduğu vechile ta‘yîn-i müvellâ ve tahkîm câizdir.",
              "modernTr": "Ancak kanunen belirlendiği şekilde özel yetkili yargıç tayini ve tahkim (hakemlik) caizdir.",
              "modernEn": "However, appointment of an arbiter or special judge as defined by law is permitted.",
              "bbox": [
                0.55,
                0.915,
                0.36,
                0.035
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · 83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "83. Madde (Nihai Md. 89) — Olağanüstü Mahkeme Yasağı ve Tahkim — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ke-hasiye",
          "label": "Kenar ve Alt Şerhler (Komisyon / Namık Kemal Notları)",
          "labelEn": "Marginal & Bottom Draft Annotations (Commission / Namık Kemal)",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "ke-hasiye-sol",
              "original": "حاشیه (کنار شرحی)",
              "translit": "Sol Kenar Komisyon Şerhi",
              "modernTr": "Anayasa taslağı sol kenarına düşülen el yazısı düzeltme ve müzakere şerhi (yargı yetkisi maddeleri üzerine)",
              "modernEn": "Handwritten marginal amendment note drafted by the constitutional committee",
              "bbox": [
                0.08,
                0.5,
                0.105,
                0.33
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · Kenar ve Alt Şerhler (Komisyon / Namık Kemal Notları)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "Kenar ve Alt Şerhler (Komisyon / Namık Kemal Notları) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ke-hasiye-alt",
              "original": "تعیین مولی و تحكیم قانوناً معین اولدیغندن...",
              "translit": "Alt Derkenar Şerhi (Md. 83 / Tahkim Açıklaması)",
              "modernTr": "83. maddedeki \"tayin-i müvellâ ve tahkim\" ibaresinin kanuni çerçevesini açıklayan derkenar notu",
              "modernEn": "Bottom explanatory gloss clarifying the legal scope of arbitration in Article 83",
              "bbox": [
                0.28,
                0.946,
                0.27,
                0.04
              ],
              "basis": "official-text",
              "sourceRef": "Düstur, I. Tertip, Cilt 4, Matbaa-i Âmire, İstanbul (s. 4–20) — 7 Zilhicce 1293 / 23 Aralık 1876 Kānûn-ı Esâsî Resmî Metni · Kenar ve Alt Şerhler (Komisyon / Namık Kemal Notları)",
              "sourceUrl": "https://islamansiklopedisi.org.tr/kanun-i-esasi",
              "spatialNote": "Kenar ve Alt Şerhler (Komisyon / Namık Kemal Notları) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-010",
      "databaseId": "db-firmans",
      "referenceCode": "MSR.1908.01",
      "title": "II. Meşrutiyet’in İlanı — Hürriyet, Müsavat, Uhuvvet, Adalet Taşbaskısı",
      "titleEn": "Proclamation of the Second Constitutional Era Lithograph (1908)",
      "originalTitle": "Hürriyet, Adalet, Müsavat, Uhuvvet — 10 Temmuz 1324",
      "year": 1908,
      "dateDisplay": "Temmuz 1908",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Taşbaskı Afiş",
      "documentTypeEn": "Political Lithograph",
      "creator": "Osmanlı Matbaası",
      "medium": "Renkli taşbaskı (litografi)",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Meşrutiyet Dönemi Görsel Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "1908 Jön Türk Devrimi ve Kanun-ı Esasi’nin yeniden yürürlüğe girmesi üzerine basılan; dönemin siyasal sembolizmini ve çok dilli kamusal coşkusunu yansıtan renkli taşbaskı.",
      "summaryEn": "Color lithograph celebrating the 1908 restoration of the Ottoman Constitution with the motto Liberty, Equality, Fraternity, Justice.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_%281908%29.jpg/960px-II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_%281908%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8b/II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_%281908%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1091,
      "imageHeight": 821,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
      "tags": [
        "II. Meşrutiyet",
        "1908",
        "Siyasal İkonografi",
        "Litografi"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "1908 II. Meşrutiyet Taşbaskı Litografisi (Atina Baskısı) — Üç Dilli Birebir Okuma",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "1908 II. Meşrutiyet taşbaskı afişindeki Osmanlı Türkçesi, Yunanca ve Fransızca tüm ibareler doğrudan birincil litografi tıpkıbasımından okunmuş, iğne ve şerit konumları ilgili yazıtların tam koordinatlarına bağlanmıştır.",
        "methodologyEn": "All Ottoman Turkish, Greek, and French legends were transcribed directly from the 1908 lithograph facsimile with coordinates bound directly to each inscription.",
        "references": [
          {
            "citation": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908)",
            "section": "Üç dilli şiar, anayasa kitabesi ve alt biyografik şerit",
            "kind": "primary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "mes-ribbon",
          "label": "Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca)",
          "labelEn": "Angel Banner — Constitutional Motto (Ottoman & Greek)",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.51,
            0.12,
            0.15,
            0.09
          ],
          "tokens": [
            {
              "id": "mes-r1",
              "original": "حریت",
              "translit": "Hürriyet ·",
              "modernTr": "Özgürlük,",
              "modernEn": "Liberty,",
              "note": "Rumca karşılığı: ΕΛΕΥΘΕΡΙΑ (Eleftheria).",
              "bbox": [
                0.6,
                0.16,
                0.05,
                0.05
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-r2",
              "original": "مساوات",
              "translit": "Müsâvât ·",
              "modernTr": "Eşitlik ve",
              "modernEn": "Equality,",
              "note": "Rumca karşılığı: ΙΣΟΤΗΣ (Isotis).",
              "bbox": [
                0.56,
                0.14,
                0.05,
                0.06
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-r3",
              "original": "اخوت",
              "translit": "Uhuvvet",
              "modernTr": "Kardeşlik",
              "modernEn": "Fraternity",
              "note": "Rumca karşılığı: ΑΔΕΛΦΟΤΗΣ (Adelfotis). 1908 Devrimi’nin üçlü şiarı.",
              "bbox": [
                0.51,
                0.12,
                0.05,
                0.06
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Melek Şeridi — Meşrutiyet Şiarı (Osmanlıca & Rumca) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "mes-stone",
          "label": "Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli)",
          "labelEn": "Lower-Left Marble Tablet — Long Live the Constitution",
          "dir": "ltr",
          "layout": "labels",
          "bbox": [
            0.04,
            0.76,
            0.16,
            0.1
          ],
          "tokens": [
            {
              "id": "mes-st1",
              "original": "یاشاسون قانون اساسی",
              "translit": "Yaşasın Kânûn-ı Esâsî",
              "modernTr": "Yaşasın Anayasa! (Osmanlı Türkçesi)",
              "modernEn": "Long Live the Constitution! (Ottoman Turkish)",
              "bbox": [
                0.06,
                0.76,
                0.11,
                0.035
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-st2",
              "original": "ΖΗΤΩ ΤΟ ΣΥΝΤΑΓΜΑ",
              "translit": "Zito to Syntagma",
              "modernTr": "Yaşasın Anayasa! (Yunanca)",
              "modernEn": "Long Live the Constitution! (Greek)",
              "bbox": [
                0.06,
                0.785,
                0.12,
                0.035
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-st3",
              "original": "VIVE LA CONSTITUTION",
              "translit": "Vive la Constitution",
              "modernTr": "Yaşasın Anayasa! (Fransızca)",
              "modernEn": "Long Live the Constitution! (French)",
              "bbox": [
                0.07,
                0.81,
                0.13,
                0.04
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Sol Alt Mermer Yazıt — Yaşasın Kanun-ı Esasi (Üç Dilli) — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "mes-captions",
          "label": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
          "labelEn": "Bottom Legend — Constitutional Figures & Title",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "mes-grtitle",
              "original": "Η ΑΝΑΓΕΝΝΗΣΙΣ ΤΗΣ ΟΘΩΜΑΝΙΚΗΣ ΑΥΤΟΚΡΑΤΟΡΙΑΣ",
              "translit": "I Anagennisis tis Othomanikis Aftokratorias",
              "modernTr": "Osmanlı İmparatorluğu’nun Yeniden Doğuşu",
              "modernEn": "The Rebirth of the Ottoman Empire",
              "bbox": [
                0.02,
                0.97,
                0.3,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-midhat",
              "original": "مدحت",
              "translit": "Midhat [Paşa]",
              "modernTr": "Midhat Paşa (1876 Kanun-ı Esasi’nin mimarı)",
              "modernEn": "Midhat Pasha",
              "bbox": [
                0.35,
                0.96,
                0.05,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-sabahaddin",
              "original": "صباح الدین",
              "translit": "Sabâhaddin [Prens]",
              "modernTr": "Prens Sabahaddin (Adem-i Merkeziyetçi Meşrutiyet öncüsü)",
              "modernEn": "Prince Sabahaddin",
              "bbox": [
                0.41,
                0.96,
                0.06,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-fuad",
              "original": "فؤاد",
              "translit": "Fuad [Paşa]",
              "modernTr": "Keçecizâde Fuad Paşa",
              "modernEn": "Fuad Pasha",
              "bbox": [
                0.48,
                0.96,
                0.04,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-lit",
              "original": "ΛΙΘ. ΤΗΣ Β. ΑΥΛΗΣ ΕΥΑΓΓΕΛΑΤΟΥ ΑΘΗΝΑΙ",
              "translit": "Lith. tis V. Avlis Evaggelatou, Athinai",
              "modernTr": "Kraliyet Sarayı Evaggelatos Taşbaskı Matbaası, Atina",
              "modernEn": "Royal Court Lithography of Evaggelatos, Athens",
              "bbox": [
                0.46,
                0.94,
                0.08,
                0.025
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-kemal",
              "original": "كمال",
              "translit": "[Namık] Kemâl",
              "modernTr": "Vatan Şairi Namık Kemal",
              "modernEn": "Namık Kemal",
              "bbox": [
                0.57,
                0.96,
                0.05,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-niyazi",
              "original": "نیازی",
              "translit": "Niyâzî [Bey]",
              "modernTr": "Resneli Niyazi Bey (zincirleri kıran Hürriyet Kahramanı)",
              "modernEn": "Resneli Niyazi Bey",
              "bbox": [
                0.7,
                0.96,
                0.05,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "mes-enver",
              "original": "انور",
              "translit": "Enver [Bey]",
              "modernTr": "Enver Bey (Hürriyet Kahramanı)",
              "modernEn": "Enver Bey",
              "bbox": [
                0.84,
                0.96,
                0.05,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "II. Meşrutiyet Taşbaskı Litografisi (Evaggelatos Matbaası, Atina, 1908) · Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Me%C5%9Frutiyet%27in_%C4%B0lan%C4%B1_(1908).jpg",
              "spatialNote": "Alt Şerit — Meşrutiyet Önderleri ve Afiş Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-035",
      "databaseId": "db-press",
      "referenceCode": "HKM.1920.001",
      "title": "Hâkimiyet-i Milliye Gazetesi İlk Başlık ve Künye Düzeni (1920)",
      "titleEn": "Hakimiyet-i Milliye Newspaper Original Masthead (1920)",
      "originalTitle": "Hâkimiyet-i Milliye — Ankara, 10 Ocak 1920",
      "year": 1920,
      "dateDisplay": "10 Ocak 1920",
      "location": "Ankara",
      "region": "İç Anadolu",
      "documentType": "Gazete Başlığı",
      "documentTypeEn": "Newspaper Masthead",
      "creator": "Hâkimiyet-i Milliye Matbaası",
      "medium": "Taşra matbaa baskısı",
      "language": "Osmanlı Türkçesi",
      "repository": "Millî Mücadele Basın Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Millî Mücadele döneminde Ankara’da yayımlanmaya başlayan Hâkimiyet-i Milliye gazetesinin ilk özgün kaligrafik başlığı.",
      "summaryEn": "Original calligraphic masthead of Hakimiyet-i Milliye, founded in Ankara in January 1920 as the voice of the Turkish National Movement.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/H%C3%A2kimiyet-i_Milliye.jpg/960px-H%C3%A2kimiyet-i_Milliye.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/H%C3%A2kimiyet-i_Milliye.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1083,
      "imageHeight": 541,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:H%C3%A2kimiyet-i_Milliye.jpg",
      "tags": [
        "Hâkimiyet-i Milliye",
        "Ankara",
        "Millî Mücadele",
        "Basın Tarihi"
      ],
      "originCoords": {
        "lat": 39.9334,
        "lng": 32.8597,
        "place": "Ankara",
        "placeEn": "Ankara"
      },
      "currentCoords": {
        "lat": 39.9334,
        "lng": 32.8597,
        "place": "Ankara",
        "placeEn": "Ankara"
      },
      "transcriptSource": "Hâkimiyet-i Milliye Gazetesi Özgün Celi Sülüs Başlık Klişesi (Ankara, 10 Ocak 1920)",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "10 Ocak 1920’de Ankara’da yayımlanmaya başlayan Hâkimiyet-i Milliye gazetesinin özgün celî sülüs başlık klişesinden doğrudan okunmuştur.",
        "methodologyEn": "Transcribed directly from the original 1920 Jali Thuluth masthead cliché of Hâkimiyet-i Milliye (Ankara).",
        "references": [
          {
            "citation": "Hâkimiyet-i Milliye Gazetesi Başlık Klişesi, Ankara (10 Ocak 1920)",
            "section": "Özgün celî sülüs logo istifi",
            "kind": "primary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "hm-logo",
          "label": "Gazete Başlığı — Celi Sülüs İstif",
          "labelEn": "Newspaper Masthead — Jali Thuluth Calligraphy",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.02,
            0.05,
            0.96,
            0.88
          ],
          "modernOrder": [
            "hm-2",
            "hm-1"
          ],
          "tokens": [
            {
              "id": "hm-1",
              "original": "حاكمیت",
              "translit": "Hâkimiyyet-i",
              "modernTr": "Egemenlik",
              "modernEn": "Sovereignty",
              "note": "10 Ocak 1920’de Mustafa Kemal Paşa’nın öncülüğünde Ankara’da çıkarılan Millî Mücadele’nin yarı resmî yayın organının ilk kelimesi.",
              "bbox": [
                0.47,
                0.05,
                0.51,
                0.88
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Hâkimiyet-i Milliye Gazetesi Başlık Klişesi, Ankara (10 Ocak 1920) · Gazete Başlığı — Celi Sülüs İstif",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:H%C3%A2kimiyet-i_Milliye.jpg",
              "spatialNote": "Gazete Başlığı — Celi Sülüs İstif — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "hm-2",
              "original": "ملیه",
              "translit": "Milliyye",
              "modernTr": "Millî",
              "modernEn": "National",
              "note": "\"Hâkimiyet bilâ kayd u şart milletindir\" ilkesinin basındaki sembolü; 1934’te \"Ulus\" adını almıştır.",
              "bbox": [
                0.02,
                0.05,
                0.45,
                0.88
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Hâkimiyet-i Milliye Gazetesi Başlık Klişesi, Ankara (10 Ocak 1920) · Gazete Başlığı — Celi Sülüs İstif",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:H%C3%A2kimiyet-i_Milliye.jpg",
              "spatialNote": "Gazete Başlığı — Celi Sülüs İstif — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-039",
      "databaseId": "db-press",
      "referenceCode": "SVF.1928.1101",
      "title": "Servet-i Fünun — Cumhuriyetin 5. Yılı ve Harf İnkılabı Günü Özel Kapağı (1 Kasım 1928)",
      "titleEn": "Servet-i Fünun — 5th Anniversary of the Republic & Alphabet Reform Day (1 Nov 1928)",
      "originalTitle": "Servet-i Fünûn — 1 Teşrinisani 1928 (Harf İnkılabı Günü)",
      "year": 1928,
      "dateDisplay": "1 Kasım 1928",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Süreli Yayın",
      "documentTypeEn": "Illustrated Magazine",
      "creator": "Ahmed İhsan Matbaası",
      "medium": "Yüksek çözünürlüklü kapak taraması (2579 × 3627 px)",
      "language": "Osmanlı Türkçesi / Yeni Türk Alfabesi Geçiş Dönemi",
      "repository": "Erken Cumhuriyet Süreli Yayınlar Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Yeni Türk Harfleri Kanunu’nun TBMM’de kabul edildiği 1 Kasım 1928 tarihinde yayımlanan ve Cumhuriyet’in 5. yıl kutlamalarını taşıyan tarihsel dönüm noktası nüshası.",
      "summaryEn": "Published on the exact day the Turkish Alphabet Reform Law was enacted (1 November 1928), marking the transition from Ottoman to Latin script.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg/960px-1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 2579,
      "imageHeight": 3627,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
      "tags": [
        "Harf İnkılabı",
        "1928",
        "Cumhuriyet Bayramı",
        "Servet-i Fünun"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, 1 Teşrinisani 1928 Perşembe (Yeni Türk Harfleri Kanunu’nun kabul edildiği gün)",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "1 Teşrinisani (Kasım) 1928 tarihli Servet-i Fünûn dergisi kapağındaki Osmanlıca ve Yeni Türk Alfabesi çift yazılı künye ile fotoğraf altı yazıları 2.579 × 3.627 px birincil taramadan birebir okunmuştur.",
        "methodologyEn": "Transcribed verbatim from the 2,579 × 3,627 px primary scan of Servet-i Fünun (1 November 1928), documenting the dual-script Alphabet Reform transition.",
        "references": [
          {
            "citation": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe)",
            "section": "Ön kapak künyesi ve çift alfabeli Cumhuriyet Bayramı fotoğraf altları",
            "kind": "primary"
          },
          {
            "citation": "1353 Sayılı Türk Harflerinin Kabul ve Tatbiki Hakkında Kanun (1 Kasım 1928)",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "sf-header",
          "label": "Üst Künye ve Logo",
          "labelEn": "Masthead & Publication Metadata",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "sf-logo",
              "original": "ثروت فنون",
              "translit": "Servet-i Fünûn",
              "modernTr": "Fenlerin Zenginliği (Dergi Başlığı)",
              "modernEn": "Servet-i Fünun (\"Wealth of Sciences\")",
              "bbox": [
                0.28,
                0.03,
                0.49,
                0.15
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-date",
              "original": "1 تشرین ثانی 1928 پنجشنبه",
              "translit": "1 Teşrînisânî 1928 Perşembe",
              "modernTr": "1 Kasım 1928 Perşembe",
              "modernEn": "Thursday, 1 November 1928",
              "note": "TBMM’de 1353 sayılı Türk Harflerinin Kabul ve Tatbiki Hakkında Kanun’un kabul edildiği tarihî gün.",
              "bbox": [
                0.09,
                0.02,
                0.18,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-vol",
              "original": "64 نجی جلد · احمد احسان مطبعه سی",
              "translit": "64’üncü cild · Ahmed İhsan Matbaası",
              "modernTr": "64. Cilt · Ahmet İhsan Matbaası",
              "modernEn": "Vol. 64 · Ahmed İhsan Printing House",
              "bbox": [
                0.1,
                0.05,
                0.17,
                0.08
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-num",
              "original": "نومرو : 207 — 1681 · اوتوز آلتنجی سنه",
              "translit": "Numro: 207–1681 · Otuz altıncı sene",
              "modernTr": "Sayı: 207–1681 · 36. Yayın Yılı",
              "modernEn": "Issue 207–1681 · 36th Year",
              "bbox": [
                0.79,
                0.02,
                0.16,
                0.05
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-owner",
              "original": "صاحب امتیاز : احمد احسان",
              "translit": "Sâhib-i imtiyâz: Ahmed İhsan",
              "modernTr": "İmtiyaz Sahibi: Ahmet İhsan [Tokgöz]",
              "modernEn": "Publisher: Ahmed İhsan Tokgöz",
              "bbox": [
                0.77,
                0.09,
                0.2,
                0.035
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-tel",
              "original": "تله فون : استانبول 1402 - 1403",
              "translit": "Telefon: İstanbul 1402–1403",
              "modernTr": "İdarehane Telefonu: İstanbul 1402–1403",
              "modernEn": "Telephone: Istanbul 1402–1403",
              "bbox": [
                0.09,
                0.13,
                0.17,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-telg",
              "original": "تله غراف : استانبول - ثروت فنون",
              "translit": "Telgraf: İstanbul – Servet-i Fünûn",
              "modernTr": "Telgraf Adresi: İstanbul – Servet-i Fünun",
              "modernEn": "Telegraph: Istanbul – Servet-i Fünun",
              "bbox": [
                0.78,
                0.14,
                0.17,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Üst Künye ve Logo",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Üst Künye ve Logo — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "sf-bilingual",
          "label": "Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin",
          "labelEn": "Bottom Caption — Transitional Dual-Script Text",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "sf-photo-cred",
              "original": "[ خصوصی فطوغرافیمزدن ]",
              "translit": "[Husûsî fotoğrafımızdan]",
              "modernTr": "[Özel fotoğrafçımızdan]",
              "modernEn": "[From our staff photographer]",
              "bbox": [
                0.13,
                0.88,
                0.14,
                0.025
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-lat",
              "original": "Cümhuriyet Bayramı : Istanbulda tezahürat",
              "translit": "Cümhuriyet Bayramı: İstanbul’da tezahürat",
              "modernTr": "Cumhuriyet Bayramı: İstanbul’da kutlamalar (Yeni Türk Alfabesi)",
              "modernEn": "Republic Day: Celebrations in Istanbul",
              "note": "Harf İnkılabı’na geçiş sürecinde Yeni Türk Alfabesi ile basılmış başlık satırı.",
              "bbox": [
                0.33,
                0.895,
                0.39,
                0.024
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-ott-sub",
              "original": "جمهوریت ییل دونومی مراسمی :",
              "translit": "Cumhûriyyet yıldönümü merâsimi:",
              "modernTr": "Cumhuriyet’in 5. yıldönümü töreni:",
              "modernEn": "Republic anniversary ceremony:",
              "bbox": [
                0.4,
                0.92,
                0.23,
                0.022
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sf-ott-desc",
              "original": "اك یوقارده : كچید رسمنه انتظار ایدن اركان حكومت . — اورته ده : دارالفنون قپوسی اوكنده تظاهرات . — آشاغیده حوض اطرافنده خلق",
              "translit": "En yukarda: Geçid resmine intizâr eden erkân-ı hükûmet. — Ortada: Dârülfünûn kapısı önünde tezâhürat. — Aşağıda: Havuz etrâfında halk.",
              "modernTr": "En üstte: Geçit törenini bekleyen devlet erkânı. Ortada: Dârülfünûn (İstanbul Üniversitesi) kapısı önünde kutlamalar. Altta: Beyazıt Havuzu çevresinde halk.",
              "modernEn": "Top: Officials awaiting the parade. Middle: Crowd before Darülfünun gate. Bottom: Citizens around Beyazıt pool.",
              "bbox": [
                0.08,
                0.94,
                0.84,
                0.03
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Servet-i Fünûn, Cilt 64, Sayı 1681–207, Ahmed İhsan Matbaası, İstanbul (1 Teşrinisani 1928 Perşembe) · Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:1928_11_01_Serveti_Funun_Cumhuriyet_Bayrami.jpg",
              "spatialNote": "Alt Fotoğraf Altı — Geçiş Dönemi Çift Alfabeli Metin — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-042",
      "databaseId": "db-economy",
      "referenceCode": "BOS.1863.200K",
      "title": "Bank-ı Osmânî-i Şâhâne 200 Kuruşluk İlk Dönem Banknotu (1863)",
      "titleEn": "Imperial Ottoman Bank 200 Piastre Banknote (1863)",
      "originalTitle": "Bank-ı Osmânî-i Şâhâne — İki Yüz Kuruş (1863)",
      "year": 1863,
      "dateDisplay": "1863",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Banknot",
      "documentTypeEn": "Banknote",
      "creator": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank)",
      "medium": "Güvenlik kâğıdı üzerine çelik gravür baskı (2006 × 1409 px)",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Osmanlı Maliye Tarihi Koleksiyonu",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Osmanlı Bankası’nın devlet bankası imtiyazını aldığı 1863 yılında ihraç edilen, Osmanlı Türkçesi ve Fransızca iki dilli güvenlik nakışlı 200 kuruşluk erken dönem kâğıt para.",
      "summaryEn": "Early bilingual (Ottoman Turkish & French) 200-piastre banknote issued in 1863 upon the founding of the Imperial Ottoman Bank.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/200_piastre_banknote_%281863%29.jpg/960px-200_piastre_banknote_%281863%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e1/200_piastre_banknote_%281863%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 2006,
      "imageHeight": 1409,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
      "tags": [
        "Osmanlı Bankası",
        "Para Tarihi",
        "1863",
        "Maliye"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), Zilhicce 1279 / Mayıs 1863 — 200 Kuruşluk İlk Emisyon",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Zilhicce 1279 (1863) tarihli Bank-ı Osmânî-i Şâhâne 200 kuruşluk ilk emisyon banknotu üzerindeki Osmanlıca ve Fransızca tüm ibareler birincil taramadan birebir okunmuş ve Edhem Eldem’in Osmanlı Bankası banknotları literatürüyle doğrulanmıştır.",
        "methodologyEn": "Transcribed verbatim from the 1863 (1279 AH) Imperial Ottoman Bank 200-piastre first-issue banknote and cross-verified with Edhem Eldem’s monetary history scholarship.",
        "references": [
          {
            "citation": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790)",
            "section": "Ön yüz: Sultan Abdülaziz tuğrası, ödeme taahhüdü ve iki dilli şube ibaresi",
            "kind": "primary"
          },
          {
            "citation": "Edhem Eldem, Osmanlı Bankası Banknotları / A History of the Ottoman Bank, Osmanlı Bankası Arşiv ve Araştırma Merkezi, İstanbul (1998–1999)",
            "section": "1863 ilk tertip 200 kuruşluk konvertibl banknot emisyonu",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "ob-header",
          "label": "Tuğra, Seri Numaraları ve Banka Başlığı",
          "labelEn": "Imperial Tughra, Serial Numbers & Bank Title",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "ob-tughra",
              "original": "عبدالعزیز خان بن محمود المظفر دائماً",
              "translit": "Sultan Abdülaziz Tuğrası",
              "modernTr": "Sultan Abdülaziz’in (1861–1876) resmî padişah tuğrası",
              "modernEn": "Imperial Tughra of Sultan Abdülaziz",
              "bbox": [
                0.44,
                0.015,
                0.12,
                0.12
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-serial",
              "original": "Nº 007790",
              "translit": "Seri No: 007790",
              "modernTr": "Banknot seri numarası: 007790 (üst sol ve sağ kartuş)",
              "modernEn": "Banknote serial number 007790",
              "bbox": [
                0.16,
                0.015,
                0.18,
                0.065
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-1",
              "original": "دولت علیه عثمانیه بانقه سی",
              "translit": "Devlet-i Aliyye-i Osmâniyye Bankası",
              "modernTr": "Osmanlı Devleti Bankası (Bank-ı Osmânî-i Şâhâne)",
              "modernEn": "Imperial Ottoman Bank",
              "bbox": [
                0.31,
                0.16,
                0.38,
                0.11
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-2",
              "original": "قسطنطینیه فی ١٢٧٩ ذی الحجه",
              "translit": "Kostantıniyye fî 1279 Zi’l-hicce",
              "modernTr": "İstanbul, Zilhicce 1279 (Mayıs–Haziran 1863)",
              "modernEn": "Constantinople, Dhu al-Hijjah 1279 AH (1863)",
              "bbox": [
                0.35,
                0.31,
                0.3,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-med-l",
              "original": "Ps 200",
              "translit": "200 Piastres (Kuruş)",
              "modernTr": "Sol madalyon: 200 Kuruş (Fransızca kısaltma)",
              "modernEn": "Left medallion: 200 Piastres",
              "bbox": [
                0.12,
                0.37,
                0.19,
                0.25
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-med-r",
              "original": "٢٠٠",
              "translit": "200 (Osmanlı Rakamı)",
              "modernTr": "Sağ madalyon: 200 Kuruş",
              "modernEn": "Right medallion: 200 in Ottoman numerals",
              "bbox": [
                0.69,
                0.37,
                0.19,
                0.25
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Tuğra, Seri Numaraları ve Banka Başlığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Tuğra, Seri Numaraları ve Banka Başlığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ob-clause",
          "label": "Ödeme Taahhüdü ve Nominal Değer",
          "labelEn": "Redemption Clause & Denomination",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.32,
            0.37,
            0.37,
            0.23
          ],
          "tokens": [
            {
              "id": "ob-3",
              "original": "اشبو ورقه ابراز اولندقده بدلی آلتون یاخود كموش اوله رق",
              "translit": "İşbu varaka ibrâz olundukda bedeli altın yâhud gümüş olarak",
              "modernTr": "Bu kâğıt para ibraz edildiğinde, karşılığı altın veya gümüş olarak",
              "modernEn": "Upon presentation of this note, its value in gold or silver",
              "bbox": [
                0.32,
                0.37,
                0.37,
                0.07
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Ödeme Taahhüdü ve Nominal Değer",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Ödeme Taahhüdü ve Nominal Değer — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-4",
              "original": "نقداً تأدیه اولنه جقدر",
              "translit": "nakden te’diye olunacaktır:",
              "modernTr": "peşin (nakit) ödenecektir:",
              "modernEn": "shall be paid in cash:",
              "note": "Altın/gümüş standardına bağlı konvertibl kağıt para taahhüdü.",
              "bbox": [
                0.4,
                0.44,
                0.21,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Ödeme Taahhüdü ve Nominal Değer",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Ödeme Taahhüdü ve Nominal Değer — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-5",
              "original": "ایكی یوز غروش",
              "translit": "İki yüz guruş.",
              "modernTr": "İki yüz kuruş (2 Osmanlı Lirası).",
              "modernEn": "Two hundred piastres.",
              "bbox": [
                0.39,
                0.5,
                0.23,
                0.1
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · Ödeme Taahhüdü ve Nominal Değer",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "Ödeme Taahhüdü ve Nominal Değer — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "ob-sign",
          "label": "İmzalar ve İki Dilli Alt İbareler",
          "labelEn": "Signatures & Bilingual Bottom Clauses",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "ob-6",
              "original": "صندوق امینی",
              "translit": "Sandık Emîni",
              "modernTr": "Baş Veznedar (Sandık Emini)",
              "modernEn": "Chief Cashier",
              "bbox": [
                0.27,
                0.58,
                0.12,
                0.07
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · İmzalar ve İki Dilli Alt İbareler",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "İmzalar ve İki Dilli Alt İbareler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-7",
              "original": "مدیر اول",
              "translit": "Müdîr-i Evvel",
              "modernTr": "Birinci Müdür (Genel Müdür)",
              "modernEn": "First Director",
              "bbox": [
                0.62,
                0.57,
                0.1,
                0.07
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · İmzalar ve İki Dilli Alt İbareler",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "İmzalar ve İki Dilli Alt İbareler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-8",
              "original": "Remboursable à CONSTANTINOPLE",
              "translit": "Remboursable à Constantinople",
              "modernTr": "İstanbul’da tahsil edilebilir (Fransızca)",
              "modernEn": "Redeemable at Constantinople",
              "bbox": [
                0.21,
                0.92,
                0.21,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · İmzalar ve İki Dilli Alt İbareler",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "İmzalar ve İki Dilli Alt İbareler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "ob-9",
              "original": "بدلی درعلیه ده تأدیه اولنه جقدر",
              "translit": "Bedeli Der-Aliyye’de te’diye olunacaktır",
              "modernTr": "Karşılığı İstanbul’da (Der-Aliyye) ödenecektir",
              "modernEn": "Payable in Istanbul (Der-Aliyye)",
              "bbox": [
                0.57,
                0.92,
                0.23,
                0.06
              ],
              "basis": "published-edition",
              "sourceRef": "Bank-ı Osmânî-i Şâhâne (Imperial Ottoman Bank), 200 Kuruş İlk Emisyon Banknotu (Zilhicce 1279 / 1863, Seri No. 007790) · İmzalar ve İki Dilli Alt İbareler",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:200_piastre_banknote_(1863).jpg",
              "spatialNote": "İmzalar ve İki Dilli Alt İbareler — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-045",
      "databaseId": "db-economy",
      "referenceCode": "CDF.1893.SLN",
      "title": "Selanik–İstanbul İltisak Demiryolu Şirketi Tahvili (23 Mart 1893)",
      "titleEn": "Salonica–Constantinople Junction Railway Bond (23 March 1893)",
      "originalTitle": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople",
      "year": 1893,
      "dateDisplay": "23 Mart 1893",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Demiryolu Tahvili",
      "documentTypeEn": "Railway Bond",
      "creator": "Compagnie du Chemin de Fer Ottoman",
      "medium": "Süslü kenarlıklı renkli taşbaskı tahvil (1600 × 1163 px)",
      "language": "Fransızca / Osmanlı Türkçesi",
      "repository": "Tarihsel Menkul Kıymetler Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Balkanlar ile başkenti birbirine bağlayan Selanik–İstanbul demiryolu hattının finansmanı için Avrupa sermaye piyasalarında ihraç edilen 1893 tarihli demiryolu tahvili.",
      "summaryEn": "1893 railway bond issued to finance the strategic Salonica–Constantinople rail corridor linking Thrace and Macedonia to the imperial capital.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/CdF_Ottoman%28Salonique-Constantinople%29_1893.jpg/960px-CdF_Ottoman%28Salonique-Constantinople%29_1893.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c0/CdF_Ottoman%28Salonique-Constantinople%29_1893.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1600,
      "imageHeight": 1163,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
      "tags": [
        "Demiryolu",
        "Yabancı Sermaye",
        "Selanik",
        "1893"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcriptSource": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople (23 Mart 1893)",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "23 Mart 1893 tarihli Selanik–Dersaadet İltisak Demiryolu 500 Franklık tahvilin sol Fransızca ve sağ Osmanlı Türkçesi paralel sütunları doğrudan birincil finansal belge taramasından okunmuştur.",
        "methodologyEn": "Transcribed directly from both the French and Ottoman Turkish parallel columns of the 23 March 1893 Salonica–Constantinople Railway 500-franc bearer bond.",
        "references": [
          {
            "citation": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201)",
            "section": "İki dilli sermaye, faiz kuponu ve ödeme merkezi maddeleri",
            "kind": "primary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "sal-fr",
          "label": "Sol Sütun — Fransızca Resmî Tahvil Metni",
          "labelEn": "Left Column — Official French Bond Text",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "sal-1",
              "original": "COMPAGNIE DU CHEMIN DE FER OTTOMAN · Jonction SALONIQUE-CONSTANTINOPLE",
              "translit": "Compagnie du Chemin de Fer Ottoman — Jonction Salonique-Constantinople",
              "modernTr": "Osmanlı Selanik–İstanbul Bağlantı Demiryolu Şirketi",
              "modernEn": "Ottoman Salonica–Constantinople Junction Railway Company",
              "bbox": [
                0.07,
                0.15,
                0.4,
                0.16
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sol Sütun — Fransızca Resmî Tahvil Metni",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sol Sütun — Fransızca Resmî Tahvil Metni — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-2",
              "original": "AU CAPITAL DE 15.000.000 DE FRANCS",
              "translit": "Au capital de 15.000.000 de Francs",
              "modernTr": "15.000.000 Frank sermayeli Osmanlı Anonim Şirketi (8 Ekim 1892 tarihli Ferman-ı Âlî ile)",
              "modernEn": "Capital of 15,000,000 Francs (by Imperial Firman of 8 Oct 1892)",
              "bbox": [
                0.08,
                0.31,
                0.37,
                0.08
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sol Sütun — Fransızca Resmî Tahvil Metni",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sol Sütun — Fransızca Resmî Tahvil Metni — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-3",
              "original": "Obligation de 500 Francs 3% AU PORTEUR · Nº 021,201",
              "translit": "Obligation de 500 Francs 3% au porteur",
              "modernTr": "Hamiline yazılı %3 faizli 500 Franklık tahvil (No: 021.201)",
              "modernEn": "3% Bearer Bond of 500 Francs (No. 021,201)",
              "bbox": [
                0.06,
                0.45,
                0.42,
                0.15
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sol Sütun — Fransızca Resmî Tahvil Metni",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sol Sütun — Fransızca Resmî Tahvil Metni — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-3b",
              "original": "Cette Obligation fait partie des 320.000 Obligations... Un intérêt annuel de 15 francs, payables par coupons de 7 fr. 50 c., les 15 Avril et 15 Octobre",
              "translit": "Faiz ve İtfa Şartları (320.000 Tahvil, Yıllık 15 Frank Faiz)",
              "modernTr": "23 Mart 1893 genel kuruluyla çıkarılan 320.000 tahvilden biridir; 15 Nisan ve 15 Ekim’de 7,5 Franklık kuponlarla yıllık 15 Frank faiz ödenir.",
              "modernEn": "Part of 320,000 bonds paying 15 francs annual interest via semi-annual 7.50 franc coupons.",
              "bbox": [
                0.06,
                0.6,
                0.42,
                0.16
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sol Sütun — Fransızca Resmî Tahvil Metni",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sol Sütun — Fransızca Resmî Tahvil Metni — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-3c",
              "original": "Le paiement des coupons aura lieu à la BANQUE IMPÉRIALE OTTOMANE (Paris, Constantinople, Alexandrie, Salonique, Londres) · Constantinople, le 23 Mars 1893.",
              "translit": "Ödeme Merkezleri ve Yönetim Kurulu İmzaları (23 Mart 1893)",
              "modernTr": "Kupon ödemeleri Paris, İstanbul, İskenderiye, Selanik, Londra, Brüksel, Amsterdam, Cenevre ve Frankfurt şubelerinde yapılır.",
              "modernEn": "Payable at Imperial Ottoman Bank & Banque de Paris et des Pays-Bas branches across Europe.",
              "bbox": [
                0.06,
                0.77,
                0.42,
                0.21
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sol Sütun — Fransızca Resmî Tahvil Metni",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sol Sütun — Fransızca Resmî Tahvil Metni — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "sal-ott",
          "label": "Sağ Sütun — Osmanlı Türkçesi Karşılığı",
          "labelEn": "Right Column — Ottoman Turkish Counterpart",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "sal-4",
              "original": "عثمانلی تیمور یولی التصاق قومپانیه سی · سلانیك – در سعادت التصاق خطی",
              "translit": "Osmânlı Timuryolu İltisâk Kumpanyası — Selânik–Dersaâdet İltisâk Hattı",
              "modernTr": "Osmanlı Demiryolu Bağlantı Şirketi — Selanik–İstanbul Bağlantı Hattı",
              "modernEn": "Ottoman Railway Junction Company — Salonica–Istanbul Line",
              "bbox": [
                0.58,
                0.16,
                0.3,
                0.15
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sağ Sütun — Osmanlı Türkçesi Karşılığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sağ Sütun — Osmanlı Türkçesi Karşılığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-5",
              "original": "١٥.٠٠٠.٠٠٠ فرانق سرمایه لی عثمانلی آنونیم شركتی",
              "translit": "15.000.000 Frank sermâyeli Osmânlı Anonim Şirketi",
              "modernTr": "15.000.000 Frank sermayeli Osmanlı Anonim Şirketi",
              "modernEn": "Ottoman Joint-Stock Company with 15M Francs capital",
              "bbox": [
                0.58,
                0.32,
                0.31,
                0.06
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sağ Sütun — Osmanlı Türkçesi Karşılığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sağ Sütun — Osmanlı Türkçesi Karşılığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-6",
              "original": "حاملنه عائد یوزده اوچ فائضلی ٥٠٠ فرانقلق تحویل · ٠٢١٢٠١",
              "translit": "Hâmiline âid yüzde üç fâizli 500 Franklık tahvîl · 021201",
              "modernTr": "Hamiline ait %3 faizli 500 Franklık tahvil (No: 021201)",
              "modernEn": "3% Bearer Bond for 500 Francs (No. 021201)",
              "bbox": [
                0.6,
                0.45,
                0.28,
                0.15
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sağ Sütun — Osmanlı Türkçesi Karşılığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sağ Sütun — Osmanlı Türkçesi Karşılığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-6b",
              "original": "اشبو تحویل ٢٣ مارت ١٨٩٣ تاریخلی جمعیت عمومیه سنده احداثنه مأذونیت ویریلن ٣٢٠.٠٠٠ عدد تحویلدندر",
              "translit": "Osmanlıca Faiz, Kur‘a ve Damga Muafiyeti Şartları",
              "modernTr": "23 Mart 1893 genel kuruluyla çıkarılan 320.000 tahvilden biridir; 1897’den itibaren her yıl kur‘a ile 500 Frank itfa edilir ve irade-i seniyye ile damga resminden muaftır.",
              "modernEn": "Ottoman Turkish terms detailing the 320,000-bond issue, annual amortization lottery, and stamp duty exemption.",
              "bbox": [
                0.53,
                0.6,
                0.42,
                0.2
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sağ Sütun — Osmanlı Türkçesi Karşılığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sağ Sütun — Osmanlı Türkçesi Karşılığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "sal-6c",
              "original": "بانق عثمانی طرفندن پارس، در سعادت، اسكندریه، سلانیك، لوندره و شعبات سائره سنده تأدیه اولنه جقدر · در سعادت ٢٣ مارت ١٨٩٣",
              "translit": "Osmanlıca Ödeme Şubeleri ve Tarih (Dersaadet, 23 Mart 1893)",
              "modernTr": "Kupon ve kur‘a bedelleri Bank-ı Osmânî’nin Paris, İstanbul, İskenderiye, Selanik ve Londra şubelerinde ödenir. İstanbul, 23 Mart 1893.",
              "modernEn": "Ottoman Turkish listing of Imperial Ottoman Bank redemption branches (Istanbul, 23 March 1893).",
              "bbox": [
                0.53,
                0.81,
                0.42,
                0.17
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Compagnie du Chemin de Fer Ottoman Jonction Salonique–Constantinople, Obligation de 500 Francs 3% (Dersaadet, 23 Mart 1893, No. 021.201) · Sağ Sütun — Osmanlı Türkçesi Karşılığı",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:CdF_Ottoman(Salonique-Constantinople)_1893.jpg",
              "spatialNote": "Sağ Sütun — Osmanlı Türkçesi Karşılığı — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-049",
      "databaseId": "db-economy",
      "referenceCode": "TCM.1927.5TL",
      "title": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası (5 Aralık 1927)",
      "titleEn": "Republic of Turkey First Emission 5 Turkish Lira Banknote (1927)",
      "originalTitle": "Türkiye Cumhuriyeti — Beş Türk Lirası (5 Kânunuevvel 1927)",
      "year": 1927,
      "dateDisplay": "5 Aralık 1927",
      "location": "Ankara",
      "region": "İç Anadolu",
      "documentType": "Banknot",
      "documentTypeEn": "Banknote",
      "creator": "Türkiye Cumhuriyeti Maliye Vekâleti",
      "medium": "Çelik gravür banknot (3980 × 2234 px)",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Cumhuriyet Para Tarihi Koleksiyonu",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Harf İnkılabı’ndan bir yıl önce, 5 Aralık 1927’de dolaşıma çıkarılan ilk Cumhuriyet banknot serisinden 5 Türk Lirası. Ön yüzde Ankara Kalesi, TBMM binası ve Bozkurt motifi yer alır.",
      "summaryEn": "High-resolution scan (3,980 × 2,234 px) of the 1927 First Emission 5 Turkish Lira banknote depicting Ankara Citadel and the First Parliament.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/5_Turkish_Liras_%281927%29.jpg/960px-5_Turkish_Liras_%281927%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b7/5_Turkish_Liras_%281927%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3980,
      "imageHeight": 2234,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
      "tags": [
        "Birinci Emisyon",
        "1927",
        "Ankara",
        "Cumhuriyet Maliyesi"
      ],
      "originCoords": {
        "lat": 39.9334,
        "lng": 32.8597,
        "place": "Ankara",
        "placeEn": "Ankara"
      },
      "currentCoords": {
        "lat": 39.9334,
        "lng": 32.8597,
        "place": "Ankara",
        "placeEn": "Ankara"
      },
      "transcriptSource": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası (701 Sayılı Kanun, Thomas De La Rue Londra Baskısı, 1927)",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Türkiye Cumhuriyeti 1. Emisyon 5 Türk Lirası banknotu üzerindeki 701 sayılı kanun metni, Maliye Vekili imzası ve Londra Thomas De La Rue baskı ibareleri birincil banknot taramasından (3.980 × 2.234 px) ve TCMB emisyon kayıtlarından doğrulanmıştır.",
        "methodologyEn": "Transcribed from the 3,980 × 2,234 px scan of the 1927 First Issue 5 Turkish Lira banknote and cross-checked with Law No. 701 and Central Bank emission records.",
        "references": [
          {
            "citation": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619)",
            "section": "30 Kânûn-ı Evvel 1341 (30 Aralık 1925) tarihli ve 701 sayılı Kanun ibaresi",
            "kind": "primary"
          },
          {
            "citation": "701 Sayılı \"Mevcut Evrak-ı Nakdiyenin Yenileriyle İstibdaline Dair Kanun\" (Resmî Ceride, 1925) & TCMB Cumhuriyet Dönemi Banknotları Kataloğu",
            "kind": "secondary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "tl5-top",
          "label": "Üst Kartuş ve Değer İbareleri",
          "labelEn": "Top Cartouche & Denomination Legends",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "tl5-1",
              "original": "توركیه جمهوریتی",
              "translit": "Türkiye Cumhûriyyeti",
              "modernTr": "Türkiye Cumhuriyeti",
              "modernEn": "Republic of Turkey",
              "note": "Harf İnkılabı’ndan bir yıl önce, 1927’de tedavüle çıkan Cumhuriyet’in ilk kâğıt parası.",
              "bbox": [
                0.31,
                0.04,
                0.39,
                0.18
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Üst Kartuş ve Değer İbareleri",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Üst Kartuş ve Değer İbareleri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-2",
              "original": "تورك لیراسی",
              "translit": "Türk Lirası",
              "modernTr": "Türk Lirası (Osmanlı Türkçesi)",
              "modernEn": "Turkish Lira (Ottoman script)",
              "bbox": [
                0.71,
                0.06,
                0.17,
                0.06
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Üst Kartuş ve Değer İbareleri",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Üst Kartuş ve Değer İbareleri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-3",
              "original": "LIVRES TURQUES",
              "translit": "Livres Turques",
              "modernTr": "Türk Lirası (Fransızca)",
              "modernEn": "Turkish Liras (French)",
              "bbox": [
                0.14,
                0.06,
                0.15,
                0.06
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Üst Kartuş ve Değer İbareleri",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Üst Kartuş ve Değer İbareleri — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "tl5-law",
          "label": "Alt Kanun İbaresi",
          "labelEn": "Legal Issuance Clause",
          "dir": "rtl",
          "layout": "sentence",
          "bbox": [
            0.19,
            0.71,
            0.64,
            0.09
          ],
          "tokens": [
            {
              "id": "tl5-4",
              "original": "٣٠ كانون اول ١٣٤١ تاریخی و ٧٠١",
              "translit": "30 Kânûn-ı Evvel 1341 târihli ve 701",
              "modernTr": "30 Aralık 1925 tarihli ve 701",
              "modernEn": "Dated 30 December 1925, Law No. 701",
              "note": "Rumi 1341 = Miladi 1925; 701 sayılı \"Mevcut Evrak-ı Nakdiyenin Yenileriyle İstibdaline Dair Kanun\".",
              "bbox": [
                0.59,
                0.71,
                0.24,
                0.09
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Alt Kanun İbaresi",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Alt Kanun İbaresi — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-5",
              "original": "نومرولی قانون موجبنجه اخراج ایدلمشدر",
              "translit": "numrolu kânûn mûcebince ihrâc edilmiştir.",
              "modernTr": "sayılı kanun gereğince tedavüle çıkarılmıştır.",
              "modernEn": "issued pursuant to the Law.",
              "bbox": [
                0.19,
                0.71,
                0.23,
                0.09
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Alt Kanun İbaresi",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Alt Kanun İbaresi — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "tl5-meta",
          "label": "Bakan İmzası ve Matbaa Damgası",
          "labelEn": "Minister Signature & Printer Imprint",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "tl5-6",
              "original": "مالیه وكیلی · مصطفى عبدالخالق",
              "translit": "Mâliye Vekîli: Mustafâ Abdülhâlik [Renda]",
              "modernTr": "Maliye Bakanı Mustafa Abdülhalik Renda’nın imzası",
              "modernEn": "Minister of Finance Mustafa Abdülhalik Renda",
              "bbox": [
                0.45,
                0.76,
                0.12,
                0.12
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Bakan İmzası ve Matbaa Damgası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Bakan İmzası ve Matbaa Damgası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-bozkurt",
              "original": "Bozkurt & Ankara Kalesi Madalyonu",
              "translit": "Erken Cumhuriyet Bozkurt & Ankara Kalesi Gravürü",
              "modernTr": "Merkezde doğan güneş önünde Ankara Kalesi ve Bozkurt motifi (1. Emisyon 5 TL simgesi)",
              "modernEn": "Central medallion featuring the Grey Wolf before Ankara Citadel and rising sun",
              "bbox": [
                0.36,
                0.23,
                0.3,
                0.52
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Bakan İmzası ve Matbaa Damgası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Bakan İmzası ve Matbaa Damgası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-tbmm",
              "original": "Birinci TBMM Binası (Ulus, Ankara)",
              "translit": "I. Türkiye Büyük Millet Meclisi Madalyonu",
              "modernTr": "Sağ madalyonda Ankara Ulus’taki I. TBMM Binası gravürü",
              "modernEn": "Right medallion depicting the First Grand National Assembly building in Ankara",
              "bbox": [
                0.71,
                0.31,
                0.22,
                0.35
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Bakan İmzası ve Matbaa Damgası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Bakan İmzası ve Matbaa Damgası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-serial",
              "original": "Série 6 · 018619",
              "translit": "Seri 6 · No: 018619",
              "modernTr": "Emisyon seri ve tertip numarası: Série 6 / 018619",
              "modernEn": "Series 6, serial number 018619",
              "bbox": [
                0.74,
                0.17,
                0.15,
                0.05
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Bakan İmzası ve Matbaa Damgası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Bakan İmzası ve Matbaa Damgası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "tl5-7",
              "original": "THOMAS DE LA RUE & COMPANY, LIMITED, LONDRES.",
              "translit": "Thomas De La Rue & Co. Ltd., Londra",
              "modernTr": "Londra’daki Thomas De La Rue matbaası baskı damgası",
              "modernEn": "Printed by Thomas De La Rue & Co., London",
              "bbox": [
                0.41,
                0.95,
                0.2,
                0.03
              ],
              "basis": "official-text",
              "sourceRef": "Türkiye Cumhuriyeti Birinci Emisyon 5 Türk Lirası Banknotu (Thomas De La Rue & Co., Londra, 1927 — Série 6 / 018619) · Bakan İmzası ve Matbaa Damgası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Turkish_Liras_(1927).jpg",
              "spatialNote": "Bakan İmzası ve Matbaa Damgası — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-053",
      "databaseId": "db-demography",
      "referenceCode": "ATL.1907.KDS",
      "title": "Kudüs-i Şerif Sancağı — Memâlik-i Mahrûse-i Şâhâne Mükemmel ve Mufassal Atlası (1907)",
      "titleEn": "Sanjak of Jerusalem — Comprehensive Atlas of the Ottoman Empire (1907)",
      "originalTitle": "Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas — Kudüs-i Şerif (1325/1907)",
      "year": 1907,
      "dateDisplay": "1907 (R. 1323 / H. 1325)",
      "location": "Kudüs",
      "region": "Doğu Akdeniz",
      "documentType": "İdari Harita",
      "documentTypeEn": "Administrative Map",
      "creator": "Binbaşı Mehmed Nasrullah, Mehmed Rüşdi ve Mehmed Eşref",
      "medium": "Renkli taşbaskı Osmanlıca atlas paftası (5.852 × 4.713 px)",
      "language": "Osmanlı Türkçesi",
      "repository": "Tokyo University of Foreign Studies / Wikimedia Commons (Kamu Malı)",
      "license": "Kamu Malı (Public Domain)",
      "summary": "1907 tarihli meşhur Memâlik-i Mahrûse-i Şâhâne Mükemmel ve Mufassal Atlası’ndan 5.852 × 4.713 px yüksek çözünürlüklü Kudüs-i Şerif Sancağı paftası; Osmanlıca yerleşim adları, kazalar, yol ağı ve idari sınırlar 16× yakınlaştırmada net biçimde okunabilir.",
      "summaryEn": "High-resolution 5,852 × 4,713 px Ottoman Turkish plate of the Jerusalem Sanjak from the 1907 Comprehensive Atlas of the Ottoman Empire by Mehmed Nasrullah, Mehmed Rüşdi, and Mehmed Eşref.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_%281907%29.jpg/960px-Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_%281907%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_%281907%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 5852,
      "imageHeight": 4713,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
      "tags": [
        "Memâlik-i Mahrûse",
        "Osmanlıca Harita",
        "Kudüs Sancağı",
        "1907 Atlası"
      ],
      "originCoords": {
        "lat": 31.7683,
        "lng": 35.2137,
        "place": "Kudüs",
        "placeEn": "Jerusalem"
      },
      "currentCoords": {
        "lat": 35.6762,
        "lng": 139.6503,
        "place": "Tokyo",
        "placeEn": "Tokyo"
      },
      "journey": [
        {
          "lat": 41.0082,
          "lng": 28.9784,
          "place": "İstanbul",
          "placeEn": "Istanbul",
          "period": "1907",
          "periodEn": "1907",
          "role": "origin",
          "note": "Şirket-i Mürettibiye Matbaası’nda Mehmed Nasrullah, Mehmed Rüşdi ve Mehmed Eşref’in Osmanlı Atlası içinde basıldı.",
          "noteEn": "Printed in Istanbul in the 1907 Comprehensive Atlas of the Ottoman Empire."
        },
        {
          "lat": 35.6762,
          "lng": 139.6503,
          "place": "Tokyo",
          "placeEn": "Tokyo",
          "period": "Günümüz",
          "periodEn": "Present",
          "role": "current",
          "note": "Tokyo University of Foreign Studies (ILCAA) açık araştırma koleksiyonu üzerinden yüksek çözünürlükle paylaşılmaktadır.",
          "noteEn": "Digitized and shared via Tokyo University of Foreign Studies (ILCAA) open research collections."
        }
      ],
      "transcriptSource": "Binbaşı Mehmed Nasrullah vd., Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas (İstanbul, 1907)",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Kudüs-i Şerif Mutasarrıflığı haritası üzerindeki Osmanlıca idari ve coğrafi yer adları ile ölçek kartuşu 5.852 × 4.713 px birincil atlas levhasından doğrudan okunmuştur.",
        "methodologyEn": "Ottoman administrative toponyms and scale cartouche transcribed directly from the 5,852 × 4,713 px primary atlas plate.",
        "references": [
          {
            "citation": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909)",
            "section": "Asya-i Osmânî bölümü — Kudüs-i Şerif Mutasarrıflığı paftası (1:1.500.000)",
            "kind": "primary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "kudus-toponyms",
          "label": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
          "labelEn": "Ottoman Cartographic Toponyms & Title Cartouche",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "kds-title",
              "original": "قدس شریف متصرفلغی · مقیاس ١:١.٥٠٠.٠٠٠ كیلومتره",
              "translit": "Kudüs-i Şerîf Mutasarrıflığı · Mikyâs 1:1.500.000 Kilometre",
              "modernTr": "Kudüs-i Şerif Mutasarrıflığı (Ölçek 1:1.500.000)",
              "modernEn": "Mutasarrifate of Jerusalem (Scale 1:1,500,000)",
              "note": "Doğrudan İstanbul’a (Dâhiliye Nezâreti’ne) bağlı müstakil Kudüs-i Şerif Mutasarrıflığı.",
              "bbox": [
                0.31,
                0.82,
                0.22,
                0.1
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-med",
              "original": "بحر سفید",
              "translit": "Bahr-i Sefîd",
              "modernTr": "Akdeniz",
              "modernEn": "Mediterranean Sea",
              "bbox": [
                0.11,
                0.16,
                0.4,
                0.1
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-beirut",
              "original": "بیروت ولایتی",
              "translit": "Beyrût Vilâyeti",
              "modernTr": "Beyrut Vilayeti (kuzey komşu vilayet)",
              "modernEn": "Beirut Vilayet",
              "bbox": [
                0.69,
                0.09,
                0.1,
                0.05
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-cif",
              "original": "الجفار",
              "translit": "el-Cifâr",
              "modernTr": "el-Cifâr (Kuzey Sina kıyı ovası)",
              "modernEn": "Al-Jifar (Northern Sinai coastal plain)",
              "bbox": [
                0.22,
                0.41,
                0.22,
                0.07
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-tih",
              "original": "تیه صحراسی",
              "translit": "Tîh Sahrâsı",
              "modernTr": "Tîh Çölü (Sina Yarımadası iç platosu)",
              "modernEn": "Desert of Tih (Sinai plateau)",
              "bbox": [
                0.23,
                0.55,
                0.41,
                0.12
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-kenan",
              "original": "وادی كنعان",
              "translit": "Vâdî-i Ken‘ân",
              "modernTr": "Kenan Vadisi",
              "modernEn": "Valley of Canaan",
              "bbox": [
                0.64,
                0.34,
                0.11,
                0.06
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-lut",
              "original": "بحر لوط",
              "translit": "Bahr-i Lût",
              "modernTr": "Lut Gölü (Ölü Deniz)",
              "modernEn": "Dead Sea (Lake Lut)",
              "bbox": [
                0.75,
                0.23,
                0.05,
                0.14
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "kds-hicaz",
              "original": "حجاز ولایتی",
              "translit": "Hicâz Vilâyeti",
              "modernTr": "Hicaz Vilayeti (güneydoğu sınırı)",
              "modernEn": "Hejaz Vilayet",
              "bbox": [
                0.78,
                0.82,
                0.07,
                0.09
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Miralay Mehmed Nasrullah, Binbaşı Mehmed Rüşdi & Mehmed Eşref, Memâlik-i Mahrûse-i Şâhâneye Mahsûs Mükemmel ve Mufassal Atlas, Şirket-i Mürettibiye Matbaası / Tefeyyüz Kitaphanesi, İstanbul (H. 1325 / 1907–1909) · Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jerusalem_Sanjak_%E2%80%94_Memalik-i_Mahruse-i_Shahane-ye_Mahsus_Mukemmel_ve_Mufassal_Atlas_(1907).jpg",
              "spatialNote": "Osmanlıca Kartografik Yer Adları ve Ölçek Kartuşu — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-054",
      "databaseId": "db-demography",
      "referenceCode": "PAS.1908.BLG",
      "title": "Osmanlı Devleti Belgrad Şehbenderliği Pasaportu (1908)",
      "titleEn": "Ottoman Consular Passport Issued in Belgrade (1908)",
      "originalTitle": "Devlet-i Aliyye-i Osmâniyye Pasaportu — 1908",
      "year": 1908,
      "dateDisplay": "1908",
      "location": "Balkanlar",
      "region": "Rumeli",
      "documentType": "Pasaport",
      "documentTypeEn": "Passport",
      "creator": "Osmanlı Hariciye Nezareti / Belgrad Şehbenderliği",
      "medium": "Tuğralı resmî kâğıt, fiskal pul ve vize damgaları (3308 × 2338 px)",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Tarihsel Kimlik ve Seyahat Belgeleri Koleksiyonu",
      "license": "Kamu Malı (Public Domain)",
      "summary": "1908 yılında Osmanlı konsolosluğu tarafından düzenlenen; eşkâl bilgisi, harç pulları, vize mühürleri ve iki dilli matbu formuyla 20. yüzyıl başında sınır geçiş rejimini belgeleyen pasaport.",
      "summaryEn": "1908 bilingual Ottoman consular passport complete with physical description fields, revenue stamps, and border transit endorsements.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Pasos_od_1908.jpg/960px-Pasos_od_1908.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Pasos_od_1908.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3308,
      "imageHeight": 2338,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
      "tags": [
        "Pasaport",
        "Göç ve Hareketlilik",
        "Hariciye",
        "1908"
      ],
      "originCoords": {
        "lat": 44.7866,
        "lng": 20.4489,
        "place": "Belgrad",
        "placeEn": "Belgrade"
      },
      "currentCoords": {
        "lat": 41.9973,
        "lng": 21.428,
        "place": "Üsküp",
        "placeEn": "Skopje"
      },
      "journey": [
        {
          "lat": 44.7866,
          "lng": 20.4489,
          "place": "Belgrad",
          "placeEn": "Belgrade",
          "period": "1908",
          "periodEn": "1908",
          "role": "origin",
          "note": "Osmanlı Belgrad Şehbenderliği tarafından seyahat pasaportu olarak düzenlendi.",
          "noteEn": "Issued as an Ottoman consular passport in Belgrade."
        },
        {
          "lat": 40.6401,
          "lng": 22.9444,
          "place": "Selanik",
          "placeEn": "Salonica",
          "period": "1908",
          "periodEn": "1908",
          "role": "transit",
          "note": "Rumeli sınır geçiş noktalarında kontrol ve vize mühürleri işlendi.",
          "noteEn": "Stamped at Rumelian border checkpoints en route through Salonica."
        },
        {
          "lat": 41.9973,
          "lng": 21.428,
          "place": "Üsküp",
          "placeEn": "Skopje",
          "period": "Günümüz",
          "periodEn": "Present",
          "role": "current",
          "note": "Balkanlar tarihsel belge arşivinde muhafaza edilmektedir.",
          "noteEn": "Preserved in regional Balkan archival collections (Skopje)."
        }
      ],
      "transcriptSource": "Belgrad Osmanlı Şehbenderliği (Başkonsolosluğu) Pasaportu, 20 Şubat 1908 — İki Dilli Okuma",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "20 Şubat 1908 tarihli Belgrad Osmanlı Başkonsolosluğu (Şehbenderliği) pasaportundaki Fransızca ve Osmanlı Türkçesi tüm geçiş emri, kimlik ve eşkal kayıtları birincil taramadan (3.308 × 2.338 px) birebir okunmuştur.",
        "methodologyEn": "Transcribed verbatim from the 3,308 × 2,338 px primary scan of the bilingual Ottoman Consulate in Belgrade passport (20 February 1908).",
        "references": [
          {
            "citation": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908)",
            "section": "Sultan II. Abdülhamid tuğrası, iki dilli serbest geçiş emri ve eşkal sütunları",
            "kind": "primary"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "pas-top",
          "label": "Üst Başlık, Tuğra ve Diplomatik Yetki",
          "labelEn": "Header, Tughra & Diplomatic Authority",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "pas-1",
              "original": "Consulat Impérial Ottoman",
              "translit": "Consulat Impérial Ottoman",
              "modernTr": "Osmanlı İmparatorluk Başkonsolosluğu",
              "modernEn": "Imperial Ottoman Consulate",
              "bbox": [
                0.01,
                0.02,
                0.13,
                0.07
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Üst Başlık, Tuğra ve Diplomatik Yetki",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Üst Başlık, Tuğra ve Diplomatik Yetki — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-2",
              "original": "دولت علیه عثمانیه",
              "translit": "Devlet-i Aliyye-i Osmâniyye",
              "modernTr": "Yüce Osmanlı Devleti",
              "modernEn": "Sublime Ottoman State",
              "bbox": [
                0.7,
                0.03,
                0.1,
                0.06
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Üst Başlık, Tuğra ve Diplomatik Yetki",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Üst Başlık, Tuğra ve Diplomatik Yetki — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-3",
              "original": "Au Nom de Sa Majesté Impériale le Sultan.",
              "translit": "Au Nom de Sa Majesté Impériale le Sultan",
              "modernTr": "Haşmetli Padişah Hazretleri Adına",
              "modernEn": "In the Name of His Imperial Majesty the Sultan",
              "bbox": [
                0.01,
                0.16,
                0.4,
                0.19
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Üst Başlık, Tuğra ve Diplomatik Yetki",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Üst Başlık, Tuğra ve Diplomatik Yetki — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-4",
              "original": "فرمان عالی حضرت پادشاهی ایله",
              "translit": "Fermân-ı Âlî-i Hazret-i Pâdişâhî ile",
              "modernTr": "Padişah Hazretlerinin Yüce Fermanı ile",
              "modernEn": "By Imperial Decree of His Majesty the Sultan",
              "bbox": [
                0.64,
                0.24,
                0.17,
                0.09
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Üst Başlık, Tuğra ve Diplomatik Yetki",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Üst Başlık, Tuğra ve Diplomatik Yetki — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-tughra",
              "original": "عبدالحمید خان بن عبدالمجید المظفر دائماً · الغازی",
              "translit": "Sultan II. Abdülhamid Tuğrası (el-Gâzî)",
              "modernTr": "Sultan II. Abdülhamid’in resmî tuğrası ve 10 kuruşluk Osmanlı harç pulu",
              "modernEn": "Imperial Tughra of Sultan Abdülhamid II with Ottoman revenue stamp",
              "bbox": [
                0.41,
                0.04,
                0.25,
                0.2
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Üst Başlık, Tuğra ve Diplomatik Yetki",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Üst Başlık, Tuğra ve Diplomatik Yetki — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        },
        {
          "id": "pas-holder",
          "label": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
          "labelEn": "Bearer Identity, Passage Order & Physical Description",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "pas-5",
              "original": "Nous Consul de Turquie à Belgrade",
              "translit": "Nous, Consul de Turquie à Belgrade",
              "modernTr": "Biz, Belgrad’daki Türkiye (Osmanlı) Konsolosu",
              "modernEn": "We, Consul of Turkey at Belgrade",
              "bbox": [
                0.19,
                0.37,
                0.3,
                0.11
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-fr-body",
              "original": "prions Messieurs les officiers civils et militaires chargés de maintenir l’ordre public... de laisser passer librement le sujet Ottoman... et de lui donner aide et protection en cas de besoin",
              "translit": "Fransızca Serbest Geçiş ve Himaye Talebi",
              "modernTr": "Dost ve müttefik ülkelerin sivil ve askerî makamlarından, bu Osmanlı tebaasının serbestçe geçişine izin vermeleri ve gerektiğinde yardım ile koruma sağlamaları rica olunur.",
              "modernEn": "Requests all civil and military officers of friendly states to grant free passage, aid, and protection.",
              "bbox": [
                0.16,
                0.48,
                0.32,
                0.13
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-6",
              "original": "Jovan fils de Stoyan · né à Monastir",
              "translit": "Jovan fils de Stoyan, né à Monastir",
              "modernTr": "Manastır doğumlu Stoyan oğlu Yovan (Osmanlı tebaası)",
              "modernEn": "Jovan, son of Stoyan, born in Monastir (Bitola)",
              "note": "Sağdaki Osmanlıca metinde \"Manastır mütevellidi Stoyan veled-i Yovan\" şeklinde kaydedilmiştir.",
              "bbox": [
                0.19,
                0.61,
                0.27,
                0.09
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-7",
              "original": "Délivré le 20 Fevrier 1908 · Le Consul",
              "translit": "Délivré le 20 Février 1908 · Konsolos İmzası",
              "modernTr": "Veriliş tarihi: 20 Şubat 1908 · Belgrad Osmanlı Konsolosu imzası",
              "modernEn": "Issued on 20 February 1908 · Signed by the Consul",
              "bbox": [
                0.22,
                0.8,
                0.22,
                0.14
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-fr-sig",
              "original": "Signalement: 44 ans · moyenne · châtains · grisantes · rasée · rond · brun · orthodoxe",
              "translit": "Fransızca Eşkal Sütunu",
              "modernTr": "Fransızca fiziksel kimlik kaydı: 44 yaş, orta boy, kumral saç, kır bıyık, yuvarlak yüz, esmer ten, Ortodoks.",
              "modernEn": "French physical description: age 44, medium build, chestnut hair, greying moustache, Orthodox.",
              "bbox": [
                0.01,
                0.39,
                0.14,
                0.56
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-ott-body",
              "original": "دولت علیه عثمانیه تبعه سندن مناستر متولدی استویان ولدی یووان... مملكتنه عزیمت ایده جكندن دوست و متحاب بولنان دولتلر مأمورین ملكیه و عسكریه سی طرفلرندن حفظ و حمایت و صیانت اولنمسی طلب و التماس ایله اشبو پساپورت اعطا قلندی",
              "translit": "Osmanlıca Serbest Geçiş ve Himaye Metni (Belgrad Şehbenderliği)",
              "modernTr": "Osmanlı tebaasından Manastır doğumlu Stoyan oğlu Yovan’ın memleketine dönüşünde dost devletlerin sivil ve askerî memurlarınca korunup gözetilmesi ricasıyla bu pasaport verilmiştir.",
              "modernEn": "Ottoman Turkish passport decree issued for Jovan son of Stoyan of Monastir.",
              "bbox": [
                0.5,
                0.38,
                0.29,
                0.45
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-8",
              "original": "اشكال : سن ٤٤ · بوی اورته · صاچ قمراڵ · كوز الا · مذهب اورتودوقس",
              "translit": "Eşkâl: Sinn 44 · Boy orta · Saç kumral · Göz elâ · Mezheb Ortodoks",
              "modernTr": "Osmanlıca Eşkal Sütunu: Yaş 44, boy orta, saç kumral, göz ela, mezhep Ortodoks",
              "modernEn": "Ottoman Turkish description: Age 44, height medium, chestnut hair, hazel eyes, Orthodox",
              "bbox": [
                0.8,
                0.39,
                0.14,
                0.44
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            },
            {
              "id": "pas-fee",
              "original": "بر موجب نظامنامه التي غروش رسمی تسلیم و اخذ اولنمشدر",
              "translit": "Ber-mûceb-i nizâmnâme altı guruş resmi teslîm ve ahz olunmuştur.",
              "modernTr": "Nizamname gereğince 6 kuruşluk pasaport harcı tahsil edilmiştir (alt konsolosluk mührü).",
              "modernEn": "Passport fee of 6 kurush collected in accordance with regulations.",
              "bbox": [
                0.73,
                0.88,
                0.22,
                0.1
              ],
              "basis": "archival-facsimile",
              "sourceRef": "Consulat Impérial Ottoman à Belgrade / Belgrad Osmanlı Şehbenderliği Pasaportu (20 Şubat 1908) · Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pasos_od_1908.jpg",
              "spatialNote": "Pasaport Hamili, Geçiş Emri ve Eşkal Kayıtları — birincil yüksek çözünürlüklü tıpkıbasım üzerindeki doğrudan yazıt/satır konumu."
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-069",
      "databaseId": "db-firmans",
      "referenceCode": "MET.38.149.1B",
      "title": "Kanuni Sultan Süleyman’ın Tezhipli Tuğrası — Tezhip ve Hat Detay Çekimi",
      "titleEn": "Illuminated Tughra of Sultan Süleiman — Illumination Detail Study",
      "originalTitle": "Tuğrâ-yı Hümâyun — Detay Levhası (The Met 38.149.1)",
      "year": 1555,
      "dateDisplay": "y. 1555",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Illuminated Tughra",
      "creator": "Nakkaşhane-i Hümâyun",
      "medium": "Kâğıt üzerine altın varak, lapis lazuli ve opak suluboya",
      "language": "Osmanlı Türkçesi",
      "repository": "The Metropolitan Museum of Art (Open Access CC0)",
      "license": "CC0 1.0 (Kamuya Adanmış / Open Access)",
      "summary": "Kanuni Sultan Süleyman’ın tuğrasındaki ince helezonik bitkisel bezemeleri (hatâyî ve rûmî motifler) ve altın tahrir işçiliğini gösteren Metropolitan Müzesi CC0 yüksek çözünürlüklü inceleme levhası.",
      "summaryEn": "Close-up CC0 Open Access study from The Met capturing the floral scrolls, cobalt ground, and gold leaf linework of Sultan Süleiman’s imperial tughra.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116664.jpg/960px-Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116664.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/51/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_116664.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 4000,
      "imageHeight": 3210,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116664.jpg",
      "tags": [
        "Tuğra",
        "Tezhip",
        "Kanuni Sultan Süleyman",
        "Metropolitan Museum"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 40.7794,
        "lng": -73.9632,
        "place": "New York",
        "placeEn": "New York"
      },
      "journey": [
        {
          "lat": 41.0082,
          "lng": 28.9784,
          "place": "İstanbul",
          "placeEn": "Istanbul",
          "period": "y. 1555",
          "periodEn": "y. 1555",
          "role": "origin",
          "note": "Topkapı Sarayı Nakkaşhane-i Hümâyun’da tezhiplendi.",
          "noteEn": "Illuminated at Topkapı Palace imperial studio."
        },
        {
          "lat": 40.7794,
          "lng": -73.9632,
          "place": "New York",
          "placeEn": "New York",
          "period": "Günümüz",
          "periodEn": "Present",
          "role": "current",
          "note": "The Metropolitan Museum of Art (New York) CC0 açık erişim koleksiyonunda korunmaktadır.",
          "noteEn": "Preserved in The Metropolitan Museum of Art (New York) CC0 Open Access collection."
        }
      ],
      "transcription": "Kanuni Sultan Süleyman'ın tezhipli tuğrasının hat ve tezhip detay çekimi: 'Selim Şah Han oğlu Süleyman Şah, daima muzaffer'.",
      "transcriptSource": "The Metropolitan Museum of Art (Acc. 38.149.2) & Kanonik Osmanlı Tuğra Paleografyası",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Metropolitan Museum of Art (38.149.2) arşiv kaydındaki aynı tuğranın detay çekimi üzerine Kanuni Sultan Süleyman'ın kanonik tuğra metni hizalanmıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The canonical reading of Sultan Süleyman I's tughra is mapped onto this illumination detail plate of Met Museum acc. 38.149.2. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art",
            "kind": "primary",
            "section": "Acc. 38.149.2 (MET 116664)",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116664.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-069-l1",
          "label": "Kanuni Sultan Süleyman Tuğrası (Detay)",
          "labelEn": "Tughra of Sultan Süleyman (Detail Plate)",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-069-t1",
              "original": "سليمان شاه",
              "translit": "Süleymân Şâh",
              "modernTr": "Süleyman Şah",
              "modernEn": "Süleyman Shah",
              "note": "Halizârî/rûmî ve hatâyî tezhipli beyzelerin içinde yer alan hükümdar adı.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrasının siyah-beyaz detay çekimi (tuğlar, sol beyze halkaları, merkez sere ve sağa uzanan kollar; üst dua ve alt ferman satırı hariç).",
              "bbox": [
                0.525,
                0.745,
                0.135,
                0.095
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası (Detay)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116664.jpg"
            },
            {
              "id": "doc-069-t2",
              "original": "بن سليم شاه خان",
              "translit": "bin Selîm Şâh Hân",
              "modernTr": "Selim Şah Han oğlu",
              "modernEn": "son of Selim Shah Khan",
              "note": "Yavuz Sultan Selim'in adını taşıyan nesep ibaresi.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrasının siyah-beyaz detay çekimi (tuğlar, sol beyze halkaları, merkez sere ve sağa uzanan kollar; üst dua ve alt ferman satırı hariç).",
              "bbox": [
                0.515,
                0.635,
                0.145,
                0.1
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası (Detay)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116664.jpg"
            },
            {
              "id": "doc-069-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Klasik tuğra formülünün daimî muzafferiyet duası.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrasının siyah-beyaz detay çekimi (tuğlar, sol beyze halkaları, merkez sere ve sağa uzanan kollar; üst dua ve alt ferman satırı hariç).",
              "bbox": [
                0.35,
                0.55,
                0.155,
                0.135
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası (Detay)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_116664.jpg"
            }
          ],
          "bbox": [
            0.07,
            0.19,
            0.925,
            0.672
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-070",
      "databaseId": "db-firmans",
      "referenceCode": "MET.DP234753",
      "title": "Kanuni Sultan Süleyman’ın Tezhipli Tuğrası — Tam Koruma Çekimi (DP234753)",
      "titleEn": "Illuminated Tughra of Sultan Süleiman — Full Conservation Plate",
      "originalTitle": "Tuğrâ-yı Hümâyun — Sultan Süleyman (MET DP234753)",
      "year": 1555,
      "dateDisplay": "y. 1555",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Illuminated Tughra",
      "creator": "Nakkaşhane-i Hümâyun",
      "medium": "Kâğıt üzerine mürekkep, altın ve suluboya (CC0 dijital koruma taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "The Metropolitan Museum of Art (Open Access CC0)",
      "license": "CC0 1.0 (Kamuya Adanmış / Open Access)",
      "summary": "Metropolitan Sanat Müzesi tarafından CC0 kamu malı olarak yayımlanan, kâğıt dokusu, mürekkep kalınlığı ve tezhip pigmentlerinin renk kalibrasyonlu tam levha çekimi.",
      "summaryEn": "Color-calibrated CC0 full conservation photograph of Sultan Süleiman’s illuminated tughra from The Metropolitan Museum of Art.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DP234753.jpg/960px-Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DP234753.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DP234753.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3901,
      "imageHeight": 3318,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP234753.jpg",
      "tags": [
        "Tuğra",
        "Tezhip",
        "Konservasyon",
        "Metropolitan Museum"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 40.7794,
        "lng": -73.9632,
        "place": "New York",
        "placeEn": "New York"
      },
      "journey": [
        {
          "lat": 41.0082,
          "lng": 28.9784,
          "place": "İstanbul",
          "placeEn": "Istanbul",
          "period": "y. 1555",
          "periodEn": "y. 1555",
          "role": "origin",
          "note": "Topkapı Sarayı’nda Kanuni Sultan Süleyman adına hazırlandı.",
          "noteEn": "Created in Istanbul for Sultan Süleiman I."
        },
        {
          "lat": 40.7794,
          "lng": -73.9632,
          "place": "New York",
          "placeEn": "New York",
          "period": "Günümüz",
          "periodEn": "Present",
          "role": "current",
          "note": "The Metropolitan Museum of Art (New York) CC0 açık erişim koleksiyonunda korunmaktadır.",
          "noteEn": "Preserved in The Metropolitan Museum of Art (New York) CC0 Open Access collection."
        }
      ],
      "transcription": "Kanuni Sultan Süleyman'ın tezhipli müstakil tuğrası: 'Selim Şah Han oğlu Süleyman Şah, daima muzaffer'.",
      "transcriptSource": "The Metropolitan Museum of Art (Acc. 38.149.2) & Kanonik Osmanlı Tuğra Paleografyası",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Metropolitan Museum of Art (38.149.2) koleksiyonundaki Kanuni Sultan Süleyman tuğrasının kanonik hat okuması, tuğranın anatomik bileşenlerini kapsayan ana levha alanına hizalanmıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The canonical paleographic reading of Sultan Süleyman I's illuminated tughra (Met Museum 38.149.2) is aligned to the main calligraphic field of the conservation plate. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art",
            "kind": "primary",
            "section": "Acc. 38.149.2 (DP234753)",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP234753.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-070-l1",
          "label": "Kanuni Sultan Süleyman Tuğrası",
          "labelEn": "Tughra of Sultan Süleyman the Magnificent",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-070-t1",
              "original": "سليمان شاه",
              "translit": "Süleymân Şâh",
              "modernTr": "Süleyman Şah",
              "modernEn": "Süleyman Shah",
              "note": "Kanuni Sultan Süleyman (salt. 1520–1566); tuğranın tabanındaki sere bölümünün ana unsurudur.",
              "spatialNote": "Kanuni Sultan Süleyman'ın lacivert ve altın tezhipli tuğrası tam koruma çekimi (yalnızca tuğra gövdesi; üst davet başlığı ve alttaki eğik hat satırı hariç).",
              "bbox": [
                0.52,
                0.7,
                0.13,
                0.088
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP234753.jpg"
            },
            {
              "id": "doc-070-t2",
              "original": "بن سليم شاه خان",
              "translit": "bin Selîm Şâh Hân",
              "modernTr": "Selim Şah Han oğlu",
              "modernEn": "son of Selim Shah Khan",
              "note": "Babası Yavuz Sultan Selim'e (salt. 1512–1520) nisbeti ifade eder.",
              "spatialNote": "Kanuni Sultan Süleyman'ın lacivert ve altın tezhipli tuğrası tam koruma çekimi (yalnızca tuğra gövdesi; üst davet başlığı ve alttaki eğik hat satırı hariç).",
              "bbox": [
                0.515,
                0.6,
                0.135,
                0.09
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP234753.jpg"
            },
            {
              "id": "doc-070-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Üç dikey tuğ, zülfe ve iç içe iki beyze kıvrımının çevrelediği zafer duası.",
              "spatialNote": "Kanuni Sultan Süleyman'ın lacivert ve altın tezhipli tuğrası tam koruma çekimi (yalnızca tuğra gövdesi; üst davet başlığı ve alttaki eğik hat satırı hariç).",
              "bbox": [
                0.355,
                0.525,
                0.145,
                0.125
              ],
              "basis": "published-edition",
              "sourceRef": "The Metropolitan Museum of Art, Tughra of Sultan Süleiman the Magnificent (ca. 1555–1560), Department of Islamic Art · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP234753.jpg"
            }
          ],
          "bbox": [
            0.085,
            0.2,
            0.91,
            0.608
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-071",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1817.M2",
      "title": "Sultan II. Mahmud’un Tuğralı Ferman-ı Hümâyunu (2 Eylül 1817)",
      "titleEn": "Imperial Firman of Sultan Mahmud II (2 September 1817)",
      "originalTitle": "Fermân-ı Hümâyun — Sultan II. Mahmud (H. 1232 / 1817)",
      "year": 1817,
      "dateDisplay": "2 Eylül 1817",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Firman",
      "creator": "Dîvân-ı Hümâyun (Sultan II. Mahmud)",
      "medium": "Âharlı kâğıt üzerine divanî hat ve padişah tuğrası",
      "language": "Osmanlı Türkçesi",
      "repository": "Osmanlı Ferman ve Beratları Koleksiyonu / Wikimedia Commons",
      "license": "Kamu Malı (Public Domain)",
      "summary": "2 Eylül 1817 tarihli, üst bölümünde Sultan II. Mahmud’un tuğrası ve altında düzenli divanî hat satırlarıyla kaleme alınmış resmî ferman-ı hümâyun.",
      "summaryEn": "Imperial firman issued on 2 September 1817 during the reign of Sultan Mahmud II, showcasing classical 19th-century Divani script and royal tughra.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/II._Mahmud%27un_Ferman%C4%B1_1817.jpg/960px-II._Mahmud%27un_Ferman%C4%B1_1817.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8c/II._Mahmud%27un_Ferman%C4%B1_1817.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1997,
      "imageHeight": 2795,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Mahmud%27un_Ferman%C4%B1_1817.jpg",
      "tags": [
        "Ferman",
        "II. Mahmud",
        "Divanî Hat",
        "19. Yüzyıl"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcription": "Sultan II. Mahmud'un 2 Eylül 1817 tarihli fermanının üst kısmında yer alan kanonik tuğra formülü ('Abdülhamid oğlu Mahmud Han, daima muzaffer'); alttaki divanî ferman gövdesinin metni kaynak kaydında verilmediğinden eklenmemiştir.",
      "transcriptSource": "Osmanlı Ferman ve Beratları (Devlet Arşivleri, 4. Baskı, 2021) & Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "T.C. Cumhurbaşkanlığı Devlet Arşivleri yayınıyla Sultan II. Mahmud'a ait olduğu doğrulanan 1817 tarihli fermanın yalnızca tepesindeki kanonik tuğra formülü çözümlenmiştir; alt satırların tam metni kaynak özetinde bulunmadığından eklenmemiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Only the canonical tughra of Sultan Mahmud II verified by the Turkish State Archives publication is transcribed for this 1817 firman; the lower diwani lines are omitted since no full transcription appears in the catalog metadata. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "T.C. Cumhurbaşkanlığı Devlet Arşivleri Başkanlığı, Osmanlı Ferman ve Beratları = Ottoman Fermans and Berats (Genişletilmiş 4. Baskı, İstanbul 2021, Yayın No: 11)",
            "kind": "primary",
            "section": "Ferman (2 Eylül 1817) — Tuğra",
            "url": "https://commons.wikimedia.org/wiki/File:II._Mahmud%27un_Ferman%C4%B1_1817.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-071-l1",
          "label": "Sultan II. Mahmud Tuğrası (Kanonik Formül)",
          "labelEn": "Tughra of Sultan Mahmud II (Canonical Formula)",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-071-t1",
              "original": "محمود خان",
              "translit": "Mahmûd Hân",
              "modernTr": "Mahmud Han",
              "modernEn": "Mahmud Khan",
              "note": "Sultan II. Mahmud (salt. 1808–1839); ferman 2 Eylül 1817 tarihlidir.",
              "spatialNote": "Üst altın tezhipli madalyonun alt merkezinde yer alan Sultan II. Mahmud tuğrası (sol üst hatt-ı hümâyun, çiçekli madalyonlar ve alttaki 11 ferman satırı hariç).",
              "basis": "published-edition",
              "sourceRef": "T.C. Cumhurbaşkanlığı Devlet Arşivleri Başkanlığı, Osmanlı Ferman ve Beratları = Ottoman Fermans and Berats (Genişletilmiş 4. Baskı, İstanbul 2021, Yayın No: 11) · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Mahmud%27un_Ferman%C4%B1_1817.jpg"
            },
            {
              "id": "doc-071-t2",
              "original": "بن عبد الحميد",
              "translit": "bin Abdülhamîd",
              "modernTr": "Abdülhamid oğlu",
              "modernEn": "son of Abdülhamid",
              "note": "Babası Sultan I. Abdülhamid'e nisbet.",
              "spatialNote": "Üst altın tezhipli madalyonun alt merkezinde yer alan Sultan II. Mahmud tuğrası (sol üst hatt-ı hümâyun, çiçekli madalyonlar ve alttaki 11 ferman satırı hariç).",
              "basis": "published-edition",
              "sourceRef": "T.C. Cumhurbaşkanlığı Devlet Arşivleri Başkanlığı, Osmanlı Ferman ve Beratları = Ottoman Fermans and Berats (Genişletilmiş 4. Baskı, İstanbul 2021, Yayın No: 11) · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Mahmud%27un_Ferman%C4%B1_1817.jpg"
            },
            {
              "id": "doc-071-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Kanonik zafer ve meşruiyet duası.",
              "spatialNote": "Üst altın tezhipli madalyonun alt merkezinde yer alan Sultan II. Mahmud tuğrası (sol üst hatt-ı hümâyun, çiçekli madalyonlar ve alttaki 11 ferman satırı hariç).",
              "basis": "published-edition",
              "sourceRef": "T.C. Cumhurbaşkanlığı Devlet Arşivleri Başkanlığı, Osmanlı Ferman ve Beratları = Ottoman Fermans and Berats (Genişletilmiş 4. Baskı, İstanbul 2021, Yayın No: 11) · Sultan II. Mahmud Tuğrası (Kanonik Formül)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:II._Mahmud%27un_Ferman%C4%B1_1817.jpg"
            }
          ],
          "bbox": [
            0.385,
            0.235,
            0.35,
            0.223
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-114",
      "databaseId": "db-economy",
      "referenceCode": "MKB.1760.M3",
      "title": "Sultan III. Mustafa Dönemi Osmanlı Sikkesi (Münzkabinett Berlin)",
      "titleEn": "Ottoman Coin of Sultan Mustafa III (Münzkabinett Berlin)",
      "originalTitle": "Sultan III. Mustafa Sikkesi — Konstantiniyye Darbı (Münzkabinett 5556649)",
      "year": 1760,
      "dateDisplay": "1757–1774 (III. Mustafa)",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Nümizmatik Belge",
      "documentTypeEn": "Numismatic Record",
      "creator": "Darphane-i Âmire (Konstantiniyye)",
      "medium": "Ön ve arka yüz yüksek çözünürlüklü sikke fotoğrafı",
      "language": "Osmanlı Türkçesi",
      "repository": "Münzkabinett, Staatliche Museen zu Berlin / Wikimedia Commons",
      "license": "Kamu Malı (Public Domain)",
      "summary": "18. yüzyılda Konstantiniyye Darphanesi’nde Sultan III. Mustafa adına darp edilen, ön yüzünde padişah tuğrası ve arka yüzünde darp yeri kaydı bulunan Berlin Nümizmatik Müzesi açık erişimli sikke kaydı.",
      "summaryEn": "Obverse and reverse archival record of an 18th-century Constantinople-minted coin of Sultan Mustafa III preserved at the Münzkabinett Berlin.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett%2C_Berlin_-_5556649.jpg/960px-Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett%2C_Berlin_-_5556649.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett%2C_Berlin_-_5556649.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1956,
      "imageHeight": 957,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg",
      "tags": [
        "Nümizmatik",
        "Darphane-i Âmire",
        "III. Mustafa",
        "İktisat Tarihi"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 52.52,
        "lng": 13.405,
        "place": "Berlin",
        "placeEn": "Berlin"
      },
      "transcription": "Sultan III. Mustafa dönemi Osmanlı gümüş sikkesi: Ön yüzde Sultan III. Mustafa'nın 2. tip tuğrası ('Ahmed oğlu Mustafa Han, daima muzaffer'); arka yüzde üstte darbedilen yıl [11]85 ve altta cülus yılı 1171 rakamları yer almaktadır.",
      "transcriptSource": "Münzkabinett, Staatliche Museen zu Berlin (Obj. 2382320 / 18252630) & KM 321.2",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Ön yüz için Berlin Münzkabinett kataloğunda doğrulanan Sultan III. Mustafa tuğrasının kanonik okunuşu, arka yüz için ise katalogda açıkça belirtilen üst darphane yılı ([11]85) ve alt cülus yılı (1171) ibareleri yan yana iki sikke yüzüne doğrudan hizalanmıştır; darphane adı ('Kostantiniyye' / 'İslambol') katalog özetinde belirtilmediğinden eklenmemiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The obverse transcribes the canonical tughra of Sultan Mustafa III attested in the Münzkabinett Berlin catalog, while the reverse transcribes the explicit regnal/mint year ([11]85) and accession year (1171) numerals noted in the catalog; the exact mint epithet (Kostantiniyye vs. Islambol) is omitted as unspecified in the source excerpt. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010)",
            "kind": "primary",
            "section": "Obj. 2382320 (IKMK 18252630) / S. 1296 Nr. 321.2",
            "url": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-114-l1",
          "label": "Ön Yüz — III. Mustafa Tuğrası",
          "labelEn": "Obverse — Tughra of Mustafa III",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-114-t1",
              "original": "مصطفى خان",
              "translit": "Mustafâ Hân",
              "modernTr": "Mustafa Han",
              "modernEn": "Mustafa Khan",
              "note": "Sultan III. Mustafa (salt. 1757–1774 / H. 1171–1187); 2. tip sikke tuğrası.",
              "spatialNote": "Sol taraftaki ön yüz sikke diski; merkezde Sultan III. Mustafa tuğrası yer alır.",
              "basis": "published-edition",
              "sourceRef": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010) · Ön Yüz — III. Mustafa Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
            },
            {
              "id": "doc-114-t2",
              "original": "بن أحمد",
              "translit": "bin Ahmed",
              "modernTr": "Ahmed oğlu",
              "modernEn": "son of Ahmed",
              "note": "Babası Sultan III. Ahmed'e (salt. 1703–1730) nisbet.",
              "spatialNote": "Sol taraftaki ön yüz sikke diski; merkezde Sultan III. Mustafa tuğrası yer alır.",
              "basis": "published-edition",
              "sourceRef": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010) · Ön Yüz — III. Mustafa Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
            },
            {
              "id": "doc-114-t3",
              "original": "المظفر دائما",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "1703 sonrası büyük gümüş kuruş sikkelerinde standartlaşan tuğra dua ibaresi.",
              "spatialNote": "Sol taraftaki ön yüz sikke diski; merkezde Sultan III. Mustafa tuğrası yer alır.",
              "basis": "published-edition",
              "sourceRef": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010) · Ön Yüz — III. Mustafa Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
            }
          ],
          "bbox": [
            0.015,
            0.025,
            0.467,
            0.943
          ]
        },
        {
          "id": "doc-114-l2",
          "label": "Arka Yüz — Darb ve Cülus Tarihleri",
          "labelEn": "Reverse — Minting & Accession Dates",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "doc-114-t4",
              "original": "٨٥",
              "translit": "[11]85",
              "modernTr": "(H. 11)85 darbediliş yılı",
              "modernEn": "Mint year (AH 11)85",
              "note": "Münzkabinett kataloğuna göre arka yüzün üst kısmında yer alan Hicrî [11]85 (M. 1771–1772) darbediliş tarihinin son iki hanesi.",
              "spatialNote": "Sağ taraftaki arka yüz sikke diski; üstte ٨٥ (cülus/saltanat yılı), ortada 'darb fî İslambol', altta ١١٧١ (H. 1171) tarihi okunur.",
              "bbox": [
                0.71,
                0.16,
                0.095,
                0.095
              ],
              "basis": "published-edition",
              "sourceRef": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010) · Arka Yüz — Darb ve Cülus Tarihleri",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
            },
            {
              "id": "doc-114-t5",
              "original": "١١٧١",
              "translit": "1171",
              "modernTr": "H. 1171 cülus yılı",
              "modernEn": "Accession year AH 1171",
              "note": "Arka yüzün alt kısmında yer alan Sultan III. Mustafa'nın tahta çıkış yılı (M. 1757).",
              "spatialNote": "Sağ taraftaki arka yüz sikke diski; üstte ٨٥ (cülus/saltanat yılı), ortada 'darb fî İslambol', altta ١١٧١ (H. 1171) tarihi okunur.",
              "bbox": [
                0.7,
                0.65,
                0.11,
                0.11
              ],
              "basis": "published-edition",
              "sourceRef": "Münzkabinett, Staatliche Museen zu Berlin — Osmanen: Mustafa III.; G. S. Cuhaj & T. Michael, Standard Catalog of World Coins 1701–1800, 5. Auflage (2010) · Arka Yüz — Darb ve Cülus Tarihleri",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osmanen-_Mustafa_III._-_M%C3%BCnzkabinett,_Berlin_-_5556649.jpg"
            }
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-128",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1700.128",
      "title": "Sultan III. Ahmed'e Ait Tuğra-yı Hümâyun",
      "titleEn": "Imperial Tughra of Sultan Ahmed III",
      "year": 1700,
      "dateDisplay": "1700",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Imperial Monogram (Tughra)",
      "creator": "Dîvân-ı Hümâyun Kâtibi",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Arapça / Osmanlı Türkçesi",
      "repository": "Topkapı Sarayı Müzesi Kütüphanesi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Osmanlı Padişahı III. Ahmed'e ait tuğrayı taşıyan ve 16. yüzyıl Safevî dönemine tarihlenen bir Fal-ı Kur'ân sayfasının arka yüzünde yer alan belgedir. Topkapı Sarayı Müzesi Kütüphanesi koleksiyonunda bulunmaktadır.",
      "summaryEn": "Imperial tughra of Ottoman Sultan Ahmed III appearing on the verso of a 16th-century Safavid Persian Fal-i Qur'an single-sheet fragment. Preserved in the Topkapı Palace Museum Library.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Tughra_of_Sultan_Ahmed_III_WDL6785.png/960px-Tughra_of_Sultan_Ahmed_III_WDL6785.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Tughra_of_Sultan_Ahmed_III_WDL6785.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1024,
      "imageHeight": 1682,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png",
      "tags": [
        "Tuğra",
        "III. Ahmed",
        "Topkapı Sarayı",
        "Osmanlı Diplomatikası"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0115,
        "lng": 28.9833,
        "place": "İstanbul, Türkiye",
        "placeEn": "Istanbul, Turkey"
      },
      "transcription": "Sultan III. Ahmed'in kanonik tuğra ibaresi: \"Ahmed bin Mehmed Han el-muzaffer dâimâ\" (IV. Mehmed Han oğlu Ahmed, daima muzaffer).",
      "transcriptSource": "Topkapı Sarayı Müzesi Kütüphanesi (WDL 6785) ve Osmanlı Diplomatikası Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Metin, Topkapı Sarayı Müzesi Kütüphanesi (WDL 6785) kaydındaki Sultan III. Ahmed teşhisi esas alınarak Osmanlı padişah tuğralarının kanonik diplomatik formülüne dayanır; bölge, yapraktaki tuğranın sere, beyze ve tuğ anatomisi üzerine hizalanmıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The text follows the canonical Ottoman imperial tughra formula for Sultan Ahmed III as identified in the Topkapı Palace Museum Library record (WDL 6785); the bounding region is aligned to the calligraphic anatomy (sere, beyze, and tuğ) of the tughra on the folio. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Topkapı Sarayı Müzesi Kütüphanesi / World Digital Library, Tughra of Sultan Ahmed III",
            "kind": "primary",
            "section": "WDL 6785",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları; TDV İslâm Ansiklopedisi, 'Tuğra' maddesi",
            "kind": "secondary",
            "section": "III. Ahmed tuğra formülü",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-128-l1",
          "label": "Sultan III. Ahmed Tuğrası",
          "labelEn": "Tughra of Sultan Ahmed III",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-128-t1",
              "original": "أحمد",
              "translit": "Ahmed",
              "modernTr": "Sultan III. Ahmed",
              "modernEn": "Sultan Ahmed III",
              "note": "Padişahın adı tuğranın alt kısmındaki sere (kürsü) bölümünün sağ tarafında yer alır.",
              "spatialNote": "Dikey kâğıdın yalnızca alt üçte birlik bölümünde yer alan Sultan III. Ahmed'in siyah mürekkepli tuğrası (üstteki boş kâğıt alanı hariç).",
              "bbox": [
                0.32,
                0.865,
                0.23,
                0.052
              ],
              "basis": "official-text",
              "sourceRef": "Topkapı Sarayı Müzesi Kütüphanesi / World Digital Library, Tughra of Sultan Ahmed III · Sultan III. Ahmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png"
            },
            {
              "id": "doc-128-t2",
              "original": "بن محمد خان",
              "translit": "bin Mehmed Hân",
              "modernTr": "IV. Mehmed Han oğlu",
              "modernEn": "son of Mehmed Khan",
              "note": "Nesep ibaresi III. Ahmed'in babası Sultan IV. Mehmed'i ve hanedan unvanını belirtir.",
              "spatialNote": "Dikey kâğıdın yalnızca alt üçte birlik bölümünde yer alan Sultan III. Ahmed'in siyah mürekkepli tuğrası (üstteki boş kâğıt alanı hariç).",
              "bbox": [
                0.325,
                0.805,
                0.22,
                0.055
              ],
              "basis": "official-text",
              "sourceRef": "Topkapı Sarayı Müzesi Kütüphanesi / World Digital Library, Tughra of Sultan Ahmed III · Sultan III. Ahmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png"
            },
            {
              "id": "doc-128-t3",
              "original": "المظفر دائماً",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer (zafer kazanan)",
              "modernEn": "ever victorious",
              "note": "Osmanlı tuğralarının sol üst istifinde ve kol uzantılarında yer alan klasikleşmiş dua ibaresidir.",
              "spatialNote": "Dikey kâğıdın yalnızca alt üçte birlik bölümünde yer alan Sultan III. Ahmed'in siyah mürekkepli tuğrası (üstteki boş kâğıt alanı hariç).",
              "bbox": [
                0.205,
                0.745,
                0.115,
                0.055
              ],
              "basis": "official-text",
              "sourceRef": "Topkapı Sarayı Müzesi Kütüphanesi / World Digital Library, Tughra of Sultan Ahmed III · Sultan III. Ahmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_of_Sultan_Ahmed_III_WDL6785.png"
            }
          ],
          "bbox": [
            0.08,
            0.645,
            0.798,
            0.275
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-130",
      "databaseId": "db-firmans",
      "referenceCode": "MET.DT457",
      "title": "Kanuni Sultan Süleyman'ın Tuğra-yı Hümâyunu",
      "titleEn": "Official Tughra of Sultan Süleyman the Magnificent",
      "year": 1520,
      "dateDisplay": "1520",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Imperial Monogram (Tughra)",
      "creator": "Dîvân-ı Hümâyun Kâtibi",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "The Metropolitan Museum of Art (CC0)",
      "license": "Kamu Malı (CC0 1.0)",
      "summary": "1520-1566 yılları arasında hüküm süren Osmanlı Padişahı Kanuni Sultan Süleyman'ın resmî mühür ve imzası niteliğindeki tuğrasıdır. Metropolitan Sanat Müzesi koleksiyonunda yer almaktadır.",
      "summaryEn": "Official tughra (imperial signature) of Ottoman Sultan Süleyman the Magnificent (r. 1520–1566), cataloged around 1520. Preserved in the Metropolitan Museum of Art collection.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DT457.jpg/960px-Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DT457.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/d/db/Tughra_%28Official_Signature%29_of_Sultan_S%C3%BCleiman_the_Magnificent_%28r._1520%E2%80%9366%29_MET_DT457.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3809,
      "imageHeight": 3045,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg",
      "tags": [
        "Tuğra",
        "Kanuni Sultan Süleyman",
        "Osmanlı Diplomatikası",
        "16. Yüzyıl"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 40.7794,
        "lng": -73.9632,
        "place": "New York, ABD",
        "placeEn": "New York, USA"
      },
      "transcription": "Kanuni Sultan Süleyman'ın tezhipli tuğrasının kanonik okunuşu: \"Süleymân Şâh bin Selîm Şâh Hân el-muzaffer dâimâ\".",
      "transcriptSource": "The Metropolitan Museum of Art (38.149.1) ve Osmanlı Diplomatikası Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Metin, Metropolitan Museum of Art (env. 38.149.1) katalog kaydı ve Osmanlı diplomatikası geleneğindeki Kanuni Sultan Süleyman kanonik tuğra formülüne dayanır; alan, tezhipli tuğra gövdesinin tüm anatomisini kapsar. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The text follows the canonical Ottoman tughra formula for Sultan Süleyman I as documented in the Metropolitan Museum of Art catalog (acc. no. 38.149.1) and Ottoman diplomatics; the region maps to the full calligraphic anatomy of the illuminated tughra. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Metropolitan Museum of Art, Tughra (Official Signature) of Sultan Süleiman the Magnificent",
            "kind": "primary",
            "section": "Accession no. 38.149.1 (DT457)",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları; TDV İslâm Ansiklopedisi, 'Tuğra' maddesi",
            "kind": "secondary",
            "section": "I. Süleyman tuğra formülü",
            "url": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-130-l1",
          "label": "Kanuni Sultan Süleyman Tuğrası",
          "labelEn": "Tughra of Sultan Süleyman the Magnificent",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-130-t1",
              "original": "سليمان شاه",
              "translit": "Süleymân Şâh",
              "modernTr": "Sultan Süleyman Şah",
              "modernEn": "Sultan Süleyman Shah",
              "note": "Yavuz Sultan Selim'den itibaren tuğralarda görülen 'Şâh' unvanı burada padişah adıyla birlikte yer alır.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrası (tuğ, beyze, sere ve kollar; üst kenar boşluğu ve sol alttaki altın konturlu satır hariç).",
              "bbox": [
                0.525,
                0.708,
                0.135,
                0.095
              ],
              "basis": "official-text",
              "sourceRef": "The Metropolitan Museum of Art, Tughra (Official Signature) of Sultan Süleiman the Magnificent · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg"
            },
            {
              "id": "doc-130-t2",
              "original": "بن سليم شاه خان",
              "translit": "bin Selîm Şâh Hân",
              "modernTr": "Selim Şah Han oğlu",
              "modernEn": "son of Selim Shah Khan",
              "note": "Babası I. Selim'in (Yavuz) adını ve hanedan unvanını belirtir.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrası (tuğ, beyze, sere ve kollar; üst kenar boşluğu ve sol alttaki altın konturlu satır hariç).",
              "bbox": [
                0.52,
                0.605,
                0.14,
                0.095
              ],
              "basis": "official-text",
              "sourceRef": "The Metropolitan Museum of Art, Tughra (Official Signature) of Sultan Süleiman the Magnificent · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg"
            },
            {
              "id": "doc-130-t3",
              "original": "المظفر دائماً",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Tezhipli tuğranın üst istif ve sağa uzanan kol (hançer) kısmında yer alan dua cümlesidir.",
              "spatialNote": "Kanuni Sultan Süleyman'ın tezhipli tuğrası (tuğ, beyze, sere ve kollar; üst kenar boşluğu ve sol alttaki altın konturlu satır hariç).",
              "bbox": [
                0.355,
                0.515,
                0.15,
                0.135
              ],
              "basis": "official-text",
              "sourceRef": "The Metropolitan Museum of Art, Tughra (Official Signature) of Sultan Süleiman the Magnificent · Kanuni Sultan Süleyman Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DT457.jpg"
            }
          ],
          "bbox": [
            0.07,
            0.138,
            0.925,
            0.688
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-134",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1789.135",
      "title": "Sultan III. Selim Tuğralı Hat Levhası (SHM 15609)",
      "titleEn": "Panel with the Tughra of Sultan Selim III (SHM 15609)",
      "year": 1789,
      "dateDisplay": "1789",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Hat Levhası",
      "documentTypeEn": "Calligraphic Panel",
      "creator": "Mîr İdris Ali",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "Wikimedia Commons Açık Tarih Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Mîr İdris Ali tarafından 1789-1807 yılları arasında talik ve sülüs hatlarıyla hazırlanan, Sultan III. Selim'in tuğrasını içeren levhadır. Sadberk Hanım Müzesi koleksiyonunda (env. 15609) yer almaktadır.",
      "summaryEn": "Calligraphic panel featuring the tughra of Sultan Selim III, executed in ta'liq and thuluth scripts by Mir Idris Ali between 1789 and 1807. Held at the Sadberk Hanım Museum (inv. 15609).",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Panel_with_the_tugra_of_sultan_Selim_III_%28SHM_15609%29.jpg/960px-Panel_with_the_tugra_of_sultan_Selim_III_%28SHM_15609%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Panel_with_the_tugra_of_sultan_Selim_III_%28SHM_15609%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 3571,
      "imageHeight": 2199,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg",
      "tags": [
        "Tuğra",
        "III. Selim",
        "Hat Levhası",
        "Sadberk Hanım Müzesi"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcription": "Mîr İdris Ali tarafından hazırlanan hat levhasındaki Sultan III. Selim tuğrasının kanonik okunuşu: \"Selîm Hân bin Mustafâ el-muzaffer dâimâ\".",
      "transcriptSource": "Sadberk Hanım Müzesi (SHM 15609) ve Osmanlı Diplomatikası Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Metin, Sadberk Hanım Müzesi (env. 15609) kaydında Sultan III. Selim'e ait olduğu belirtilen katı'/hat levhasındaki kanonik tuğra formülüne dayanır; ek çevre yazıları kaynak metinde verilmediğinden yalnızca kanonik tuğra transkribe edilmiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The text records the canonical Ottoman tughra formula for Sultan Selim III on the calligraphic panel documented in the Sadberk Hanım Museum (inv. 15609); unverified subsidiary inscriptions are omitted. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Sadberk Hanım Müzesi, Panel with the Tughra of Sultan Selim III (Mîr İdris Ali)",
            "kind": "primary",
            "section": "SHM 15609",
            "url": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları; TDV İslâm Ansiklopedisi, 'Tuğra' maddesi",
            "kind": "secondary",
            "section": "III. Selim tuğra formülü",
            "url": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-134-l1",
          "label": "Sultan III. Selim Tuğrası",
          "labelEn": "Tughra of Sultan Selim III",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-134-t1",
              "original": "سليم خان",
              "translit": "Selîm Hân",
              "modernTr": "Sultan III. Selim Han",
              "modernEn": "Sultan Selim III Khan",
              "note": "1789–1807 yılları arasında hüküm süren Sultan III. Selim'in adı ve han unvanı.",
              "spatialNote": "Levhanın sol-orta yarısındaki Sultan III. Selim tuğrası (sağdaki yaldızlı köşk tasviri, sol üst çiçek süslemesi ve sol alt imza kartuşu hariç; sere alt katmanı Selîm Hân, orta katman bin Mustafâ, iç beyze el-muzaffer dâimâ).",
              "bbox": [
                0.425,
                0.765,
                0.17,
                0.115
              ],
              "basis": "official-text",
              "sourceRef": "Sadberk Hanım Müzesi, Panel with the Tughra of Sultan Selim III (Mîr İdris Ali) · Sultan III. Selim Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg"
            },
            {
              "id": "doc-134-t2",
              "original": "بن مصطفى",
              "translit": "bin Mustafâ",
              "modernTr": "III. Mustafa oğlu",
              "modernEn": "son of Mustafa",
              "note": "Sultan III. Selim'in babası Sultan III. Mustafa'ya nisbetidir.",
              "spatialNote": "Levhanın sol-orta yarısındaki Sultan III. Selim tuğrası (sağdaki yaldızlı köşk tasviri, sol üst çiçek süslemesi ve sol alt imza kartuşu hariç; sere alt katmanı Selîm Hân, orta katman bin Mustafâ, iç beyze el-muzaffer dâimâ).",
              "bbox": [
                0.42,
                0.635,
                0.17,
                0.12
              ],
              "basis": "official-text",
              "sourceRef": "Sadberk Hanım Müzesi, Panel with the Tughra of Sultan Selim III (Mîr İdris Ali) · Sultan III. Selim Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg"
            },
            {
              "id": "doc-134-t3",
              "original": "المظفر دائماً",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Osmanlı tuğralarında standart dua formülü; Mîr İdris Ali bu levhada tuğra formunu bezemeli bir kompozisyonla işlemiştir.",
              "spatialNote": "Levhanın sol-orta yarısındaki Sultan III. Selim tuğrası (sağdaki yaldızlı köşk tasviri, sol üst çiçek süslemesi ve sol alt imza kartuşu hariç; sere alt katmanı Selîm Hân, orta katman bin Mustafâ, iç beyze el-muzaffer dâimâ).",
              "bbox": [
                0.255,
                0.515,
                0.155,
                0.15
              ],
              "basis": "official-text",
              "sourceRef": "Sadberk Hanım Müzesi, Panel with the Tughra of Sultan Selim III (Mîr İdris Ali) · Sultan III. Selim Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panel_with_the_tugra_of_sultan_Selim_III_(SHM_15609).jpg"
            }
          ],
          "bbox": [
            0.165,
            0.125,
            0.44,
            0.761
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-139",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1648.140",
      "title": "Sultan IV. Mehmed'in Ramazan 1092 (1681) Tarihli Fermanı",
      "titleEn": "Firman of Sultan Mehmed IV Dated Ramadan AH 1092 (1681)",
      "year": 1648,
      "dateDisplay": "1648",
      "location": "Anadolu",
      "region": "Anadolu",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Edict",
      "creator": "Christies.com",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "Wikimedia Commons Açık Tarih Arşivi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Ramazan 1092 (Eylül-Ekim 1681) tarihli, altın, kırmızı ve siyah divanî hatla yedi satır hâlinde yazılmış Sultan IV. Mehmed fermanıdır.",
      "summaryEn": "Firman of Sultan Mehmed IV dated Ramadan AH 1092 (September–October 1681), written on paper in seven lines of gold, red, and black diwani script.",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/A_firman_of_Sultan_Mehmed_IV_%28r._1648-87%29%2C_Ottoman_Turkey%2C_dated_September-October_1681.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/A_firman_of_Sultan_Mehmed_IV_%28r._1648-87%29%2C_Ottoman_Turkey%2C_dated_September-October_1681.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 785,
      "imageHeight": 2000,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg",
      "tags": [
        "Ferman",
        "IV. Mehmed",
        "Divanî Hat",
        "1681"
      ],
      "originCoords": {
        "lat": 39.1,
        "lng": 34.9,
        "place": "Anadolu",
        "placeEn": "Anatolia"
      },
      "currentCoords": {
        "lat": 39.1,
        "lng": 34.9,
        "place": "Anadolu",
        "placeEn": "Anatolia"
      },
      "transcription": "Ramazan 1092 (1681) tarihli fermanın başındaki Sultan IV. Mehmed tuğrasının kanonik okunuşu: \"Şâh Mehmed bin İbrâhîm Hân el-muzaffer dâimâ\".",
      "transcriptSource": "Christie's Müzayede Kataloğu (113916) ve Osmanlı Diplomatikası Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Fermanın üst kısmındaki tezhipli tuğra, katalogda Sultan IV. Mehmed'e ait olarak tanımlandığından kanonik Osmanlı tuğra formülüne göre transkribe edilmiştir; alttaki 7 satırlık divani ferman metninin tam Osmanlıca transkripsiyonu kaynakta bulunmadığından kapsam dışı bırakılmıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The illuminated tughra at the head of the firman is transcribed using the canonical Ottoman formula for Sultan Mehmed IV as identified in the catalog; the 7-line diwani decree body below is omitted because no primary Ottoman transcription is provided in the source. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Christie's, Firman of Sultan Mehmed IV dated Ramadan AH 1092 / September–October 1681",
            "kind": "primary",
            "section": "Lot 43 / 113916",
            "url": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları; TDV İslâm Ansiklopedisi, 'Tuğra' maddesi",
            "kind": "secondary",
            "section": "IV. Mehmed tuğra formülü",
            "url": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-139-l1",
          "label": "Ferman Başlığı — Sultan IV. Mehmed Tuğrası",
          "labelEn": "Firman Header — Tughra of Sultan Mehmed IV",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-139-t1",
              "original": "شاه محمد",
              "translit": "Şâh Mehmed",
              "modernTr": "Sultan IV. Mehmed Şah",
              "modernEn": "Sultan Mehmed IV Shah",
              "note": "1648–1687 yılları arasında hüküm süren IV. Mehmed'in tuğrasındaki şah unvanı ve adı.",
              "spatialNote": "Fermanın üst tepelik alanı içindeki Sultan IV. Mehmed tuğrası (üst çiçekli tepelik ve alttaki uzun divani metin gövdesi hariç).",
              "basis": "official-text",
              "sourceRef": "Christie's, Firman of Sultan Mehmed IV dated Ramadan AH 1092 / September–October 1681 · Ferman Başlığı — Sultan IV. Mehmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg"
            },
            {
              "id": "doc-139-t2",
              "original": "بن إبراهيم خان",
              "translit": "bin İbrâhîm Hân",
              "modernTr": "Sultan İbrahim Han oğlu",
              "modernEn": "son of Ibrahim Khan",
              "note": "Babası Sultan İbrahim'i ve hanedan unvanını belirten nesep kaydıdır.",
              "spatialNote": "Fermanın üst tepelik alanı içindeki Sultan IV. Mehmed tuğrası (üst çiçekli tepelik ve alttaki uzun divani metin gövdesi hariç).",
              "basis": "official-text",
              "sourceRef": "Christie's, Firman of Sultan Mehmed IV dated Ramadan AH 1092 / September–October 1681 · Ferman Başlığı — Sultan IV. Mehmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg"
            },
            {
              "id": "doc-139-t3",
              "original": "المظفر دائماً",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Fermanın altındaki divani metne tasdik ve hüküm geçerliliği kazandıran tuğra dua ibaresidir.",
              "spatialNote": "Fermanın üst tepelik alanı içindeki Sultan IV. Mehmed tuğrası (üst çiçekli tepelik ve alttaki uzun divani metin gövdesi hariç).",
              "basis": "official-text",
              "sourceRef": "Christie's, Firman of Sultan Mehmed IV dated Ramadan AH 1092 / September–October 1681 · Ferman Başlığı — Sultan IV. Mehmed Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_firman_of_Sultan_Mehmed_IV_(r._1648-87),_Ottoman_Turkey,_dated_September-October_1681.jpg"
            }
          ],
          "bbox": [
            0.19,
            0.16,
            0.65,
            0.165
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-141",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1481.142",
      "title": "Karaman Sancakbeyi Cem Sultan'ın Fermanı (1481)",
      "titleEn": "Firman of Cem Sultan as Sancakbey of Karaman (1481)",
      "year": 1481,
      "dateDisplay": "1481",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Ferman",
      "documentTypeEn": "Imperial Edict",
      "creator": "Unbekannter osmanischer Schreiber",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "Topkapı Sarayı Müzesi Kütüphanesi",
      "license": "Kamu Malı (Public Domain)",
      "summary": "Babası Sultan II. Mehmed'in vefatından yaklaşık iki hafta sonra, Mayıs 1481'de Karaman Sancakbeyi Cem Sultan'ın komşu sancakların kadı ve sancakbeylerinden destek istediği fermandır. Topkapı Sarayı Müzesi Kütüphanesi'nde saklanmaktadır.",
      "summaryEn": "Firman issued in May 1481 by Cem Sultan as Sancakbey of Karaman, about two weeks after the death of his father Sultan Mehmed II, requesting support from neighboring kadis and sancakbeys. Held in the Topkapı Palace Museum Library.",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Ferman_Cem_Sultan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/2/28/Ferman_Cem_Sultan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 780,
      "imageHeight": 2049,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ferman_Cem_Sultan.jpg",
      "tags": [
        "Ferman",
        "Cem Sultan",
        "Karaman",
        "Topkapı Sarayı"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0115,
        "lng": 28.9833,
        "place": "İstanbul, Türkiye",
        "placeEn": "Istanbul, Turkey"
      },
      "transcription": "Karaman Sancakbeyi Cem Sultan'ın Mayıs 1481 tarihli fermanının üstündeki saltanat iddiası taşıyan tuğrası: 'Mehmed Han oğlu Cem, daima muzaffer'.",
      "transcriptSource": "Topkapı Sarayı Müzesi Arşivi Kaydı (rawText Tuğra Transkripsiyonu)",
      "transcriptProvenance": {
        "textBasis": "archival-facsimile",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Topkapı Sarayı Arşivi kaydında açıkça transkribe edilen ('Cem b. Meḥemmed Ḫān muẓaffer dāʾimā') tuğra ibaresi belgenin üst tuğra alanına hizalanmıştır; alt gövde metninin satır içi tam transkripsiyonu kaynakta yer almadığından eklenmemiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The tughra formula explicitly transcribed in the Topkapı Palace Archives metadata ('Cem b. Meḥemmed Ḫān muẓaffer dāʾimā') is mapped to the upper tughra zone; the lower decree body is omitted as only summarized in the catalog description. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Topkapı Sarayı Müzesi Arşivi — Karaman Sancakbeyi Cem Sultan Fermanı (Mayıs 1481)",
            "kind": "primary",
            "section": "Tuğra (Üst Bölüm)",
            "url": "https://commons.wikimedia.org/wiki/File:Ferman_Cem_Sultan.jpg"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-141-l1",
          "label": "Cem Sultan Tuğrası",
          "labelEn": "Tughra of Cem Sultan",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-141-t1",
              "original": "جم",
              "translit": "Cem",
              "modernTr": "Cem",
              "modernEn": "Cem",
              "note": "Fatih Sultan Mehmed'in oğlu Şehzade Cem Sultan; Mayıs 1481'de saltanat iddiasıyla ferman çıkarmıştır.",
              "spatialNote": "Fermanın üst-orta bölümünde, ilk divani satırın hemen yukarısındaki Cem Sultan'ın siyah mürekkepli tuğrası (üst boş kâğıt ve alttaki 10 satırlık metin hariç).",
              "basis": "archival-facsimile",
              "sourceRef": "Topkapı Sarayı Müzesi Arşivi — Karaman Sancakbeyi Cem Sultan Fermanı (Mayıs 1481) · Cem Sultan Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ferman_Cem_Sultan.jpg"
            },
            {
              "id": "doc-141-t2",
              "original": "بن محمد خان",
              "translit": "bin Mehemmed Hân",
              "modernTr": "Mehmed Han oğlu",
              "modernEn": "son of Mehmed Khan",
              "note": "Babası II. Mehmed'e (Fatih Sultan Mehmed) nisbet; saltanat meşruiyeti vurgusu taşır.",
              "spatialNote": "Fermanın üst-orta bölümünde, ilk divani satırın hemen yukarısındaki Cem Sultan'ın siyah mürekkepli tuğrası (üst boş kâğıt ve alttaki 10 satırlık metin hariç).",
              "basis": "archival-facsimile",
              "sourceRef": "Topkapı Sarayı Müzesi Arşivi — Karaman Sancakbeyi Cem Sultan Fermanı (Mayıs 1481) · Cem Sultan Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ferman_Cem_Sultan.jpg"
            },
            {
              "id": "doc-141-t3",
              "original": "مظفر دائما",
              "translit": "muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Topkapı arşiv kaydında 'muẓaffer dāʾimā' biçiminde okunan erken dönem tuğra dua formülü.",
              "spatialNote": "Fermanın üst-orta bölümünde, ilk divani satırın hemen yukarısındaki Cem Sultan'ın siyah mürekkepli tuğrası (üst boş kâğıt ve alttaki 10 satırlık metin hariç).",
              "basis": "archival-facsimile",
              "sourceRef": "Topkapı Sarayı Müzesi Arşivi — Karaman Sancakbeyi Cem Sultan Fermanı (Mayıs 1481) · Cem Sultan Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ferman_Cem_Sultan.jpg"
            }
          ],
          "bbox": [
            0.2,
            0.21,
            0.762,
            0.146
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-158",
      "databaseId": "db-firmans",
      "referenceCode": "FRM.1686.160",
      "title": "Sultan Abdülaziz'in Dizbağı Nişanı Çerçeveli Tuğrası",
      "titleEn": "Gartered Tughra of Sultan Abdülaziz",
      "year": 1686,
      "dateDisplay": "17. yüzyıl",
      "location": "İstanbul",
      "region": "Marmara",
      "documentType": "Tuğra",
      "documentTypeEn": "Imperial Monogram (Tughra)",
      "creator": "Rs-nourse",
      "medium": "Kâğıt üzerine mürekkep ve divanî hat (Arşiv taraması)",
      "language": "Osmanlı Türkçesi",
      "repository": "Wikimedia Commons Açık Tarih Arşivi",
      "license": "CC BY-SA 4.0 (Açık Lisans)",
      "summary": "St. George Şapeli'ndeki Dizbağı Nişanı şövalye levhasında yer aldığı şekliyle Sultan Abdülaziz'in Dizbağı kuşağıyla çevrelenmiş tuğrasıdır.",
      "summaryEn": "Garter-encircled tughra of Ottoman Sultan Abdülaziz, as displayed on his Order of the Garter stall plate in St. George's Chapel.",
      "thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Gartered_Tughra_of_Abd%C3%BClaziz%2C_Sultan_of_Ottoman_Empire.png/960px-Gartered_Tughra_of_Abd%C3%BClaziz%2C_Sultan_of_Ottoman_Empire.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Gartered_Tughra_of_Abd%C3%BClaziz%2C_Sultan_of_Ottoman_Empire.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 1158,
      "imageHeight": 1158,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png",
      "tags": [
        "Tuğra",
        "Sultan Abdülaziz",
        "Dizbağı Nişanı",
        "Osmanlı Diplomasisi"
      ],
      "originCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "currentCoords": {
        "lat": 41.0082,
        "lng": 28.9784,
        "place": "İstanbul",
        "placeEn": "Istanbul"
      },
      "transcription": "Sultan Abdülaziz'in Dizbağı Nişanı (Order of the Garter) şiarı \"Honi soit qui mal y pense\" ile çevrelenmiş kanonik tuğrası: \"Abdülazîz Hân bin Mahmûd el-muzaffer dâimâ\".",
      "transcriptSource": "St. George's Chapel Dizbağı Nişanı Arması Geleneği ve Osmanlı Diplomatikası Kanonik Tuğra Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Üst kuşak, Windsor St. George Şapeli'ndeki Dizbağı Nişanı (Order of the Garter) levhasının resmî Latince/Eski Fransızca şiarını; orta alan ise Osmanlı diplomatikasındaki Sultan Abdülaziz kanonik tuğra formülünü içermektedir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The upper band records the official Order of the Garter motto from Sultan Abdülaziz's Windsor stall plate, while the central band renders the canonical Ottoman tughra formula for Sultan Abdülaziz aligned to the calligraphic monogram. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate)",
            "kind": "primary",
            "section": "Order of the Garter Armorial",
            "url": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
          },
          {
            "citation": "Suha Umur, Osmanlı Padişah Tuğraları; TDV İslâm Ansiklopedisi, 'Tuğra' maddesi",
            "kind": "secondary",
            "section": "Sultan Abdülaziz tuğra formülü",
            "url": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-158-l1",
          "label": "Dizbağı Nişanı Şiarı (Üst Kemer)",
          "labelEn": "Order of the Garter Motto (Upper Band)",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "doc-158-t1",
              "original": "HONI SOIT",
              "translit": "Honi soit",
              "modernTr": "Utanç duysun / lanet olsun",
              "modernEn": "Shame upon him",
              "note": "Anglo-Norman Fransızcasıyla yazılmış Dizbağı Nişanı (Order of the Garter) resmî şiarının başlangıcı.",
              "spatialNote": "Mavi oval Dizbağı Nişanı kemeri üzerindeki altın yaldızlı şiar yazıları: sol yayda 'HONI SOIT', üst kemerde 'QUI MAL', sağ yayda 'Y PENSE'.",
              "bbox": [
                0.225,
                0.365,
                0.11,
                0.365
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Dizbağı Nişanı Şiarı (Üst Kemer)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            },
            {
              "id": "doc-158-t2",
              "original": "QUI MAL",
              "translit": "qui mal",
              "modernTr": "kötülük / kötü niyet",
              "modernEn": "who evil",
              "note": "Şiarın orta ibaresi; nişanın 1867'de Sultan Abdülaziz'e verilmesiyle arma levhasında kullanılmıştır.",
              "spatialNote": "Mavi oval Dizbağı Nişanı kemeri üzerindeki altın yaldızlı şiar yazıları: sol yayda 'HONI SOIT', üst kemerde 'QUI MAL', sağ yayda 'Y PENSE'.",
              "bbox": [
                0.345,
                0.265,
                0.375,
                0.11
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Dizbağı Nişanı Şiarı (Üst Kemer)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            },
            {
              "id": "doc-158-t3",
              "original": "Y PENSE",
              "translit": "y pense",
              "modernTr": "bunda arayana (böyle düşünene)",
              "modernEn": "thinks of it",
              "note": "Tam anlamıyla 'Bunda kötülük düşünen utansın' anlamına gelen şövalyelik nişanı sloganını tamamlar.",
              "spatialNote": "Mavi oval Dizbağı Nişanı kemeri üzerindeki altın yaldızlı şiar yazıları: sol yayda 'HONI SOIT', üst kemerde 'QUI MAL', sağ yayda 'Y PENSE'.",
              "bbox": [
                0.675,
                0.445,
                0.1,
                0.305
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Dizbağı Nişanı Şiarı (Üst Kemer)",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            }
          ]
        },
        {
          "id": "doc-158-l2",
          "label": "Sultan Abdülaziz Tuğrası",
          "labelEn": "Tughra of Sultan Abdülaziz",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-158-t4",
              "original": "عبد العزيز خان",
              "translit": "Abdülazîz Hân",
              "modernTr": "Sultan Abdülaziz Han",
              "modernEn": "Sultan Abdülaziz Khan",
              "note": "1861–1876 yılları arasında hüküm süren 32. Osmanlı padişahının adı ve han unvanı.",
              "spatialNote": "Merkezdeki kırmızı kalkan içinde beyaz-altın hatla işlenmiş Sultan Abdülaziz tuğrası.",
              "bbox": [
                0.465,
                0.565,
                0.125,
                0.058
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Sultan Abdülaziz Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            },
            {
              "id": "doc-158-t5",
              "original": "بن محمود",
              "translit": "bin Mahmûd",
              "modernTr": "II. Mahmud oğlu",
              "modernEn": "son of Mahmud",
              "note": "Sultan II. Mahmud'un oğlu olduğunu ifade eden nesep kaydıdır.",
              "spatialNote": "Merkezdeki kırmızı kalkan içinde beyaz-altın hatla işlenmiş Sultan Abdülaziz tuğrası.",
              "bbox": [
                0.465,
                0.505,
                0.125,
                0.058
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Sultan Abdülaziz Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            },
            {
              "id": "doc-158-t6",
              "original": "المظفر دائماً",
              "translit": "el-muzaffer dâimâ",
              "modernTr": "daima muzaffer",
              "modernEn": "ever victorious",
              "note": "Osmanlı tuğralarının geleneksel zafer ve teyit duasıdır.",
              "spatialNote": "Merkezdeki kırmızı kalkan içinde beyaz-altın hatla işlenmiş Sultan Abdülaziz tuğrası.",
              "bbox": [
                0.375,
                0.48,
                0.085,
                0.095
              ],
              "basis": "official-text",
              "sourceRef": "Wikimedia Commons, Gartered Tughra of Abdülaziz, Sultan of Ottoman Empire (St. George's Chapel stall plate) · Sultan Abdülaziz Tuğrası",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gartered_Tughra_of_Abd%C3%BClaziz,_Sultan_of_Ottoman_Empire.png"
            }
          ],
          "bbox": [
            0.355,
            0.382,
            0.305,
            0.29
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-436",
      "databaseId": "db-manuscripts",
      "referenceCode": "CMA.1968.246",
      "title": "Madalyon İçinde Boğaya Binen Doğancı Motifli Dokuma Parçası",
      "titleEn": "Textile Fragment with Falconer Riding a Bull in a Roundel",
      "year": 1100,
      "dateDisplay": "1100",
      "location": "Konya",
      "region": "İç Anadolu",
      "documentType": "Arşiv Belgesi",
      "documentTypeEn": "Archival Document",
      "creator": "Tarihsel Arşiv / Müellifi Bilinmiyor",
      "medium": "Silk: double cloth",
      "language": "Osmanlı Türkçesi",
      "repository": "Cleveland Museum of Art (CC0)",
      "license": "Kamu Malı (CC0 1.0)",
      "summary": "Yuvarlak madalyon içinde boğa süren bir doğancı figürünün işlendiği, Selçuklu dönemi İslam dokuma sanatını yansıtan 12. yüzyıl tekstil parçasıdır (Cleveland Sanat Müzesi).",
      "summaryEn": "12th-century Islamic textile fragment featuring a falconer riding a bull within a roundel, preserved in the Cleveland Museum of Art.",
      "thumbUrl": "https://openaccess-cdn.clevelandart.org/1968.246/1968.246_web.jpg",
      "imageUrl": "https://openaccess-cdn.clevelandart.org/1968.246/1968.246_print.jpg",
      "imageWidth": 3400,
      "imageHeight": 2550,
      "sourceUrl": "https://clevelandart.org/art/1968.246",
      "tags": [
        "Selçuklu Tekstili",
        "İslam Sanatı",
        "Dokuma",
        "12. Yüzyıl"
      ],
      "originCoords": {
        "lat": 37.8746,
        "lng": 32.4932,
        "place": "Konya",
        "placeEn": "Konya"
      },
      "currentCoords": {
        "lat": 41.509,
        "lng": -81.6121,
        "place": "Cleveland, ABD",
        "placeEn": "Cleveland, USA"
      },
      "transcription": "Selçuklu dönemi ipek dokuma madalyonunun iç kuşağındaki bitkisel Kûfî Arapça dua kitabesi (Ebû Nasr'a hitaben).",
      "transcriptSource": "Cleveland Museum of Art (CMA 1968.246) — Bilimsel Kûfî Transliterasyon Kaydı",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "epigraphic-direct",
        "methodologyTr": "Müze kataloğunun yayımladığı bitkisel Kûfî iç kuşak yazıtının bilimsel transliterasyon ve çevirisi esas alınmış, eksik kısımlar köşeli parantez ve üç nokta ile korunmuştur. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Based directly on the scholarly transliteration and translation of the inner foliate Kufic band published in the CMA catalog, preserving lacunae and uncertain readings. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Cleveland Museum of Art, Fragment with falconer riding a bull in a rondel (1000s–1100s), Gift of Ayyub Rabenou",
            "kind": "primary",
            "section": "CMA 1968.246 (Inner foliate Kufic inscription)",
            "url": "https://clevelandart.org/art/1968.246"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-436-l1",
          "label": "Madalyon İç Kuşağı Kûfî Yazıtı",
          "labelEn": "Inner Roundel Kufic Inscription",
          "dir": "ltr",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-436-t1",
              "original": ". . . wa-bastah wa-'ala[']",
              "translit": "... wa-basṭah wa-ʿalāʾ",
              "modernTr": "... rahatlık/bolluk ve yücelik",
              "modernEn": "... and ease and eminence",
              "note": "Müze kataloğundaki bilimsel Arapça transliterasyon.",
              "spatialNote": "Dokuma parçasının merkezindeki boğaya binen doğancı madalyonunu çevreleyen dairesel altın kûfî yazıt kuşağı.",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Fragment with falconer riding a bull in a rondel (1000s–1100s), Gift of Ayyub Rabenou · Madalyon İç Kuşağı Kûfî Yazıtı",
              "sourceUrl": "https://clevelandart.org/art/1968.246"
            },
            {
              "id": "doc-436-t2",
              "original": "lil-shay[kh?] al-sayyid",
              "translit": "li-l-shaykh al-sayyid",
              "modernTr": "Şeyh, Seyyid için",
              "modernEn": "to the shaykh, the sayyid",
              "spatialNote": "Dokuma parçasının merkezindeki boğaya binen doğancı madalyonunu çevreleyen dairesel altın kûfî yazıt kuşağı.",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Fragment with falconer riding a bull in a rondel (1000s–1100s), Gift of Ayyub Rabenou · Madalyon İç Kuşağı Kûfî Yazıtı",
              "sourceUrl": "https://clevelandart.org/art/1968.246"
            },
            {
              "id": "doc-436-t3",
              "original": "al-mansur al-mu['a] yyad",
              "translit": "al-manṣūr al-muʾayyad",
              "modernTr": "(Allah tarafından) muzaffer ve desteklenmiş",
              "modernEn": "assisted and aided [by God]",
              "spatialNote": "Dokuma parçasının merkezindeki boğaya binen doğancı madalyonunu çevreleyen dairesel altın kûfî yazıt kuşağı.",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Fragment with falconer riding a bull in a rondel (1000s–1100s), Gift of Ayyub Rabenou · Madalyon İç Kuşağı Kûfî Yazıtı",
              "sourceUrl": "https://clevelandart.org/art/1968.246"
            },
            {
              "id": "doc-436-t4",
              "original": "Abi Nasr . . . bin[?] . . .",
              "translit": "Abī Naṣr ... ibn ...",
              "modernTr": "Ebû Nasr ... oğlu ...",
              "modernEn": "Abu Nasr ... son of ...",
              "note": "Tekstil sahibine veya hâmisine ait kunye ve nesep kalıntısı.",
              "spatialNote": "Dokuma parçasının merkezindeki boğaya binen doğancı madalyonunu çevreleyen dairesel altın kûfî yazıt kuşağı.",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Fragment with falconer riding a bull in a rondel (1000s–1100s), Gift of Ayyub Rabenou · Madalyon İç Kuşağı Kûfî Yazıtı",
              "sourceUrl": "https://clevelandart.org/art/1968.246"
            }
          ],
          "bbox": [
            0.385,
            0.145,
            0.29,
            0.6
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-452",
      "databaseId": "db-manuscripts",
      "referenceCode": "CMA.1952.257",
      "title": "İri Madalyonlu Hayvan Figürlü Altın Sırmalı Dokuma Parçası",
      "titleEn": "Embroidered Textile Fragment with Animals in Large Roundels",
      "year": 1100,
      "dateDisplay": "1100",
      "location": "Konya",
      "region": "İç Anadolu",
      "documentType": "Arşiv Belgesi",
      "documentTypeEn": "Archival Document",
      "creator": "Tarihsel Arşiv / Müellifi Bilinmiyor",
      "medium": "plain weave: silk warp and cotton weft (mulham): plain weave; silk and gold thread: embroidery, couched, split, running,",
      "language": "Osmanlı Türkçesi",
      "repository": "Cleveland Museum of Art (CC0)",
      "license": "Kamu Malı (CC0 1.0)",
      "summary": "Mulham kumaş üzerine yaldızlı metal ve ipek iplikle işlenmiş iri madalyonlar içinde hayvan figürleri barındıran, 12. yüzyıl Selçuklu dönemi dokuma parçasıdır (diğer parçası MFA Boston'dadır).",
      "summaryEn": "12th-century textile fragment embroidered with gilt-metal and silk thread on mulham showing animals in large roundels; a companion piece is in the MFA Boston.",
      "thumbUrl": "https://openaccess-cdn.clevelandart.org/1952.257/1952.257_web.jpg",
      "imageUrl": "https://openaccess-cdn.clevelandart.org/1952.257/1952.257_print.jpg",
      "imageWidth": 2116,
      "imageHeight": 3400,
      "sourceUrl": "https://clevelandart.org/art/1952.257",
      "tags": [
        "Ortaçağ Tekstili",
        "Altın İşleme",
        "Selçuklu Sanatı",
        "12. Yüzyıl"
      ],
      "originCoords": {
        "lat": 37.8746,
        "lng": 32.4932,
        "place": "Konya",
        "placeEn": "Konya"
      },
      "currentCoords": {
        "lat": 41.509,
        "lng": -81.6121,
        "place": "Cleveland, ABD",
        "placeEn": "Cleveland, USA"
      },
      "transcription": "Dokuma parçasının alt kenarındaki dar Kûfî şeritte iki kez tekrarlanan 'Allah' lafzı.",
      "transcriptSource": "Cleveland Museum of Art (CMA 1952.257) — Alt Kûfî Şerit Okuması",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Müze kataloğu alt kenardaki dar Kûfî şeritte yalnızca iki kez tekrarlanan 'Allah' kelimesinin çözümlenebildiğini belirtmektedir; yalnızca bu doğrulanmış okuma aktarılmıştır. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "The CMA catalog records that only the word 'Allah' repeated twice can be deciphered in the narrow Kufic band at the bottom; only that verified reading is recorded. Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Cleveland Museum of Art, Embroidered border and field of animals in large roundels (1000s–1100s), Purchase from the J. H. Wade Fund",
            "kind": "primary",
            "section": "CMA 1952.257 (Lower Kufic band)",
            "url": "https://clevelandart.org/art/1952.257"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-452-l1",
          "label": "Alt Kenar Kûfî Şeridi",
          "labelEn": "Lower Border Kufic Band",
          "dir": "rtl",
          "layout": "labels",
          "tokens": [
            {
              "id": "doc-452-t1",
              "original": "الله",
              "translit": "Allāh",
              "modernTr": "Allah",
              "modernEn": "God (Allah)",
              "note": "Kûfî bordürde çözümlenebilen ilk tekrar.",
              "spatialNote": "Dokuma parçasının en alt kenarında yatay olarak uzanan altın sırmalı kûfî yazı şeridi ('الله' tekrarı).",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Embroidered border and field of animals in large roundels (1000s–1100s), Purchase from the J. H. Wade Fund · Alt Kenar Kûfî Şeridi",
              "sourceUrl": "https://clevelandart.org/art/1952.257"
            },
            {
              "id": "doc-452-t2",
              "original": "الله",
              "translit": "Allāh",
              "modernTr": "Allah",
              "modernEn": "God (Allah)",
              "note": "Kûfî bordürde çözümlenebilen ikinci tekrar.",
              "spatialNote": "Dokuma parçasının en alt kenarında yatay olarak uzanan altın sırmalı kûfî yazı şeridi ('الله' tekrarı).",
              "basis": "published-edition",
              "sourceRef": "The Cleveland Museum of Art, Embroidered border and field of animals in large roundels (1000s–1100s), Purchase from the J. H. Wade Fund · Alt Kenar Kûfî Şeridi",
              "sourceUrl": "https://clevelandart.org/art/1952.257"
            }
          ],
          "bbox": [
            0.218,
            0.862,
            0.574,
            0.066
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "doc-454",
      "databaseId": "db-manuscripts",
      "referenceCode": "CMA.1944.525",
      "title": "Sultan IV. Mehmed Tuğrası (1648–1687)",
      "titleEn": "Tughra of Sultan Mehmed IV (1648–1687)",
      "year": 1668,
      "dateDisplay": "1668",
      "location": "Anadolu",
      "region": "Anadolu",
      "documentType": "Tuğra",
      "documentTypeEn": "Imperial Monogram (Tughra)",
      "creator": "Tarihsel Arşiv / Müellifi Bilinmiyor",
      "medium": "opaque watercolor, gold, and silver on paper",
      "language": "Osmanlı Türkçesi",
      "repository": "Cleveland Museum of Art (CC0)",
      "license": "Kamu Malı (CC0 1.0)",
      "summary": "Osmanlı Padişahı Sultan IV. Mehmed'in (salt. 1648–1687) 'Mehmed Şah bin İbrahim Han el-muzaffer dâimâ' ibareli müstakil tek sayfa tuğra levhasıdır (Cleveland Sanat Müzesi).",
      "summaryEn": "Single-page calligraphic tughra of Ottoman Sultan Mehmed IV (r. 1648–1687), reading 'Shah Muhammad bin Ibrahim Khan, the eternally victorious.'",
      "thumbUrl": "https://openaccess-cdn.clevelandart.org/1944.525/1944.525_web.jpg",
      "imageUrl": "https://openaccess-cdn.clevelandart.org/1944.525/1944.525_print.jpg",
      "imageWidth": 3400,
      "imageHeight": 2072,
      "sourceUrl": "https://clevelandart.org/art/1944.525",
      "tags": [
        "IV. Mehmed",
        "Tuğra",
        "Osmanlı Hat Sanatı",
        "17. Yüzyıl"
      ],
      "originCoords": {
        "lat": 39.1,
        "lng": 34.9,
        "place": "Anadolu",
        "placeEn": "Anatolia"
      },
      "currentCoords": {
        "lat": 41.509,
        "lng": -81.6121,
        "place": "Cleveland, ABD",
        "placeEn": "Cleveland, USA"
      },
      "transcription": "Sultan IV. Mehmed tuğrası: 'Muhammed Şah bin İbrâhîm Hân el-muzaffer dâimâ' (İbrahim Han oğlu Mehmed, daima muzaffer).",
      "transcriptSource": "Cleveland Museum of Art (CMA 1944.525) — IV. Mehmed Tuğrası Formülü",
      "transcriptProvenance": {
        "textBasis": "official-text",
        "spatialBasis": "calligraphic-anatomy",
        "methodologyTr": "Müze kataloğundaki okuma ve klasik Osmanlı tuğra formülü esas alınarak IV. Mehmed'in (1648–1687) tuğra metni bölümlendirilmiştir. Koordinatlar yüksek çözünürlüklü tarama üzerinde görsel ızgara ile doğrulanmıştır.",
        "methodologyEn": "Structured from the canonical Ottoman tughra formula and the reading recorded in the CMA catalog for Sultan Mehmed IV (1648–1687). Coordinates were visually verified directly against the scan grid.",
        "references": [
          {
            "citation": "The Cleveland Museum of Art, Tughra: Shah Muhammad bin Ibrahim Khan, al-muzaffar daima (1648–87), Purchase from the J. H. Wade Fund",
            "kind": "primary",
            "section": "CMA 1944.525",
            "url": "https://clevelandart.org/art/1944.525"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "doc-454-l1",
          "label": "Tuğra-yı Hümâyûn (IV. Mehmed)",
          "labelEn": "Imperial Tughra of Mehmed IV",
          "dir": "rtl",
          "layout": "sentence",
          "tokens": [
            {
              "id": "doc-454-t1",
              "original": "محمد شاه",
              "translit": "Muḥammad Shāh",
              "modernTr": "Mehmed Şah (Sultan IV. Mehmed)",
              "modernEn": "Shah Muhammad (Sultan Mehmed IV)",
              "note": "Tuğranın kürsü/sere bölümündeki padişah adı ve unvanı.",
              "spatialNote": "Sultan IV. Mehmed'in altın ve firuze tezhipli tuğrası (sol beyze, tuğlar, sere ve sağa uzanan kollar; üst/alt beyaz kenar boşlukları hariç).",
              "bbox": [
                0.47,
                0.835,
                0.19,
                0.13
              ],
              "basis": "official-text",
              "sourceRef": "The Cleveland Museum of Art, Tughra: Shah Muhammad bin Ibrahim Khan, al-muzaffar daima (1648–87), Purchase from the J. H. Wade Fund · Tuğra-yı Hümâyûn (IV. Mehmed)",
              "sourceUrl": "https://clevelandart.org/art/1944.525"
            },
            {
              "id": "doc-454-t2",
              "original": "بن ابراهيم خان",
              "translit": "bin İbrāhīm Khān",
              "modernTr": "İbrahim Han oğlu",
              "modernEn": "son of Ibrahim Khan",
              "note": "Sultan I. İbrahim'e nispet eden baba adı (nesep) bölümü.",
              "spatialNote": "Sultan IV. Mehmed'in altın ve firuze tezhipli tuğrası (sol beyze, tuğlar, sere ve sağa uzanan kollar; üst/alt beyaz kenar boşlukları hariç).",
              "bbox": [
                0.465,
                0.685,
                0.18,
                0.135
              ],
              "basis": "official-text",
              "sourceRef": "The Cleveland Museum of Art, Tughra: Shah Muhammad bin Ibrahim Khan, al-muzaffar daima (1648–87), Purchase from the J. H. Wade Fund · Tuğra-yı Hümâyûn (IV. Mehmed)",
              "sourceUrl": "https://clevelandart.org/art/1944.525"
            },
            {
              "id": "doc-454-t3",
              "original": "المظفر دائما",
              "translit": "el-muẓaffer dāʾimā",
              "modernTr": "daima muzaffer",
              "modernEn": "the eternally victorious",
              "note": "Tuğranın sol beyze ve hançer/kollarla birleşen dua formülü.",
              "spatialNote": "Sultan IV. Mehmed'in altın ve firuze tezhipli tuğrası (sol beyze, tuğlar, sere ve sağa uzanan kollar; üst/alt beyaz kenar boşlukları hariç).",
              "bbox": [
                0.255,
                0.505,
                0.2,
                0.215
              ],
              "basis": "official-text",
              "sourceRef": "The Cleveland Museum of Art, Tughra: Shah Muhammad bin Ibrahim Khan, al-muzaffar daima (1648–87), Purchase from the J. H. Wade Fund · Tuğra-yı Hümâyûn (IV. Mehmed)",
              "sourceUrl": "https://clevelandart.org/art/1944.525"
            }
          ],
          "bbox": [
            0.015,
            0.12,
            0.975,
            0.848
          ]
        }
      ],
      "hasTranscript": true
    },
    {
      "id": "wm-exp-57407269",
      "databaseId": "db-numismatics",
      "era": "ottoman",
      "referenceCode": "WMC-57407269",
      "title": "Sultani of Ahmed III, 1703",
      "titleEn": "Sultani of Ahmed III, 1703",
      "year": 1703,
      "dateDisplay": "1703",
      "location": "İstanbul (Konstantinopolis)",
      "region": "Marmara / Başkent",
      "originCoords": {
        "lat": 40.9614,
        "lng": 28.9631,
        "place": "İstanbul (Konstantinopolis)",
        "placeEn": "Istanbul (Constantinople)"
      },
      "currentCoords": {
        "place": "Wikimedia Commons Açık Arşivi",
        "placeEn": "Wikimedia Commons Open Archive",
        "lat": 41.0082,
        "lng": 28.9784
      },
      "documentType": "Osmanlı Maliye & Sikke Belgesi",
      "documentTypeEn": "Ottoman Financial & Numismatic Record",
      "creator": "Unknown 18th-century mintmaster",
      "medium": "Banknot / Tahvil / Altın-Gümüş Sikke",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Wikimedia Commons Açık Arşivi",
      "license": "Public domain (Açık Erişim)",
      "summary": "Sultani of Ahmed III, 1703 (1703). İstanbul (Konstantinopolis) (Marmara / Başkent) ile ilişkili osmanlı maliye & sikke belgesi kaydı. Kaynak: Wikimedia Commons Açık Arşivi.",
      "summaryEn": "SLAMIC, Ottoman Empire. Ahmad III. AH 1115-1143 / AD 1703-1730. AV Beşlik Altın (43mm, 16.66 g, 12h). Qustantiniya (Constantinople) mint. Dated AH 1115 (AD 1703). sultan al-barain wa khaqan al-bahrain al-sultan ibn al-sultan (Sultan of the two lands and Khaqan of the two seas, the Sultan, son of the Sultan) in Arabic on ornate field within four linear lozenges; flowers framing end of two largest; all within circular linear and dentiled ",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Sultani_of_Ahmed_III%2C_1703.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Sultani_of_Ahmed_III%2C_1703.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 800,
      "imageHeight": 392,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultani_of_Ahmed_III,_1703.jpg",
      "tags": [
        "ottoman",
        "Osmanlı Maliye & Sikke Belgesi",
        "Osmanlı",
        "İktisat",
        "Banknot",
        "Nümizmatik",
        "Wikimedia"
      ],
      "hasTranscript": true,
      "hasSpatialTranscript": false,
      "transcription": "Ön: SLAMIC",
      "transcriptSource": "Wikimedia Commons Açık Arşivi (WMC-57407269)",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "edition-aligned",
        "methodologyTr": "Sikke ön/arka yüz lejantları açık erişimli müze/nümizmatik arşiv kaydından (CNG / Wikimedia Commons) birebir alınmış, Latince/Bizans epigrafik kısaltmaları standart RIC / RRC / DOC katalog ölçütleriyle çözümlenmiştir. Görsel üzerinde tahmini koordinat kutusu çizilmemiştir.",
        "methodologyEn": "Obverse/reverse legends are transcribed verbatim from the open-access archival numismatic record and expanded using standard RIC / RRC / DOC epigraphic conventions without guessed bounding boxes.",
        "references": [
          {
            "citation": "Wikimedia Commons Açık Arşivi — WMC-57407269",
            "citationEn": "Wikimedia Commons Açık Arşivi — WMC-57407269",
            "section": "WMC-57407269",
            "url": "https://commons.wikimedia.org/wiki/File:Sultani_of_Ahmed_III,_1703.jpg",
            "kind": "primary"
          },
          {
            "citation": "H. Mattingly & E. A. Sydenham, The Roman Imperial Coinage (RIC), Spink & Son",
            "kind": "edition"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "obv",
          "label": "Ön Yüz Lejantı (Obverse)",
          "labelEn": "Obverse Legend",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "obv-t1",
              "original": "SLAMIC",
              "translit": "SLAMIC",
              "modernTr": "SLAMIC",
              "modernEn": "SLAMIC",
              "note": "Açık erişimli nümizmatik arşiv kaydındaki özgün sikke lejantı.",
              "sourceRef": "Wikimedia Commons Açık Arşivi · WMC-57407269",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sultani_of_Ahmed_III,_1703.jpg",
              "basis": "published-edition"
            }
          ]
        }
      ]
    },
    {
      "id": "wm-exp-113130465",
      "databaseId": "db-numismatics",
      "era": "ottoman",
      "referenceCode": "CNG-113130465",
      "title": "Osmanlı WARS IN EUROPE (Türkenkriege), Austria. Vienna. Besieged by the Ottomans under Sulayman I Qanuni ('the Lawgiver'), 1529. AR",
      "titleEn": "OTTOMAN WARS IN EUROPE (Türkenkriege), Austria. Vienna. Besieged by the Ottomans under Sulayman I Qanuni ('the Lawgiver'), 1529. AR",
      "year": 1529,
      "dateDisplay": "1529",
      "location": "Erzurum / Doğu Anadolu",
      "region": "Doğu Anadolu",
      "originCoords": {
        "lat": 39.8622,
        "lng": 41.3279,
        "place": "Erzurum / Doğu Anadolu",
        "placeEn": "Erzurum / Eastern Anatolia"
      },
      "currentCoords": {
        "place": "CNG Açık Nümizmatik Arşivi / Wikimedia",
        "placeEn": "CNG Open Numismatic Archive / Wikimedia",
        "lat": 40.0379,
        "lng": -76.3055
      },
      "documentType": "Osmanlı Maliye & Sikke Belgesi",
      "documentTypeEn": "Ottoman Financial & Numismatic Record",
      "creator": "User:LouisAragon (uploader)",
      "medium": "Banknot / Tahvil / Altın-Gümüş Sikke",
      "language": "Osmanlı Türkçesi / Fransızca",
      "repository": "Classical Numismatic Group (CNG) / Wikimedia Commons",
      "license": "CC BY-SA 2.5 (Açık Erişim)",
      "summary": "Osmanlı WARS IN EUROPE (Türkenkriege), Austria. Vienna. Besieged by the Ottomans under Sulayman I Qanuni ('the Lawgiver'), 1529. AR (1529). Erzurum / Doğu Anadolu / Doğu Anadolu tarihî çevresiyle bağlantılı nümizmatik kayıt. Özgün katalog açıklaması: OTTOMAN WARS IN EUROPE (Türkenkriege), Austria. Vienna. Besieged by the Ottomans under Sulayman I Qanuni ('the Lawgiver'), 1529. AR 6 Kreuzer Klippe (20x22mm, 3.39 g, 6h). Dated 1529. TVRCK/BLEGERT/WIEN/15Z9 in four lines; floral ornaments at each cardinal poi",
      "summaryEn": "OTTOMAN WARS IN EUROPE (Türkenkriege), Austria. Vienna. Besieged by the Ottomans under Sulayman I Qanuni ('the Lawgiver'), 1529. AR 6 Kreuzer Klippe (20x22mm, 3.39 g, 6h). Dated 1529. TVRCK/BLEGERT/WIEN/15Z9 in four lines; floral ornaments at each cardinal poit / Cross pattée; in each quarter, coats-of-arms of Niederösterreich, Castile, Hungary, and Bohemia. Markl 298; Mailliet 9; Cejnek, p. 14. VF, toned. CNG is pleased to present the ",
      "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/OTTOMAN_WARS_IN_EUROPE_%28T%C3%BCrkenkriege%29%2C_Austria._Vienna._Besieged_by_the_Ottomans_under_Sulayman_I_Qanuni_%28%27the_Lawgiver%27%29%2C_1529._AR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/OTTOMAN_WARS_IN_EUROPE_%28T%C3%BCrkenkriege%29%2C_Austria._Vienna._Besieged_by_the_Ottomans_under_Sulayman_I_Qanuni_%28%27the_Lawgiver%27%29%2C_1529._AR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "imageWidth": 800,
      "imageHeight": 388,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:OTTOMAN_WARS_IN_EUROPE_(T%C3%BCrkenkriege),_Austria._Vienna._Besieged_by_the_Ottomans_under_Sulayman_I_Qanuni_(%27the_Lawgiver%27),_1529._AR.jpg",
      "tags": [
        "ottoman",
        "Osmanlı Maliye & Sikke Belgesi",
        "Osmanlı",
        "İktisat",
        "Banknot",
        "Nümizmatik",
        "CNG"
      ],
      "hasTranscript": true,
      "hasSpatialTranscript": false,
      "transcription": "Ön: OTTOMAN WARS IN EUROPE",
      "transcriptSource": "Classical Numismatic Group (CNG) / Wikimedia Commons (CNG-113130465)",
      "transcriptProvenance": {
        "textBasis": "published-edition",
        "spatialBasis": "edition-aligned",
        "methodologyTr": "Sikke ön/arka yüz lejantları açık erişimli müze/nümizmatik arşiv kaydından (CNG / Wikimedia Commons) birebir alınmış, Latince/Bizans epigrafik kısaltmaları standart RIC / RRC / DOC katalog ölçütleriyle çözümlenmiştir. Görsel üzerinde tahmini koordinat kutusu çizilmemiştir.",
        "methodologyEn": "Obverse/reverse legends are transcribed verbatim from the open-access archival numismatic record and expanded using standard RIC / RRC / DOC epigraphic conventions without guessed bounding boxes.",
        "references": [
          {
            "citation": "Classical Numismatic Group (CNG) / Wikimedia Commons — CNG-113130465",
            "citationEn": "Classical Numismatic Group (CNG) / Wikimedia Commons — CNG-113130465",
            "section": "CNG-113130465",
            "url": "https://commons.wikimedia.org/wiki/File:OTTOMAN_WARS_IN_EUROPE_(T%C3%BCrkenkriege),_Austria._Vienna._Besieged_by_the_Ottomans_under_Sulayman_I_Qanuni_(%27the_Lawgiver%27),_1529._AR.jpg",
            "kind": "primary"
          },
          {
            "citation": "H. Mattingly & E. A. Sydenham, The Roman Imperial Coinage (RIC), Spink & Son",
            "kind": "edition"
          }
        ]
      },
      "transcriptLines": [
        {
          "id": "obv",
          "label": "Ön Yüz Lejantı (Obverse)",
          "labelEn": "Obverse Legend",
          "dir": "ltr",
          "layout": "labels",
          "tokens": [
            {
              "id": "obv-t1",
              "original": "OTTOMAN WARS IN EUROPE",
              "translit": "OTTOMAN WARS IN EUROPE",
              "modernTr": "OTTOMAN WARS IN EUROPE",
              "modernEn": "OTTOMAN WARS IN EUROPE",
              "note": "Açık erişimli nümizmatik arşiv kaydındaki özgün sikke lejantı.",
              "sourceRef": "Classical Numismatic Group (CNG) / Wikimedia Commons · CNG-113130465",
              "sourceUrl": "https://commons.wikimedia.org/wiki/File:OTTOMAN_WARS_IN_EUROPE_(T%C3%BCrkenkriege),_Austria._Vienna._Besieged_by_the_Ottomans_under_Sulayman_I_Qanuni_(%27the_Lawgiver%27),_1529._AR.jpg",
              "basis": "published-edition"
            }
          ]
        }
      ]
    }
  ]
};
