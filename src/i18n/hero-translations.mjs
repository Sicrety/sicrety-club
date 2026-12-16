const keys=['Privacy is','Freedom.','A permissionless ecosystem for fair participation and open finance.','Start Trading ↗','Explore Ecosystem','Fair for Everyone','Built on EROS']
const rows={
de:['Privatsphäre bedeutet','Freiheit.','Ein offenes Ökosystem für faire Teilnahme und offene Finanzen.','Handel starten ↗','Ökosystem entdecken','Fair für alle','Auf EROS aufgebaut'],
it:['La privacy è','libertà.','Un ecosistema senza permessi per una partecipazione equa e una finanza aperta.','Inizia a negoziare ↗','Esplora l’ecosistema','Equo per tutti','Basato su EROS'],
fr:['La confidentialité, c’est la','liberté.','Un écosystème sans autorisation pour une participation équitable et une finance ouverte.','Commencer à trader ↗','Explorer l’écosystème','Équitable pour tous','Construit sur EROS'],
fil:['Ang privacy ay','kalayaan.','Isang bukas na ecosystem para sa patas na pakikilahok at bukas na pananalapi.','Magsimulang mag-trade ↗','Tuklasin ang ecosystem','Patas para sa lahat','Binuo sa EROS'],
nl:['Privacy is','vrijheid.','Een ecosysteem zonder toestemming voor eerlijke deelname en open financiën.','Begin met handelen ↗','Ontdek het ecosysteem','Eerlijk voor iedereen','Gebouwd op EROS'],
ja:['プライバシーは','自由。','公平な参加とオープンな金融のための許可不要のエコシステム。','取引を開始 ↗','エコシステムを探索','すべての人に公平','EROSを基盤に構築'],
pl:['Prywatność to','wolność.','Ekosystem bez zezwoleń, zapewniający uczciwe uczestnictwo i otwarte finanse.','Rozpocznij handel ↗','Poznaj ekosystem','Sprawiedliwie dla wszystkich','Oparte na EROS'],
uk:['Приватність — це','свобода.','Екосистема без дозволів для справедливої участі та відкритих фінансів.','Почати торгівлю ↗','Дослідити екосистему','Справедливо для всіх','Побудовано на EROS'],
ro:['Confidențialitatea înseamnă','libertate.','Un ecosistem fără permisiuni pentru participare echitabilă și finanțe deschise.','Începe tranzacționarea ↗','Explorează ecosistemul','Echitabil pentru toți','Construit pe EROS'],
th:['ความเป็นส่วนตัวคือ','เสรีภาพ','ระบบนิเวศที่ไม่ต้องขออนุญาตเพื่อการมีส่วนร่วมอย่างเป็นธรรมและการเงินแบบเปิด','เริ่มซื้อขาย ↗','สำรวจระบบนิเวศ','เป็นธรรมสำหรับทุกคน','สร้างบน EROS'],
ko:['프라이버시는','자유입니다.','공정한 참여와 개방형 금융을 위한 무허가 생태계.','거래 시작 ↗','생태계 탐색','모두에게 공정하게','EROS 기반'],
ru:['Приватность — это','свобода.','Экосистема без разрешений для справедливого участия и открытых финансов.','Начать торговлю ↗','Изучить экосистему','Справедливо для всех','На базе EROS'],
'zh-CN':['隐私即','自由。','一个支持公平参与和开放金融的无许可生态系统。','开始交易 ↗','探索生态系统','人人公平','基于 EROS 构建'],
hi:['निजता ही','स्वतंत्रता है।','निष्पक्ष भागीदारी और खुले वित्त के लिए अनुमति-रहित पारिस्थितिकी तंत्र।','ट्रेडिंग शुरू करें ↗','पारिस्थितिकी तंत्र देखें','सभी के लिए निष्पक्ष','EROS पर निर्मित'],
ar:['الخصوصية هي','الحرية.','منظومة مفتوحة بلا إذن للمشاركة العادلة والتمويل المفتوح.','ابدأ التداول ↗','استكشف المنظومة','عادل للجميع','مبني على EROS'],
tr:['Gizlilik','özgürlüktür.','Adil katılım ve açık finans için izinsiz bir ekosistem.','İşleme başla ↗','Ekosistemi keşfet','Herkes için adil','EROS üzerine kurulu'],
vi:['Quyền riêng tư là','tự do.','Hệ sinh thái không cần cấp phép cho sự tham gia công bằng và tài chính mở.','Bắt đầu giao dịch ↗','Khám phá hệ sinh thái','Công bằng cho mọi người','Xây dựng trên EROS']
}
export const heroDictionaries=Object.fromEntries(Object.entries(rows).map(([id,values])=>[id,new Map(keys.map((key,i)=>[key,values[i]]))]))
