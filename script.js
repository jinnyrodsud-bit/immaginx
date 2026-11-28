/// ======================================
// 1. ตั้งค่ารูปภาพ
// ======================================

const ASSETS = {
  intro: "intro.gif",

  scenes: {
    "1.1": "1.1.gif",
    "1.2": "1.2.gif",
    "1.3": "1.3.gif",
    "2.1": "2.1.gif",
    "2.2": "2.2.gif",
    "2.3": "2.3.gif",
    "3.6": "3.6.gif",
    "4.1": "4.1.gif",
    "4.2": "4.2.gif",
    "5.1": "5.1.gif",
    "5.2": "5.2.gif"
  },

  districts: {
    AFX: "YANAFX.gif",
    DEN: "YANDEN.gif",
    DGA: "YANDGA.gif",
    DGD: "YANDGD.gif",
    IGD: "YANIGD.gif"
  },

  characters: {
    AFX: "result-AFX.png",
    DEN: "result-DEN.png",
    DGA: "result-DGA.png",
    DGD: "result-DGD.png",
    IGD: "result-IGD.png"
  }
};

// ======================================
// 2. ข้อมูลสาขาและผลลัพธ์
// ======================================

const MAJORS = {
  DGA: {
    name: "นักรังสรรค์จินตนาการ",
    major: "Digital Arts",
    description:
      "ภาพวาดของเธอคือสีแรกที่ล้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า นี่แหละโลกที่เราเคยฝันถึง",

    jobs: [
      "Illustrator",
      "Concept Artist",
      "Character Designer",
      "Webtoon / Comic Artist",
      "Storyboard Artist",
      "Background Artist",
      "Art Toy Designer",
      "Sticker / LINE Creator",
      "Children's Book Illustrator",
      "Visual Development Artist"
    ]
  },

  DGD: {
    name: "นักสร้างอัตลักษณ์แห่งธานี",
    major: "Digital Graphic Design",
    description:
      "ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน",

    jobs: [
      "Graphic Designer",
      "Brand Identity Designer",
      "Art Director",
      "UI Designer",
      "Packaging Designer",
      "Editorial Designer",
      "Social Media Designer",
      "Motion Graphic Designer",
      "Poster / Key Visual Designer",
      "Creative Director"
    ]
  },

  IGD: {
    name: "นักสร้างสนามเล่น",
    major: "Interactive and Game Design",
    description:
      "ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ",

    jobs: [
      "Game Designer",
      "Level Designer",
      "Game Artist",
      "UI/UX Designer for Games",
      "VR / AR Designer",
      "Game Producer",
      "Narrative Designer",
      "Technical Artist",
      "Playtest Designer",
      "Esports Content Producer"
    ]
  },

  AFX: {
    name: "ผู้มอบชีวิตแก่ภาพ",
    major: "Computer Animation and Visual Effects",
    description:
      "ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว",

    jobs: [
      "3D Animator",
      "3D Modeler",
      "VFX Artist",
      "Compositor",
      "Rigging Artist",
      "Lighting Artist",
      "Texture Artist",
      "Motion Capture Artist",
      "Layout / Previs Artist",
      "Visual Effects Supervisor"
    ]
  },

  DEN: {
    name: "ผู้รวมใจให้เป็นหนึ่ง",
    major: "Digital Entertainment",
    description:
      "เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน",

    jobs: [
      "Content Creator",
      "Event / Show Producer",
      "Streaming Producer",
      "VTuber / Virtual Talent Producer",
      "Entertainment Marketer",
      "Social Media Manager",
      "Video Producer",
      "Community Manager",
      "Scriptwriter",
      "Brand Experience Designer"
    ]
  }
};


// ======================================
// 3. ระบบคะแนน
// ======================================

const CODES = ["DGA", "DGD", "IGD", "AFX", "DEN"];

let scores = {};
let answers = {};
let currentScene = 0;
let selectedDistrict = "";
let selectedOccupation = "";

function resetScores() {
  scores = {
    DGA: 0,
    DGD: 0,
    IGD: 0,
    AFX: 0,
    DEN: 0
  };

  answers = {};
}

resetScores();

function addScore(sceneId, code) {
  scores[code]++;
  answers[sceneId] = code;
}


