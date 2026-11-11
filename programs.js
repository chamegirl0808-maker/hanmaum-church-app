// 사역 프로그램 데이터 — 내용과 사진을 여기서만 고치면 됩니다.
// 사진: img/programs/ 폴더의 임시 Pexels 무료 사진. 교회 사진으로 바꿀 때 경로만 수정하세요.
window.MINISTRIES = {
  m1: { name: "참된 예배자가 되는 교회", verse: "요한복음 4:23-24" },   // 주보 출처
  m2: { name: "선교 사명을 감당하는 교회", verse: "마태복음 28:18-20" }, // 주보 출처
  m3: { name: "영적 리더를 훈련하는 교회", verse: "디모데후서 2:1-2" },  // 주보 출처
  m4: { name: "평신도들과 동역하는 교회", verse: "에베소서 4:11-12" }    // 주보 출처
};
window.PROGRAMS = {
  "worship-school": { title: "예배자 학교", ministry: "m1", // 이름: 주보 출처
    photos: ["img/programs/worship-school-1.jpg","img/programs/worship-school-2.jpg","img/programs/worship-school-3.jpg"],
    desc: "예배의 의미와 바른 자세를 말씀으로 배우는 시간입니다. 형식이 아닌 마음으로 드리는 예배, 삶으로 이어지는 예배를 배우며 참된 예배자로 함께 자라 갑니다.",
    note: "10월 4일 주요 행사로 ‘예배자-임직자 교육’이 있었습니다. (주보 10월 예배위원표)" }, // 주보 출처
  "praise-leader": { title: "찬양 인도자 교육", ministry: "m1",
    photos: ["img/programs/praise-leader-1.jpg","img/programs/praise-leader-2.jpg","img/programs/praise-leader-3.jpg"],
    desc: "찬양으로 예배를 섬길 인도자를 세웁니다. 찬양의 영성과 인도하는 법을 배우고, 회중이 하나님께 마음을 열도록 돕는 섬김을 훈련합니다." },
  "beniel": { title: "브니엘 찬양단", ministry: "m1", // 확인 필요 (주보 사역 목록에는 없음, 기존 앱 태그)
    photos: ["img/programs/beniel-1.jpg","img/programs/beniel-2.jpg","img/programs/beniel-3.jpg"],
    desc: "\"하나님의 얼굴을 뵈었다\"는 브니엘의 고백처럼, 하나님을 만나는 기쁨으로 예배를 여는 찬양단입니다. 찬양을 사랑하는 분은 누구나 함께하실 수 있습니다." },
  "obyeongieo": { title: "오병이어", ministry: "m2",
    photos: ["img/programs/obyeongieo-1.jpg","img/programs/obyeongieo-2.jpg","img/programs/obyeongieo-3.jpg"],
    desc: "작은 떡과 물고기를 주님께 드린 소년의 마음으로, 성도들의 정성을 모아 어려운 이웃에게 나누는 섬김 사역입니다.",
    note: "교회 헌금 항목에 ‘오병이어’ 목적헌금이 있어 성도님들의 정성으로 이어지고 있습니다." }, // 주보·수입보고서 출처
  "hangul": { title: "한글교실", ministry: "m2",
    photos: ["img/programs/hangul-1.jpg","img/programs/hangul-2.jpg","img/programs/hangul-3.jpg"],
    desc: "필리핀 이웃들에게 한글과 한국어를 가르치며 우정을 쌓고, 그 만남 속에서 복음의 사랑을 전합니다.",
    note: "교회 헌금 항목에 ‘한글교실’ 목적헌금이 있습니다." }, // 수입보고서 출처
  "prison": { title: "교정선교", ministry: "m2",
    photos: ["img/programs/prison-1.jpg","img/programs/prison-2.jpg"],
    desc: "교도소에 있는 이들을 찾아가 말씀과 위로를 전하고, 하나님 안에서 새로운 삶을 시작하도록 돕습니다." },
  "relief": { title: "긴급구호", ministry: "m2",
    photos: ["img/programs/relief-1.jpg","img/programs/relief-2.jpg","img/programs/relief-3.jpg"],
    desc: "재난과 갑작스러운 어려움을 만난 이웃에게 필요한 도움을 신속히 전하며, 그리스도의 사랑을 행동으로 보여 줍니다." },
  "minister": { title: "사역자 훈련", ministry: "m3",
    photos: ["img/programs/minister-1.jpg","img/programs/minister-2.jpg","img/programs/minister-3.jpg"],
    desc: "교회의 여러 사역을 맡아 섬길 일꾼을 준비시킵니다. 각자 받은 은사를 발견하고, 겸손과 충성으로 섬기는 법을 배웁니다." },
  "lay-mission": { title: "평신도 선교사 훈련원", ministry: "m3",
    photos: ["img/programs/lay-mission-1.jpg","img/programs/lay-mission-2.jpg"],
    desc: "평범한 성도가 선교사로 준비되어 파송되는 훈련 과정입니다. 말씀, 선교 이해, 현지 사역 실습을 통해 모든 예배자가 선교의 사명을 감당하도록 돕습니다.",
    note: "10월 25일 한국에서 선교팀이 찾아올 예정입니다. 은혜로운 사역이 되도록 기도 부탁드립니다." }, // 주보 광고 출처
  "youth": { title: "청소년교회", ministry: "m4",
    photos: ["img/programs/youth-1.jpg","img/programs/youth-2.jpg"],
    desc: "중고등학생들이 예배와 말씀 안에서 믿음의 뿌리를 내리고, 서로 사랑하며 함께 자라 가는 다음 세대 공동체입니다.",
    note: "중고등학생부 예배: 주일 오후 1:30 · 기도제목: 청소년들의 신앙 정립, 비전 정립, 인성 정립, 학습 습관 정립 · 청소년부 코스타(10월 28~30일)" }, // 주보 출처
  "culture": { title: "재능별 문화교육 분야 주도", ministry: "m4",
    photos: ["img/programs/culture-1.jpg","img/programs/culture-2.jpg","img/programs/culture-3.jpg"],
    desc: "성도들이 가진 재능으로 음악, 예술, 언어 등 다양한 배움을 나누며, 교회와 이웃을 섬기고 함께 성장하는 자리입니다." }
};
