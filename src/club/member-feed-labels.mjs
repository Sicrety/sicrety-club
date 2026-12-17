// Canonical filters remain unchanged; only display labels are localized.
const rows = {
  "en": [
    "For You",
    "Following",
    "Friends",
    "Trending"
  ],
  "pt-BR": [
    "Para você",
    "Seguindo",
    "Amigos",
    "Em alta"
  ],
  "es": [
    "Para ti",
    "Siguiendo",
    "Amigos",
    "Tendencias"
  ],
  "de": [
    "Für dich",
    "Gefolgt",
    "Freunde",
    "Im Trend"
  ],
  "it": [
    "Per te",
    "Seguiti",
    "Amici",
    "Tendenze"
  ],
  "fr": [
    "Pour vous",
    "Abonnements",
    "Amis",
    "Tendances"
  ],
  "fil": [
    "Para sa iyo",
    "Sinusundan",
    "Mga kaibigan",
    "Trending"
  ],
  "nl": [
    "Voor jou",
    "Volgend",
    "Vrienden",
    "Trending"
  ],
  "ja": [
    "おすすめ",
    "フォロー中",
    "友達",
    "トレンド"
  ],
  "pl": [
    "Dla Ciebie",
    "Obserwowani",
    "Znajomi",
    "Popularne"
  ],
  "uk": [
    "Для вас",
    "Підписки",
    "Друзі",
    "Популярне"
  ],
  "ro": [
    "Pentru tine",
    "Urmăriți",
    "Prieteni",
    "În tendințe"
  ],
  "th": [
    "สำหรับคุณ",
    "กำลังติดตาม",
    "เพื่อน",
    "กำลังนิยม"
  ],
  "ko": [
    "추천",
    "팔로잉",
    "친구",
    "인기"
  ],
  "ru": [
    "Для вас",
    "Подписки",
    "Друзья",
    "Популярное"
  ],
  "zh-CN": [
    "为你推荐",
    "关注",
    "好友",
    "热门"
  ],
  "hi": [
    "आपके लिए",
    "फ़ॉलोइंग",
    "मित्र",
    "चर्चित"
  ],
  "ar": [
    "لك",
    "المتابَعون",
    "الأصدقاء",
    "الرائج"
  ],
  "tr": [
    "Sana özel",
    "Takip edilenler",
    "Arkadaşlar",
    "Gündem"
  ],
  "vi": [
    "Dành cho bạn",
    "Đang theo dõi",
    "Bạn bè",
    "Thịnh hành"
  ]
};
const keys = rows.en;
export function memberFeedLabel(locale,key){const i=keys.indexOf(key);return i<0?key:(rows[locale]||keys)[i];}