// ======================================
// 4. คำถามและตัวเลือก
// ======================================

const scenes = [

  {
    id: "1.1",
    chapter: "บทที่ 1 : ตื่นในเมืองไร้สี",
    title: "ตื่นมา",
    description:
      "ดวงไฟลอยมาใกล้ ๆ แล้วกระซิบว่า เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย สิ่งแรกที่เธอทำคือ…",
    image: ASSETS.scenes["1.1"],
    choices: [
      { text: "หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง", code: "DGA" },
      { text: "เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น", code: "DGD" },
      { text: "ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง", code: "IGD" },
      { text: "ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้", code: "AFX" },
      { text: "ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส", code: "DEN" }
    ]
  },

  {
    id: "1.2",
    chapter: "บทที่ 1 : ตื่นในเมืองไร้สี",
    title: "ของติดตัว",
    description: "ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว เธอเลือกหยิบ…",
    image: ASSETS.scenes["1.2"],
    choices: [
      { text: "สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า", code: "DGA" },
      { text: "ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง", code: "DGD" },
      { text: "ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น", code: "IGD" },
      { text: "กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้", code: "AFX" },
      { text: "ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง", code: "DEN" }
    ]
  },

  {
    id: "1.3",
    chapter: "บทที่ 1 : ตื่นในเมืองไร้สี",
    title: "ทางแยกห้าสาย",
    description: "ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน เธอเดินเข้าสายไหนก่อน",
    image: ASSETS.scenes["1.3"],
    choices: [
      { text: "สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด", code: "DGA" },
      { text: "สายที่เต็มไปด้วยป้ายร้านและโลโก้", code: "DGD" },
      { text: "สายที่มีเสียงเกมกับแสงไฟหลากสี", code: "IGD" },
      { text: "สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์", code: "AFX" },
      { text: "สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน", code: "DEN" }
    ]
  },

  {
    id: "2.1",
    chapter: "บทที่ 2 : ปัญหาของชาวเมือง",
    title: "สะพานที่พังครึ่งหนึ่ง",
    description: "สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่ เธอจะข้ามไปยังไง",
    image: ASSETS.scenes["2.1"],
    choices: [
      { text: "วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ", code: "DGA" },
      { text: "ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง", code: "DGD" },
      { text: "ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง", code: "IGD" },
      { text: "ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น", code: "AFX" },
      { text: "ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ", code: "DEN" }
    ]
  },

  {
    id: "2.2",
    chapter: "บทที่ 2 : ปัญหาของชาวเมือง",
    title: "เด็กน้อยร้องไห้",
    description: "เด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง",
    image: ASSETS.scenes["2.2"],
    choices: [
      { text: "วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้", code: "DGA" },
      { text: "ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้", code: "DGD" },
      { text: "สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น", code: "IGD" },
      { text: "ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้", code: "AFX" },
      { text: "ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น", code: "DEN" }
    ]
  },

  {
    id: "2.3",
    chapter: "บทที่ 2 : ปัญหาของชาวเมือง",
    title: "ร้านเก่าแก่ที่ใกล้ปิด",
    description: "เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว เธอตอบเขาว่า…",
    image: ASSETS.scenes["2.3"],
    choices: [
      { text: "หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร", code: "DGA" },
      { text: "หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน", code: "DGD" },
      { text: "หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ", code: "IGD" },
      { text: "หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก", code: "AFX" },
      { text: "หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา", code: "DEN" }
    ]
  },

  {
    id: "3.6",
    chapter: "ด่านทดสอบหน้าประตูหินผา",
    title: "เธอพร้อมฝึกอะไรทุกวัน",
    description: "ไม่ว่าเธอจะเดินมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ก่อนผ่านไปต่อ ประตูถามว่า เธอพร้อมฝึกอะไรทุกวัน",
    image: ASSETS.scenes["3.6"],
    choices: [
      { text: "วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น", code: "DGA" },
      { text: "จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว", code: "DGD" },
      { text: "คิดเป็นระบบ เป็นขั้นเป็นตอน", code: "IGD" },
      { text: "ทำให้ภาพเคลื่อนไหวและดูสมจริง", code: "AFX" },
      { text: "พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน", code: "DEN" }
    ]
  },

  {
    id: "4.1",
    chapter: "บทที่ 4 : เพื่อนร่วมทาง",
    title: "เจอเพื่อนสี่คน",
    description: "ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่…",
    image: ASSETS.scenes["4.1"],
    choices: [
      { text: "ช่วยวาดภาพให้ทุกคนเห็นตรงกัน", code: "DGA" },
      { text: "ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ", code: "DGD" },
      { text: "คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก", code: "IGD" },
      { text: "ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง", code: "AFX" },
      { text: "เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน", code: "DEN" }
    ]
  },

  {
    id: "4.2",
    chapter: "บทที่ 4 : เพื่อนร่วมทาง",
    title: "เพื่อนเห็นไม่ตรงกัน",
    description: "กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร",
    image: ASSETS.scenes["4.2"],
    choices: [
      { text: "วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง", code: "DGA" },
      { text: "ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น", code: "DGD" },
      { text: "เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์", code: "IGD" },
      { text: "ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง", code: "AFX" },
      { text: "ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้", code: "DEN" }
    ]
  },

  {
    id: "5.1",
    chapter: "บทที่ 5 : คืนเทศกาล",
    title: "ขึ้นเวที",
    description: "เวทีว่างเปล่ากำลังรอเธออยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…",
    image: ASSETS.scenes["5.1"],
    choices: [
      { text: "ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง", code: "DGA" },
      { text: "ภาพลักษณ์ใหม่ของเมืองที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน", code: "DGD" },
      { text: "เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน", code: "IGD" },
      { text: "โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง", code: "AFX" },
      { text: "การแสดงสดที่ทุกคนมีส่วนร่วมได้", code: "DEN" }
    ]
  },

  {
    id: "5.2",
    chapter: "บทที่ 5 : คืนเทศกาล",
    title: "สีกลับมาแล้ว",
    description: "เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เธออยากให้พวกเขาจำเธอว่าเป็นใคร",
    image: ASSETS.scenes["5.2"],
    choices: [
      { text: "คนที่ให้กำเนิดตัวละครที่ทุกคนรัก", code: "DGA" },
      { text: "คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์", code: "DGD" },
      { text: "คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น", code: "IGD" },
      { text: "คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง", code: "AFX" },
      { text: "คนที่ทำให้ทุกคนมารวมกันได้", code: "DEN" }
    ]
  }
];


