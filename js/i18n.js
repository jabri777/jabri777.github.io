/* UI translation layer. Adhkar, Quran text, surah names and dua titles always stay Arabic. */
(function () {
  'use strict';
  var L = ['ar', 'en', 'fr', 'tr', 'ur', 'id', 'fa', 'bn', 'ru', 'es', 'de', 'ms', 'hi'];
  var NAMES = { ar: 'العربية', en: 'English', fr: 'Français', tr: 'Türkçe', ur: 'اردو', id: 'Bahasa Indonesia', fa: 'فارسی', bn: 'বাংলা', ru: 'Русский', es: 'Español', de: 'Deutsch', ms: 'Bahasa Melayu', hi: 'हिन्दी' };
  var RTL = { ar: 1, ur: 1, fa: 1 };
  // order: en|fr|tr|ur|id|fa|bn|ru|es|de|ms|hi
  var D = {
'الرئيسية':'Home|Accueil|Ana sayfa|ہوم|Beranda|خانه|হোম|Главная|Inicio|Start|Utama|होम',
'المصحف':'Mushaf|Mushaf|Mushaf|مصحف|Mushaf|مصحف|মুসহাফ|Мусхаф|Mushaf|Mushaf|Mushaf|मुसहफ़',
'المواقيت':'Prayer times|Horaires|Vakitler|اوقات|Waktu salat|اوقات|সময়সূচি|Время|Horarios|Zeiten|Waktu|समय',
'القبلة':'Qibla|Qibla|Kıble|قبلہ|Kiblat|قبله|কিবলা|Кибла|Quibla|Qibla|Kiblat|क़िबला',
'السبحة':'Tasbeeh|Tasbih|Tesbih|تسبیح|Tasbih|تسبیح|তাসবিহ|Тасбих|Tasbih|Tasbih|Tasbih|तस्बीह',
'الإعدادات':'Settings|Réglages|Ayarlar|ترتیبات|Pengaturan|تنظیمات|সেটিংস|Настройки|Ajustes|Einstellungen|Tetapan|सेटिंग्स',
'المزيد':'More|Plus|Daha fazla|مزید|Lainnya|بیشتر|আরও|Ещё|Más|Mehr|Lagi|और',
'المفضلة':'Favourites|Favoris|Favoriler|پسندیدہ|Favorit|علاقه‌مندی‌ها|প্রিয়|Избранное|Favoritos|Favoriten|Kegemaran|पसंदीदा',
'الصلاة القادمة':'Next prayer|Prochaine prière|Sonraki namaz|اگلی نماز|Salat berikutnya|نماز بعدی|পরবর্তী নামাজ|Следующий намаз|Próxima oración|Nächstes Gebet|Solat seterusnya|अगली नमाज़',
'الفجر':'Fajr|Fajr|Sabah|فجر|Subuh|صبح|ফজর|Фаджр|Fajr|Fadschr|Subuh|फ़ज्र',
'الشروق':'Sunrise|Lever du soleil|Güneş|طلوع|Terbit|طلوع آفتاب|সূর্যোদয়|Восход|Amanecer|Sonnenaufgang|Syuruk|सूर्योदय',
'الظهر':'Dhuhr|Dhuhr|Öğle|ظہر|Zuhur|ظهر|যোহর|Зухр|Dhuhr|Dhuhr|Zohor|ज़ुहर',
'العصر':'Asr|Asr|İkindi|عصر|Asar|عصر|আসর|Аср|Asr|Asr|Asar|अस्र',
'المغرب':'Maghrib|Maghrib|Akşam|مغرب|Magrib|مغرب|মাগরিব|Магриб|Maghrib|Maghrib|Maghrib|मग़रिब',
'العشاء':'Isha|Isha|Yatsı|عشاء|Isya|عشا|ইশা|Иша|Isha|Ischa|Isyak|इशा',
'الصباح':'Morning|Matin|Sabah|صبح|Pagi|صبح|সকাল|Утро|Mañana|Morgen|Pagi|सुबह',
'المساء':'Evening|Soir|Akşam|شام|Sore|عصر|সন্ধ্যা|Вечер|Tarde|Abend|Petang|शाम',
'أذكار الصباح':'Morning adhkar|Adhkar du matin|Sabah zikirleri|صبح کے اذکار|Dzikir pagi|اذکار صبح|সকালের জিকির|Утренние азкары|Adhkar de la mañana|Morgen-Adhkar|Zikir pagi|सुबह के अज़कार',
'أذكار المساء':'Evening adhkar|Adhkar du soir|Akşam zikirleri|شام کے اذکار|Dzikir sore|اذکار عصر|সন্ধ্যার জিকির|Вечерние азкары|Adhkar de la tarde|Abend-Adhkar|Zikir petang|शाम के अज़कार',
'أذكار النوم':'Sleep adhkar|Adhkar du sommeil|Uyku zikirleri|سونے کے اذکار|Dzikir tidur|اذکار خواب|ঘুমের জিকির|Азкары перед сном|Adhkar para dormir|Schlaf-Adhkar|Zikir tidur|सोने के अज़कार',
'أذكار بعد الصلاة':'After-prayer adhkar|Adhkar après la prière|Namaz sonrası zikirler|نماز کے بعد اذکار|Dzikir setelah salat|اذکار بعد از نماز|নামাজের পরের জিকির|Азкары после намаза|Adhkar tras la oración|Adhkar nach dem Gebet|Zikir selepas solat|नमाज़ के बाद अज़कार',
'حصن المسلم':'Fortress of the Muslim|Forteresse du musulman|Müslümanın Kalesi|حصن المسلم|Hisnul Muslim|حصن المسلم|হিসনুল মুসলিম|Крепость мусульманина|Fortaleza del musulmán|Festung des Muslims|Hisnul Muslim|हिस्नुल मुस्लिम',
'الإذاعات الإسلامية':'Islamic radio|Radios islamiques|İslami radyolar|اسلامی ریڈیو|Radio Islam|رادیوهای اسلامی|ইসলামিক রেডিও|Исламское радио|Radios islámicas|Islamische Radios|Radio Islam|इस्लामी रेडियो',
'المناسبات الهجرية':'Islamic events|Événements hégiriens|Hicri günler|اسلامی مواقع|Hari besar Islam|مناسبت‌های هجری|হিজরি দিবস|Исламские даты|Eventos islámicos|Islamische Termine|Acara Hijrah|हिजरी अवसर',
'متابعة الصيام':'Fasting tracker|Suivi du jeûne|Oruç takibi|روزوں کا ریکارڈ|Pelacak puasa|پیگیری روزه|রোজার হিসাব|Учёт поста|Seguimiento del ayuno|Fastentracker|Penjejak puasa|रोज़ा ट्रैकर',
'حاسبة الزكاة':'Zakat calculator|Calculateur de zakat|Zekat hesaplama|زکوٰۃ کیلکولیٹر|Kalkulator zakat|محاسبه زکات|যাকাত ক্যালকুলেটর|Калькулятор закята|Calculadora de zakat|Zakat-Rechner|Kalkulator zakat|ज़कात कैलकुलेटर',
'الإحصاءات':'Statistics|Statistiques|İstatistikler|اعداد و شمار|Statistik|آمار|পরিসংখ্যান|Статистика|Estadísticas|Statistiken|Statistik|आँकड़े',
'نسخ احتياطي':'Backup|Sauvegarde|Yedekleme|بیک اپ|Cadangan|پشتیبان‌گیری|ব্যাকআপ|Резервная копия|Copia de seguridad|Sicherung|Sandaran|बैकअप',
'المساعدة':'Help|Aide|Yardım|مدد|Bantuan|راهنما|সহায়তা|Помощь|Ayuda|Hilfe|Bantuan|सहायता',
'مساعدة':'Help|Aide|Yardım|مدد|Bantuan|راهنما|সহায়তা|Помощь|Ayuda|Hilfe|Bantuan|सहायता',
'التنبيهات':'Notifications|Notifications|Bildirimler|اطلاعات|Notifikasi|اعلان‌ها|বিজ্ঞপ্তি|Уведомления|Notificaciones|Benachrichtigungen|Notifikasi|सूचनाएँ',
'الأذان':'Adhan|Adhan|Ezan|اذان|Adzan|اذان|আজান|Азан|Adhan|Adhan|Azan|अज़ान',
'تشغيل الأذان':'Enable adhan|Activer l’adhan|Ezanı aç|اذان چلائیں|Aktifkan adzan|فعال‌سازی اذان|আজান চালু|Включить азан|Activar adhan|Adhan aktivieren|Hidupkan azan|अज़ान चालू करें',
'الأذان عند دخول الوقت':'Adhan at prayer time|Adhan à l’heure de la prière|Vakit girince ezan|وقت پر اذان|Adzan saat waktu salat|اذان هنگام وقت نماز|ওয়াক্ত হলে আজান|Азан при наступлении времени|Adhan a la hora de la oración|Adhan zur Gebetszeit|Azan pada waktu solat|नमाज़ के वक़्त अज़ान',
'طريقة التنبيه':'Alert type|Type d’alerte|Bildirim türü|الرٹ کی قسم|Jenis peringatan|نوع هشدار|সতর্কতার ধরন|Тип сигнала|Tipo de aviso|Art der Meldung|Jenis amaran|अलर्ट का प्रकार',
'صوت واهتزاز':'Sound and vibration|Son et vibration|Ses ve titreşim|آواز اور وائبریشن|Suara dan getar|صدا و لرزش|শব্দ ও কম্পন|Звук и вибрация|Sonido y vibración|Ton und Vibration|Bunyi dan getar|ध्वनि और कंपन',
'صوت فقط':'Sound only|Son seulement|Yalnız ses|صرف آواز|Suara saja|فقط صدا|শুধু শব্দ|Только звук|Solo sonido|Nur Ton|Bunyi sahaja|केवल ध्वनि',
'اهتزاز فقط':'Vibration only|Vibration seulement|Yalnız titreşim|صرف وائبریشن|Getar saja|فقط لرزش|শুধু কম্পন|Только вибрация|Solo vibración|Nur Vibration|Getar sahaja|केवल कंपन',
'بدون أذان':'No adhan|Sans adhan|Ezan yok|بغیر اذان|Tanpa adzan|بدون اذان|আজান নেই|Без азана|Sin adhan|Kein Adhan|Tanpa azan|बिना अज़ान',
'حسب الإعداد العام':'Default setting|Réglage général|Genel ayar|عمومی ترتیب|Pengaturan umum|تنظیم کلی|সাধারণ সেটিং|Общая настройка|Ajuste general|Allgemeine Einstellung|Tetapan umum|सामान्य सेटिंग',
'أذان الفجر':'Fajr adhan|Adhan du Fajr|Sabah ezanı|اذان فجر|Adzan Subuh|اذان صبح|ফজরের আজান|Азан Фаджр|Adhan de Fajr|Fadschr-Adhan|Azan Subuh|फ़ज्र की अज़ान',
'أذان الظهر':'Dhuhr adhan|Adhan du Dhuhr|Öğle ezanı|اذان ظہر|Adzan Zuhur|اذان ظهر|যোহরের আজান|Азан Зухр|Adhan de Dhuhr|Dhuhr-Adhan|Azan Zohor|ज़ुहर की अज़ान',
'أذان العصر':'Asr adhan|Adhan de l’Asr|İkindi ezanı|اذان عصر|Adzan Asar|اذان عصر|আসরের আজান|Азан Аср|Adhan de Asr|Asr-Adhan|Azan Asar|अस्र की अज़ान',
'أذان المغرب':'Maghrib adhan|Adhan du Maghrib|Akşam ezanı|اذان مغرب|Adzan Magrib|اذان مغرب|মাগরিবের আজান|Азан Магриб|Adhan de Maghrib|Maghrib-Adhan|Azan Maghrib|मग़रिब की अज़ान',
'أذان العشاء':'Isha adhan|Adhan de l’Isha|Yatsı ezanı|اذان عشاء|Adzan Isya|اذان عشا|ইশার আজান|Азан Иша|Adhan de Isha|Ischa-Adhan|Azan Isyak|इशा की अज़ान',
'عرض صورة الأذان':'Show adhan image|Afficher l’image de l’adhan|Ezan görselini göster|اذان کی تصویر دکھائیں|Tampilkan gambar adzan|نمایش تصویر اذان|আজানের ছবি দেখান|Показывать картинку азана|Mostrar imagen del adhan|Adhan-Bild anzeigen|Papar imej azan|अज़ान की तस्वीर दिखाएँ',
'تجربة شاشة الأذان':'Test adhan screen|Tester l’écran de l’adhan|Ezan ekranını dene|اذان اسکرین آزمائیں|Coba layar adzan|آزمایش صفحه اذان|আজান স্ক্রিন পরীক্ষা|Проверить экран азана|Probar pantalla de adhan|Adhan-Bildschirm testen|Cuba skrin azan|अज़ान स्क्रीन आज़माएँ',
'تجربة':'Test|Tester|Dene|آزمائیں|Coba|آزمایش|পরীক্ষা|Проверить|Probar|Testen|Cuba|आज़माएँ',
'إيقاف الأذان':'Stop adhan|Arrêter l’adhan|Ezanı durdur|اذان بند کریں|Hentikan adzan|توقف اذان|আজান বন্ধ|Остановить азан|Detener adhan|Adhan stoppen|Henti azan|अज़ान रोकें',
'هل تريد إيقاف الأذان والخروج؟':'Stop the adhan and exit?|Arrêter l’adhan et quitter ?|Ezanı durdurup çıkmak istiyor musunuz?|کیا اذان روک کر باہر نکلنا چاہتے ہیں؟|Hentikan adzan dan keluar?|اذان متوقف شود و خارج شوید؟|আজান বন্ধ করে বের হবেন?|Остановить азан и выйти?|¿Detener el adhan y salir?|Adhan stoppen und beenden?|Henti azan dan keluar?|अज़ान रोककर बाहर निकलें?',
'نعم، أوقف الأذان':'Yes, stop the adhan|Oui, arrêter|Evet, durdur|ہاں، اذان بند کریں|Ya, hentikan|بله، متوقف کن|হ্যাঁ, বন্ধ করুন|Да, остановить|Sí, detener|Ja, stoppen|Ya, henti|हाँ, रोकें',
'لا، أكمل الاستماع':'No, keep listening|Non, continuer|Hayır, dinlemeye devam|نہیں، سنتے رہیں|Tidak, lanjut mendengar|نه، ادامه شنیدن|না, শুনতে থাকুন|Нет, слушать дальше|No, seguir escuchando|Nein, weiter zuhören|Tidak, teruskan mendengar|नहीं, सुनते रहें',
'هز الجوال لإيقاف الأذان':'Shake the phone to stop the adhan|Secouez le téléphone pour arrêter l’adhan|Ezanı durdurmak için telefonu sallayın|اذان روکنے کے لیے فون ہلائیں|Goyang ponsel untuk menghentikan adzan|برای توقف اذان گوشی را تکان دهید|আজান বন্ধ করতে ফোন ঝাঁকান|Встряхните телефон, чтобы остановить азан|Agita el móvil para detener el adhan|Handy schütteln, um den Adhan zu stoppen|Goncang telefon untuk henti azan|अज़ान रोकने के लिए फ़ोन हिलाएँ',
'الثيم':'Theme|Thème|Tema|تھیم|Tema|پوسته|থিম|Тема|Tema|Design|Tema|थीम',
'الثيمات':'Themes|Thèmes|Temalar|تھیمز|Tema|پوسته‌ها|থিমসমূহ|Темы|Temas|Designs|Tema|थीम्स',
'حجم الخط':'Font size|Taille du texte|Yazı boyutu|فونٹ سائز|Ukuran huruf|اندازه قلم|ফন্টের আকার|Размер шрифта|Tamaño de letra|Schriftgröße|Saiz fon|फ़ॉन्ट आकार',
'خط الأذكار':'Adhkar font|Police des adhkar|Zikir yazı tipi|اذکار کا فونٹ|Font dzikir|قلم اذکار|জিকিরের ফন্ট|Шрифт азкаров|Fuente de adhkar|Adhkar-Schrift|Fon zikir|अज़कार फ़ॉन्ट',
'الاهتزاز':'Vibration|Vibration|Titreşim|وائبریشن|Getar|لرزش|কম্পন|Вибрация|Vibración|Vibration|Getar|कंपन',
'إبقاء الشاشة':'Keep screen on|Écran allumé|Ekranı açık tut|اسکرین روشن رکھیں|Layar tetap menyala|روشن ماندن صفحه|স্ক্রিন চালু রাখুন|Не гасить экран|Mantener pantalla|Bildschirm anlassen|Skrin sentiasa hidup|स्क्रीन चालू रखें',
'المذهب':'Madhhab|Madhhab|Mezhep|مسلک|Mazhab|مذهب|মাযহাব|Мазхаб|Madhhab|Madhhab|Mazhab|मसलक',
'طريقة الحساب':'Calculation method|Méthode de calcul|Hesaplama yöntemi|حساب کا طریقہ|Metode perhitungan|روش محاسبه|গণনা পদ্ধতি|Метод расчёта|Método de cálculo|Berechnungsmethode|Kaedah pengiraan|गणना विधि',
'الموقع':'Location|Position|Konum|مقام|Lokasi|مکان|অবস্থান|Местоположение|Ubicación|Standort|Lokasi|स्थान',
'تغيير الموقع':'Change location|Changer la position|Konumu değiştir|مقام تبدیل کریں|Ubah lokasi|تغییر مکان|অবস্থান পরিবর্তন|Сменить место|Cambiar ubicación|Standort ändern|Tukar lokasi|स्थान बदलें',
'تغيير':'Change|Changer|Değiştir|تبدیل|Ubah|تغییر|পরিবর্তন|Изменить|Cambiar|Ändern|Tukar|बदलें',
'تعديل التاريخ الهجري':'Adjust Hijri date|Ajuster la date hégirienne|Hicri tarihi ayarla|ہجری تاریخ درست کریں|Sesuaikan tanggal Hijriah|تنظیم تاریخ هجری|হিজরি তারিখ সমন্বয়|Поправка даты хиджры|Ajustar fecha hegirí|Hidschri-Datum anpassen|Laras tarikh Hijrah|हिजरी तारीख़ समायोजित करें',
'الخصوصية':'Privacy|Confidentialité|Gizlilik|رازداری|Privasi|حریم خصوصی|গোপনীয়তা|Конфиденциальность|Privacidad|Datenschutz|Privasi|गोपनीयता',
'أخرى':'Other|Autre|Diğer|دیگر|Lainnya|سایر|অন্যান্য|Другое|Otros|Sonstiges|Lain-lain|अन्य',
'بحث':'Search|Rechercher|Ara|تلاش|Cari|جستجو|অনুসন্ধান|Поиск|Buscar|Suchen|Cari|खोजें',
'ابحث عن إذاعة…':'Search radio…|Chercher une radio…|Radyo ara…|ریڈیو تلاش کریں…|Cari radio…|جستجوی رادیو…|রেডিও খুঁজুন…|Поиск радио…|Buscar radio…|Radio suchen…|Cari radio…|रेडियो खोजें…',
'ابحث في الأبواب…':'Search chapters…|Chercher un chapitre…|Bölüm ara…|ابواب تلاش کریں…|Cari bab…|جستجو در بخش‌ها…|অধ্যায় খুঁজুন…|Поиск глав…|Buscar capítulos…|Kapitel suchen…|Cari bab…|अध्याय खोजें…',
'بث مباشر · يحتاج إنترنت':'Live · needs internet|En direct · Internet requis|Canlı · internet gerekir|لائیو · انٹرنیٹ درکار|Siaran langsung · perlu internet|پخش زنده · نیاز به اینترنت|লাইভ · ইন্টারনেট লাগবে|Прямой эфир · нужен интернет|En vivo · requiere internet|Live · Internet nötig|Siaran langsung · perlu internet|लाइव · इंटरनेट चाहिए',
'القرآن الكريم · القراء':'Holy Quran · Reciters|Saint Coran · Récitateurs|Kur’an · Kârîler|قرآن · قاری|Al-Qur’an · Qari|قرآن · قاریان|কুরআন · কারী|Коран · Чтецы|Corán · Recitadores|Koran · Rezitatoren|Al-Quran · Qari|क़ुरआन · क़ारी',
'تفسير · فتاوى · سيرة · حديث':'Tafsir · Fatwa · Seerah · Hadith|Tafsir · Fatwa · Sîra · Hadith|Tefsir · Fetva · Siyer · Hadis|تفسیر · فتاویٰ · سیرت · حدیث|Tafsir · Fatwa · Sirah · Hadis|تفسیر · فتوا · سیره · حدیث|তাফসীর · ফতোয়া · সীরাত · হাদীস|Тафсир · Фетвы · Сира · Хадисы|Tafsir · Fatwas · Sira · Hadiz|Tafsir · Fatwa · Sira · Hadith|Tafsir · Fatwa · Sirah · Hadis|तफ़्सीर · फ़तवे · सीरत · हदीस',
'ترجمات معاني القرآن':'Quran translations|Traductions du Coran|Kur’an mealleri|ترجمۂ قرآن|Terjemahan Al-Qur’an|ترجمه قرآن|কুরআনের অনুবাদ|Переводы Корана|Traducciones del Corán|Koran-Übersetzungen|Terjemahan Al-Quran|क़ुरआन अनुवाद',
'قنوات وإذاعات عامة':'General channels|Chaînes générales|Genel kanallar|عام چینلز|Saluran umum|کانال‌های عمومی|সাধারণ চ্যানেল|Общие каналы|Canales generales|Allgemeine Sender|Saluran umum|सामान्य चैनल',
'إذاعات العالم بحسب اللغة':'World radios by language|Radios du monde par langue|Dile göre dünya radyoları|زبان کے مطابق عالمی ریڈیو|Radio dunia per bahasa|رادیوهای جهان بر اساس زبان|ভাষা অনুযায়ী বিশ্ব রেডিও|Радио мира по языкам|Radios del mundo por idioma|Weltradios nach Sprache|Radio dunia mengikut bahasa|भाषा अनुसार विश्व रेडियो',
'لا توجد نتائج':'No results|Aucun résultat|Sonuç yok|کوئی نتیجہ نہیں|Tidak ada hasil|نتیجه‌ای نیست|কোনো ফলাফল নেই|Нет результатов|Sin resultados|Keine Ergebnisse|Tiada hasil|कोई परिणाम नहीं',
'جار التحميل…':'Loading…|Chargement…|Yükleniyor…|لوڈ ہو رہا ہے…|Memuat…|در حال بارگذاری…|লোড হচ্ছে…|Загрузка…|Cargando…|Lädt…|Memuatkan…|लोड हो रहा है…',
'تعذر الاتصال. تأكد من الإنترنت ثم حاول مجددا.':'Connection failed. Check your internet and try again.|Connexion impossible. Vérifiez Internet et réessayez.|Bağlanılamadı. İnterneti kontrol edip tekrar deneyin.|رابطہ نہ ہو سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔|Gagal terhubung. Periksa internet lalu coba lagi.|اتصال برقرار نشد. اینترنت را بررسی و دوباره تلاش کنید.|সংযোগ ব্যর্থ। ইন্টারনেট দেখে আবার চেষ্টা করুন।|Нет соединения. Проверьте интернет и повторите.|Sin conexión. Revisa internet e inténtalo de nuevo.|Verbindung fehlgeschlagen. Internet prüfen und erneut versuchen.|Gagal sambung. Semak internet dan cuba lagi.|कनेक्शन विफल। इंटरनेट जाँचकर दोबारा प्रयास करें।',
'بث مباشر':'Live|En direct|Canlı|لائیو|Siaran langsung|پخش زنده|লাইভ|Прямой эфир|En vivo|Live|Siaran langsung|लाइव',
'جار الاتصال…':'Connecting…|Connexion…|Bağlanıyor…|رابطہ ہو رہا ہے…|Menyambung…|در حال اتصال…|সংযোগ হচ্ছে…|Соединение…|Conectando…|Verbinde…|Menyambung…|कनेक्ट हो रहा है…',
'ابدأ القراءة':'Start reading|Commencer la lecture|Okumaya başla|پڑھنا شروع کریں|Mulai membaca|شروع مطالعه|পড়া শুরু করুন|Начать чтение|Empezar a leer|Lesen beginnen|Mula membaca|पढ़ना शुरू करें',
'الأذكار':'Adhkar|Adhkar|Zikirler|اذکار|Dzikir|اذکار|জিকির|Азкары|Adhkar|Adhkar|Zikir|अज़कार',
'اتجاه القبلة':'Qibla direction|Direction de la Qibla|Kıble yönü|قبلہ کی سمت|Arah kiblat|جهت قبله|কিবলার দিক|Направление Киблы|Dirección de la Quibla|Qibla-Richtung|Arah kiblat|क़िबले की दिशा',
'مواقيت الصلاة':'Prayer times|Horaires de prière|Namaz vakitleri|اوقاتِ نماز|Jadwal salat|اوقات نماز|নামাজের সময়|Время намаза|Horarios de oración|Gebetszeiten|Waktu solat|नमाज़ के समय',
'مواقيت اليوم':'Today’s times|Horaires du jour|Bugünün vakitleri|آج کے اوقات|Waktu hari ini|اوقات امروز|আজকের সময়|Время на сегодня|Horarios de hoy|Heutige Zeiten|Waktu hari ini|आज के समय',
'اليوم التالي':'Next day|Jour suivant|Sonraki gün|اگلا دن|Hari berikutnya|روز بعد|পরের দিন|Следующий день|Día siguiente|Nächster Tag|Hari berikutnya|अगला दिन',
'اليوم السابق':'Previous day|Jour précédent|Önceki gün|پچھلا دن|Hari sebelumnya|روز قبل|আগের দিন|Предыдущий день|Día anterior|Vortag|Hari sebelumnya|पिछला दिन',
'تصفير':'Reset|Remise à zéro|Sıfırla|صفر کریں|Atur ulang|صفر کردن|রিসেট|Сбросить|Reiniciar|Zurücksetzen|Set semula|रीसेट',
'مشاركة':'Share|Partager|Paylaş|شیئر|Bagikan|اشتراک‌گذاری|শেয়ার|Поделиться|Compartir|Teilen|Kongsi|साझा करें',
'نسخ':'Copy|Copier|Kopyala|کاپی|Salin|کپی|কপি|Копировать|Copiar|Kopieren|Salin|कॉपी',
'استعادة':'Restore|Restaurer|Geri yükle|بحال کریں|Pulihkan|بازیابی|পুনরুদ্ধার|Восстановить|Restaurar|Wiederherstellen|Pulihkan|पुनर्स्थापित करें',
'تصدير بياناتك واستعادتها':'Export and restore your data|Exporter et restaurer vos données|Verilerinizi dışa aktarın ve geri yükleyin|ڈیٹا ایکسپورٹ اور بحال کریں|Ekspor dan pulihkan data Anda|خروجی و بازیابی داده‌ها|ডেটা এক্সপোর্ট ও পুনরুদ্ধার|Экспорт и восстановление данных|Exporta y restaura tus datos|Daten exportieren und wiederherstellen|Eksport dan pulihkan data|डेटा निर्यात और पुनर्स्थापित करें',
'الصق النسخة الاحتياطية…':'Paste the backup…|Collez la sauvegarde…|Yedeği yapıştırın…|بیک اپ یہاں پیسٹ کریں…|Tempel cadangan…|پشتیبان را بچسبانید…|ব্যাকআপ পেস্ট করুন…|Вставьте копию…|Pega la copia…|Sicherung einfügen…|Tampal sandaran…|बैकअप यहाँ चिपकाएँ…',
'احسب':'Calculate|Calculer|Hesapla|حساب کریں|Hitung|محاسبه|হিসাব করুন|Рассчитать|Calcular|Berechnen|Kira|गणना करें',
'عيد الفطر':'Eid al-Fitr|Aïd al-Fitr|Ramazan Bayramı|عید الفطر|Idulfitri|عید فطر|ঈদুল ফিতর|Ид аль-Фитр|Eid al-Fitr|Eid al-Fitr|Aidilfitri|ईद उल-फ़ित्र',
'عيد الأضحى':'Eid al-Adha|Aïd al-Adha|Kurban Bayramı|عید الاضحیٰ|Iduladha|عید قربان|ঈদুল আযহা|Ид аль-Адха|Eid al-Adha|Eid al-Adha|Aidiladha|ईद उल-अज़हा',
'يوم عرفة':'Day of Arafah|Jour d’Arafat|Arefe günü|یومِ عرفہ|Hari Arafah|روز عرفه|আরাফার দিন|День Арафа|Día de Arafat|Tag von Arafat|Hari Arafah|अरफ़ा का दिन',
'يوم عاشوراء':'Day of Ashura|Jour d’Achoura|Aşure günü|یومِ عاشورہ|Hari Asyura|روز عاشورا|আশুরার দিন|День Ашура|Día de Ashura|Aschura-Tag|Hari Asyura|आशूरा का दिन',
'رمضان':'Ramadan|Ramadan|Ramazan|رمضان|Ramadan|رمضان|রমজান|Рамадан|Ramadán|Ramadan|Ramadan|रमज़ान',
'محرم':'Muharram|Mouharram|Muharrem|محرم|Muharram|محرم|মুহাররম|Мухаррам|Muharram|Muharram|Muharam|मुहर्रम',
'اليوم':'Today|Aujourd’hui|Bugün|آج|Hari ini|امروز|আজ|Сегодня|Hoy|Heute|Hari ini|आज',
'الأحد':'Sunday|Dimanche|Pazar|اتوار|Minggu|یکشنبه|রবিবার|Воскресенье|Domingo|Sonntag|Ahad|रविवार',
'الاثنين':'Monday|Lundi|Pazartesi|پیر|Senin|دوشنبه|সোমবার|Понедельник|Lunes|Montag|Isnin|सोमवार',
'الثلاثاء':'Tuesday|Mardi|Salı|منگل|Selasa|سه‌شنبه|মঙ্গলবার|Вторник|Martes|Dienstag|Selasa|मंगलवार',
'الأربعاء':'Wednesday|Mercredi|Çarşamba|بدھ|Rabu|چهارشنبه|বুধবার|Среда|Miércoles|Mittwoch|Rabu|बुधवार',
'الخميس':'Thursday|Jeudi|Perşembe|جمعرات|Kamis|پنجشنبه|বৃহস্পতিবার|Четверг|Jueves|Donnerstag|Khamis|गुरुवार',
'الجمعة':'Friday|Vendredi|Cuma|جمعہ|Jumat|جمعه|শুক্রবার|Пятница|Viernes|Freitag|Jumaat|शुक्रवार',
'السبت':'Saturday|Samedi|Cumartesi|ہفتہ|Sabtu|شنبه|শনিবার|Суббота|Sábado|Samstag|Sabtu|शनिवार',
'لغة الواجهة':'App language|Langue de l’application|Uygulama dili|ایپ کی زبان|Bahasa aplikasi|زبان برنامه|অ্যাপের ভাষা|Язык приложения|Idioma de la app|App-Sprache|Bahasa aplikasi|ऐप की भाषा',
'نصوص الأذكار والقرآن تبقى بالعربية':'Adhkar and Quran text stay in Arabic|Les textes des adhkar et du Coran restent en arabe|Zikir ve Kur’an metinleri Arapça kalır|اذکار اور قرآن عربی میں رہیں گے|Teks dzikir dan Al-Qur’an tetap berbahasa Arab|متن اذکار و قرآن عربی می‌ماند|জিকির ও কুরআনের পাঠ আরবিতেই থাকবে|Тексты азкаров и Корана остаются арабскими|Los textos de adhkar y Corán siguen en árabe|Adhkar- und Koran-Texte bleiben arabisch|Teks zikir dan Al-Quran kekal dalam bahasa Arab|अज़कार और क़ुरआन का पाठ अरबी में ही रहेगा'
  };
  var T = {};
  function tash(t) { return t.replace(/[ً-ٰٟـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/\s+/g, ' ').trim(); }
  Object.keys(D).forEach(function (k) { T[tash(k)] = D[k].split('|'); });
  var lang = 'ar'; try { lang = localStorage.getItem('azkar.lang') || 'ar'; } catch (e) { }
  if (L.indexOf(lang) < 0) lang = 'ar';
  var idx = L.indexOf(lang) - 1; // index into en.. arrays

  function tr(s) {
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); var core = m[2]; if (!core || !/[؀-ۿ]/.test(core)) return null;
    var k = tash(core), v = T[k]; if (v && v[idx]) return m[1] + v[idx] + m[3];
    // "باق 0:05:18"  /  "بعد N د"  /  "+N يوم"
    var r;
    if ((r = k.match(/^(باق|متبقي) (.+)$/))) return m[1] + ({ en: 'in', fr: 'dans', tr: 'kalan', ur: 'باقی', id: 'sisa', fa: 'مانده', bn: 'বাকি', ru: 'осталось', es: 'faltan', de: 'noch', ms: 'berbaki', hi: 'शेष' })[lang] + ' ' + r[2] + m[3];
    if ((r = k.match(/^([+\-−]\d) يوم$/))) return m[1] + r[1] + ' d' + m[3];
    return null;
  }
  var skip = ['SCRIPT', 'STYLE', 'TEXTAREA'];
  function walk(root) {
    if (lang === 'ar') return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, a = [];
    while ((n = w.nextNode())) { if (skip.indexOf(n.parentNode.nodeName) < 0) a.push(n); }
    a.forEach(function (n) { var t = tr(n.nodeValue); if (t != null && t !== n.nodeValue) n.nodeValue = t; });
    if (root.querySelectorAll) root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (e) {
      ['placeholder', 'aria-label', 'title'].forEach(function (at) { var v = e.getAttribute(at); if (v) { var t = tr(v); if (t != null && t !== v) e.setAttribute(at, t); } });
    });
  }
  var busy = false;
  function run() { if (busy) return; busy = true; try { walk(document.body); } finally { busy = false; } }
  function start() {
    document.documentElement.lang = lang; document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    if (lang === 'ar') return;
    document.documentElement.classList.add('i18n', 'i18n-' + lang);
    run(); var q = 0;
    new MutationObserver(function () { if (q) return; q = setTimeout(function () { q = 0; run(); }, 30); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'] });
  }
  window.I18n = { langs: L, names: NAMES, lang: function () { return lang; }, set: function (l) { try { localStorage.setItem('azkar.lang', l); } catch (e) { } location.reload(); }, t: function (s) { return tr(s) || s; } };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
