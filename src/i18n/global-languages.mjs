// Native language labels; flags are representative regions, not country restrictions.
export const languageRows = [
 ['en','English','🇺🇸'],['pt-BR','Português (Brasil)','🇧🇷'],['es','Español','🇪🇸'],['de','Deutsch','🇩🇪'],['it','Italiano','🇮🇹'],['fr','Français','🇫🇷'],['fil','Filipino','🇵🇭'],['nl','Nederlands','🇳🇱'],['ja','日本語','🇯🇵'],['pl','Polski','🇵🇱'],['uk','Українська','🇺🇦'],['ro','Română','🇷🇴'],['th','ไทย','🇹🇭'],['ko','한국어','🇰🇷'],['ru','Русский','🇷🇺'],['zh-CN','简体中文','🇨🇳'],['hi','हिन्दी','🇮🇳'],['ar','العربية','🇪🇬'],['tr','Türkçe','🇹🇷'],['vi','Tiếng Việt','🇻🇳']
]
const keys=['Home','Network','Technology','Build','Platform','Community','Club','Connect Wallet','Language','Time zone','Regional preferences','Some page content remains in English.']
const rows={
 de:['Startseite','Netzwerk','Technologie','Entwicklung','Plattform','Community','Club','Wallet verbinden','Sprache','Zeitzone','Regionale Einstellungen','Einige Seiteninhalte bleiben auf Englisch.'],
 it:['Home','Rete','Tecnologia','Sviluppo','Piattaforma','Comunità','Club','Connetti portafoglio','Lingua','Fuso orario','Preferenze regionali','Alcuni contenuti restano in inglese.'],
 fr:['Accueil','Réseau','Technologie','Développement','Plateforme','Communauté','Club','Connecter le portefeuille','Langue','Fuseau horaire','Préférences régionales','Certains contenus restent en anglais.'],
 fil:['Home','Network','Teknolohiya','Pagbuo','Platform','Komunidad','Club','Ikonekta ang wallet','Wika','Time zone','Mga kagustuhang panrehiyon','May ilang nilalaman na nasa Ingles pa rin.'],
 nl:['Startpagina','Netwerk','Technologie','Ontwikkeling','Platform','Community','Club','Wallet verbinden','Taal','Tijdzone','Regionale voorkeuren','Sommige inhoud blijft in het Engels.'],
 ja:['ホーム','ネットワーク','技術','開発','プラットフォーム','コミュニティ','クラブ','ウォレットを接続','言語','タイムゾーン','地域設定','一部のページは英語のままです。'],
 pl:['Strona główna','Sieć','Technologia','Rozwój','Platforma','Społeczność','Klub','Połącz portfel','Język','Strefa czasowa','Preferencje regionalne','Część treści pozostaje po angielsku.'],
 uk:['Головна','Мережа','Технології','Розробка','Платформа','Спільнота','Клуб','Підключити гаманець','Мова','Часовий пояс','Регіональні налаштування','Частина вмісту залишається англійською.'],
 ro:['Acasă','Rețea','Tehnologie','Dezvoltare','Platformă','Comunitate','Club','Conectează portofelul','Limbă','Fus orar','Preferințe regionale','Unele conținuturi rămân în engleză.'],
 th:['หน้าแรก','เครือข่าย','เทคโนโลยี','การพัฒนา','แพลตฟอร์ม','ชุมชน','คลับ','เชื่อมต่อกระเป๋าเงิน','ภาษา','เขตเวลา','การตั้งค่าภูมิภาค','เนื้อหาบางส่วนยังเป็นภาษาอังกฤษ'],
 ko:['홈','네트워크','기술','개발','플랫폼','커뮤니티','클럽','지갑 연결','언어','시간대','지역 설정','일부 페이지 내용은 영어로 표시됩니다.'],
 ru:['Главная','Сеть','Технологии','Разработка','Платформа','Сообщество','Клуб','Подключить кошелёк','Язык','Часовой пояс','Региональные настройки','Часть содержимого остаётся на английском.'],
 'zh-CN':['首页','网络','技术','开发','平台','社区','俱乐部','连接钱包','语言','时区','区域偏好设置','部分页面内容仍为英文。'],
 hi:['होम','नेटवर्क','प्रौद्योगिकी','विकास','प्लेटफ़ॉर्म','समुदाय','क्लब','वॉलेट जोड़ें','भाषा','समय क्षेत्र','क्षेत्रीय प्राथमिकताएँ','कुछ पृष्ठों की सामग्री अभी अंग्रेज़ी में है।'],
 ar:['الرئيسية','الشبكة','التقنية','التطوير','المنصة','المجتمع','النادي','ربط المحفظة','اللغة','المنطقة الزمنية','التفضيلات الإقليمية','لا يزال بعض محتوى الصفحات باللغة الإنجليزية.'],
 tr:['Ana sayfa','Ağ','Teknoloji','Geliştirme','Platform','Topluluk','Kulüp','Cüzdanı bağla','Dil','Saat dilimi','Bölgesel tercihler','Bazı sayfa içerikleri İngilizce olarak kalır.'],
 vi:['Trang chủ','Mạng','Công nghệ','Phát triển','Nền tảng','Cộng đồng','Câu lạc bộ','Kết nối ví','Ngôn ngữ','Múi giờ','Tùy chọn khu vực','Một số nội dung vẫn bằng tiếng Anh.']
}
export const globalDictionaries=Object.fromEntries(Object.entries(rows).map(([id,values])=>[id,new Map(keys.map((key,i)=>[key,values[i]]))]))

// Compact settings panel labels, included in the normal translation lookup.
const settingsLabels={
 'pt-BR':['Configurações','Modo escuro'],es:['Configuración','Modo oscuro'],de:['Einstellungen','Dunkelmodus'],it:['Impostazioni','Modalità scura'],fr:['Paramètres','Mode sombre'],fil:['Mga setting','Dark mode'],nl:['Instellingen','Donkere modus'],ja:['設定','ダークモード'],pl:['Ustawienia','Tryb ciemny'],uk:['Налаштування','Темний режим'],ro:['Setări','Mod întunecat'],th:['การตั้งค่า','โหมดมืด'],ko:['설정','다크 모드'],ru:['Настройки','Тёмный режим'],'zh-CN':['设置','深色模式'],hi:['सेटिंग्स','डार्क मोड'],ar:['الإعدادات','الوضع الداكن'],tr:['Ayarlar','Koyu mod'],vi:['Cài đặt','Chế độ tối']
}
for(const [id,[settings,dark]] of Object.entries(settingsLabels)){const dict=globalDictionaries[id]??(globalDictionaries[id]=new Map());dict.set('Settings',settings);dict.set('Dark mode',dark)}