// ======================================
// 5. ข้อมูลย่านบทที่ 3
// ======================================

const districts = {
  DGA: {
    name: "ย่านศิลป์: ตรอกจินตนาการ",
    image: ASSETS.districts.DGA,
    question: "เธออยากเป็นคนแบบไหนในเมืองนี้",
    jobs: [
      "Character Designer",
      "Concept Artist / Background Artist",
      "Webtoon / Comic / Storyboard Artist",
      "Illustrator / Art Toy / Sticker Creator"
    ],
    choices: [
      "คนที่สร้างตัวละครให้ทั้งโลกจำได้",
      "คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต",
      "คนที่เล่าเรื่องด้วยภาพหลายช่อง",
      "คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม"
    ]
  },

  DGD: {
    name: "ย่านดีไซน์: ถนนเอกลักษณ์",
    image: ASSETS.districts.DGD,
    question: "ถ้าได้ฝากลายเซ็นแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน",
    jobs: [
      "Brand Identity Designer",
      "UI Designer",
      "Packaging Designer",
      "Art Director / Key Visual Designer"
    ],
    choices: [
      "ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน",
      "หน้าจอแอปและเว็บไซต์ของเมือง",
      "กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้",
      "โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง"
    ]
  },

  IGD: {
    name: "ย่านเกม: สนามแห่งการเล่น",
    image: ASSETS.districts.IGD,
    question: "เกมของเธอจะเริ่มจากอะไร",
    jobs: [
      "Game Designer / Level Designer",
      "Game Artist",
      "VR / AR Designer",
      "Game Producer"
    ],
    choices: [
      "คิดกติกาและระบบให้คนเล่นแล้วติดใจ",
      "ออกแบบฉากและตัวละครในเกม",
      "สร้างโลกเสมือนที่เดินเข้าไปได้จริง",
      "ดูแลทีมให้เกมไปถึงมือผู้เล่นได้"
    ]
  },

  AFX: {
    name: "ย่านภาพยนตร์: กำแพงแห่งเรื่องราว",
    image: ASSETS.districts.AFX,
    question: "เธออยากคุมฉากไหนของหนังเรื่องนี้",
    jobs: [
      "3D Animator / Rigging Artist",
      "3D Modeler / Texture Artist",
      "VFX Artist",
      "Compositor"
    ],
    choices: [
      "ตัวละครที่ขยับเหมือนมีชีวิตจริง",
      "ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า",
      "ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ",
      "การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว"
    ]
  },

  DEN: {
    name: "ย่านบันเทิง: เวทีแห่งตัวตน",
    image: ASSETS.districts.DEN,
    question: "บทบาทไหนทำให้เธอใจเต้นแรงที่สุด",
    jobs: [
      "Content Creator / Scriptwriter",
      "Event / Show Producer",
      "Virtual Talent / Streaming Producer",
      "Entertainment Marketer / Community Manager"
    ],
    choices: [
      "คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์",
      "คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน",
      "คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์",
      "คนที่ทำให้ชุมชนแฟนคลับเติบโต"
    ]
  }
};


// ======================================
// 6. ระบบเริ่มเกมและเปลี่ยนหน้า
// ======================================

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function startGame() {
  resetScores();
  currentScene = 0;
  selectedDistrict = "";
  selectedOccupation = "";

  showScene();
  showScreen("story");
}


// ======================================
// 7. ระบบสุ่มลำดับตัวเลือก
// ======================================

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}


// ======================================
// 8. แสดงฉาก
// ======================================

function showScene() {
  const scene = scenes[currentScene];

  document.getElementById("chapterTitle").textContent =
    scene.chapter;

  document.getElementById("progress").textContent =
    `ฉาก ${currentScene + 1} / ${scenes.length}`;

  document.getElementById("sceneImage").src =
    scene.image;

  document.getElementById("sceneTitle").textContent =
    scene.title;

  document.getElementById("sceneDescription").textContent =
    scene.description;

  const choiceContainer = document.getElementById("choices");
  choiceContainer.innerHTML = "";

  const randomizedChoices = shuffle(scene.choices);

  randomizedChoices.forEach(choice => {
    const button = document.createElement("button");

    button.className = "choice-button";
    button.textContent = choice.text;

    button.onclick = () => {
      addScore(scene.id, choice.code);
      nextScene();
    };

    choiceContainer.appendChild(button);
  });
}


// ======================================
// 9. เปลี่ยนฉาก
// ======================================

function nextScene() {
  currentScene++;

  if (currentScene === 6) {
    showDistrict();
    return;
  }

  if (currentScene >= scenes.length) {
    showScreen("passport");
    return;
  }

  showScene();
}


// ======================================
// 10. คำนวณคะแนนเพื่อเลือกย่าน
// ======================================

function getDistrictsByScore() {
  const firstSix = ["1.1", "1.2", "1.3", "2.1", "2.2", "2.3"];

  const districtScores = {
    DGA: 0,
    DGD: 0,
    IGD: 0,
    AFX: 0,
    DEN: 0
  };

  firstSix.forEach(sceneId => {
    const answer = answers[sceneId];

    if (answer) {
      districtScores[answer]++;
    }
  });

  const sorted = [...CODES].sort(
    (a, b) => districtScores[b] - districtScores[a]
  );

  const first = sorted[0];
  const second = sorted[1];

  const candidates = [first];

  if (
    districtScores[first] - districtScores[second] <= 1
  ) {
    candidates.push(second);
  }

  return candidates;
}


// ======================================
// 11. เข้าสู่ย่านบทที่ 3
// ======================================

function showDistrict() {
  const candidates = getDistrictsByScore();

  // ถ้ามี 2 ย่านที่คะแนนใกล้กัน ให้สุ่มเลือก 1 ย่าน
  selectedDistrict =
    candidates[Math.floor(Math.random() * candidates.length)];

  const district = districts[selectedDistrict];

  document.getElementById("chapterTitle").textContent =
    "บทที่ 3 : ย่านของเธอ";

  document.getElementById("progress").textContent =
    "บทที่ 3";

  document.getElementById("sceneImage").src =
    district.image;

  document.getElementById("sceneTitle").textContent =
    district.name;

  document.getElementById("sceneDescription").textContent =
    district.question;

  const choiceContainer = document.getElementById("choices");
  choiceContainer.innerHTML = "";

  const randomizedJobs = shuffle(
    district.choices.map((text, index) => ({
      text,
      job: district.jobs[index]
    }))
  );

  randomizedJobs.forEach(choice => {
    const button = document.createElement("button");

    button.className = "choice-button";
    button.textContent = choice.text;

    button.onclick = () => {
      selectedOccupation = choice.job;

      currentScene = 6;
      showScene();
    };

    choiceContainer.appendChild(button);
  });
}


// ======================================
// 12. คำนวณผลลัพธ์สุดท้าย
// ======================================

function calculateResult() {
  const sorted = [...CODES].sort(
    (a, b) => scores[b] - scores[a]
  );

  const first = sorted[0];
  const second = sorted[1];

  // ถ้าคะแนนสูงสุดเสมอกัน ใช้คำตอบฉาก 5.2 ตัดสิน
  if (scores[first] === scores[second]) {
    const finalAnswer = answers["5.2"];

    if (finalAnswer) {
      return {
        type: "single",
        codes: [finalAnswer]
      };
    }
  }

  // ถ้าคะแนนสองอันดับแรกห่างกันไม่เกิน 1 คะแนน
  if (scores[first] - scores[second] <= 1) {
    return {
      type: "mixed",
      codes: [first, second]
    };
  }

  return {
    type: "single",
    codes: [first]
  };
}


// ======================================
// 13. แสดงหน้าผลลัพธ์
// ======================================


function showResult() {
  // คำนวณสายที่ได้จากคะแนนสะสม
  const result = calculateResult();

  const primary = MAJORS[result.codes[0]];

  // แสดงภาพตัวละคร (แก้จาก ASSETS.results เป็น ASSETS.characters)
  const resultImage = document.getElementById("resultImage");

  resultImage.src = ASSETS.characters[result.codes[0]];
  resultImage.alt = primary.name;

  // แสดงชื่อสาย
  document.getElementById("resultTitle").textContent =
    result.type === "mixed"
      ? `${primary.name} และ ${MAJORS[result.codes[1]].name}`
      : primary.name;

  // แสดงคำอธิบาย
  document.getElementById("resultDescription").textContent =
    result.type === "mixed"
      ? primary.description + " " +
        MAJORS[result.codes[1]].description
      : primary.description;

  // รวมอาชีพของสายที่ได้
  const jobs = [];

  result.codes.forEach(code => {
    jobs.push(...MAJORS[code].jobs);
  });

  // อาชีพที่เลือกในย่านบทที่ 3 แสดงเป็นอันดับแรก
  if (selectedOccupation) {
    const index = jobs.indexOf(selectedOccupation);

    if (index !== -1) {
      jobs.splice(index, 1);
    }

    jobs.unshift(selectedOccupation);
  }

  document.getElementById("resultJobs").textContent =
    jobs.join(" • ");

  // แสดงสาขาที่เกี่ยวข้อง
  document.getElementById("resultMajor").textContent =
    result.codes.map(code => MAJORS[code].major).join(" + ");

  // แสดงย่านที่เดินทางไป
  document.getElementById("districtResult").textContent =
    selectedDistrict
      ? `ย่านที่เธอได้เดินทางไป: ${districts[selectedDistrict].name}`
      : "";

  // เปลี่ยนไปหน้าผลลัพธ์
  showScreen("result");
}


// ======================================
// 14. จำกัดการเลือกปัจจัยไม่เกิน 2 ข้อ
// ======================================

document.querySelectorAll('input[name="factor"]').forEach(input => {
  input.addEventListener("change", () => {
    const checked = document.querySelectorAll(
      'input[name="factor"]:checked'
    );

    if (checked.length > 2) {
      input.checked = false;
      alert("เลือกได้สูงสุด 2 ข้อ");
    }
  });
});


// ======================================
// 15. เล่นซ้ำ
// ======================================

function restartGame() {
  resetScores();

  currentScene = 0;
  selectedDistrict = "";
  selectedOccupation = "";

  document.getElementById("passportForm").reset();

  showScreen("intro");
}