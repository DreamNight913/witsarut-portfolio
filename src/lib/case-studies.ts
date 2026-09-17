import type { Locale } from "@/components/portfolio-patterns";

export type CaseCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  overviewTitle: string;
  overview: string;
  galleryTitle?: string;
  galleryDescription?: string;
  challengeTitle: string;
  challenge: string;
  processTitle: string;
  steps: Array<{ title: string; text: string }>;
  deliverablesTitle: string;
  deliverables: string[];
  reflectionTitle: string;
  reflection: string;
  contactTitle: string;
};

export type CaseStudy = {
  slug: string;
  number: string;
  image: string;
  imageAlt: string;
  mediaClassName?: string;
  hideChallenge?: boolean;
  gallery?: Array<{
    src: string;
    alt: string;
    label: string;
    className?: string;
  }>;
  meta: Array<[string, string]>;
  copy: Record<Locale, CaseCopy>;
};

export const caseStudies: Record<string, CaseStudy> = {
  mevote: {
    slug: "mevote",
    number: "01",
    image: "/image/projects/mevote-mobile-webapp.png",
    imageAlt: "MeVote mobile web app shown on two phone mockups with voting and result screens",
    mediaClassName: "bg-transparent",
    hideChallenge: true,
    gallery: [
      {
        src: "/image/projects/mevote-mobile-webapp.png",
        alt: "MeVote mobile web app shown on two phone mockups",
        label: "Mobile Web App",
        className: "bg-transparent",
      },
      {
        src: "/image/projects/mevote-mobile-screens.png",
        alt: "MeVote mobile web app screens showing entry, voting, poll detail, and results",
        label: "Mobile screens",
      },
      {
        src: "/image/projects/mevote-backoffice-detail.png",
        alt: "MeVote backoffice poll detail screen",
        label: "Backoffice detail",
      },
      {
        src: "/image/projects/mevote-backoffice-results.png",
        alt: "MeVote backoffice voting results dashboard",
        label: "Results dashboard",
      },
      {
        src: "/image/projects/mevote-backoffice-overview.png",
        alt: "MeVote backoffice overview dashboard",
        label: "Backoffice overview",
      },
      {
        src: "/image/projects/mevote-voting-flow.png",
        alt: "MeVote mobile voting confirmation and success flow",
        label: "Voting flow",
      },
      {
        src: "/image/projects/mevote-user-flow-overview.png",
        alt: "MeVote Figma user flow overview",
        label: "User flow overview",
      },
      {
        src: "/image/projects/mevote-user-flow-detail.png",
        alt: "MeVote detailed Figma voting user flow",
        label: "User flow detail",
      },
    ],
    meta: [
      ["Role", "UX/UI Designer"],
      ["Surface", "Mobile Web App · Backoffice · Figma"],
      ["Focus", "Voting flow · System states · Handoff"],
    ],
    copy: {
      th: {
        eyebrow: "Government voting platform",
        title: "MeVote Government Voting System",
        subtitle:
          "เปลี่ยน requirement ของระบบโหวตหลายเงื่อนไข ให้เป็น workflow และหน้าจอที่ผู้ใช้เข้าใจได้ ทีมพัฒนานำไปทำงานต่อได้จริง",
        overviewTitle: "ออกแบบความชัดเจนให้ระบบที่มีหลายเงื่อนไข",
        overview:
          "MeVote รองรับ public/private voting การเข้าสู่ระบบผ่านบริการภาครัฐ การยืนยันก่อนลงคะแนน และ backoffice สำหรับจัดการข้อมูล งานออกแบบจึงเชื่อมความเข้าใจของผู้ใช้เข้ากับ logic ของระบบและข้อกำหนดด้านการพัฒนา",
        galleryTitle: "Mobile Web App และ Backoffice",
        galleryDescription:
          "ภาพหน้าจอสำหรับสื่อสาร flow ฝั่งผู้ใช้งานและระบบจัดการ พร้อมใช้ประกอบการยืนยันแบบกับลูกค้าผ่านไฟล์ Figma",
        challengeTitle: "ผู้ใช้ต่างกลุ่มต้องมั่นใจในขั้นตอนเดียวกัน",
        challenge:
          "สิทธิ์และบริบทของผู้ใช้แต่ละกลุ่มไม่เหมือนกัน แต่ทุกคนต้องเห็นสถานะ เข้าใจสิ่งที่กำลังตัดสินใจ และตรวจสอบผลลัพธ์ได้โดยไม่รู้สึกว่าระบบซับซ้อน",
        processTitle: "จาก requirement สู่หน้าจอที่พร้อมพัฒนา",
        steps: [
          {
            title: "Brief & requirement map",
            text: "แยกประเภทการโหวต ผู้ใช้ สิทธิ์ และข้อมูลที่ backoffice ต้องจัดการ",
          },
          {
            title: "Workflow & key states",
            text: "วางลำดับตั้งแต่เข้าสู่ระบบ ตรวจสอบสิทธิ์ เลือกหัวข้อ ไปจนถึงยืนยันผล",
          },
          {
            title: "UX/UI system",
            text: "ออกแบบ user-facing flow และโครงสร้าง backoffice ให้ใช้ภาษาภาพเดียวกัน",
          },
          {
            title: "Developer handoff",
            text: "จัดทำไฟล์ Figma สำหรับยืนยันแบบกับลูกค้า พร้อมสรุป screen behavior, component states และเงื่อนไขสำคัญสำหรับทีมพัฒนา",
          },
        ],
        deliverablesTitle: "สิ่งที่ส่งมอบ",
        deliverables: [
          "Mobile Web App UX/UI",
          "Backoffice UX/UI",
          "Figma prototype สำหรับยืนยันแบบกับลูกค้า",
          "Voting workflow",
          "UI requirement notes",
        ],
        reflectionTitle: "สิ่งที่โปรเจกต์นี้สะท้อน",
        reflection:
          "การเริ่มจาก requirement และ state ของระบบช่วยลดช่องว่างระหว่าง business, design และ development ได้มากกว่าการเริ่มจากหน้าตาของหน้าจอเพียงอย่างเดียว",
        contactTitle: "มีระบบซับซ้อนที่อยากทำให้ชัดขึ้นไหม?",
      },
      en: {
        eyebrow: "Government voting platform",
        title: "MeVote Government Voting System",
        subtitle:
          "Turning a multi-condition government voting requirement into workflows and screens users can trust and developers can build from.",
        overviewTitle: "Designing clarity for a conditional system",
        overview:
          "MeVote supports public and private voting, government identity login, vote confirmation, and backoffice management. The design aligned user understanding with system logic and implementation requirements.",
        galleryTitle: "Mobile Web App and Backoffice",
        galleryDescription:
          "Screens covering the user-facing flow and management system, prepared in Figma for client confirmation.",
        challengeTitle: "Different users needed confidence in the same flow",
        challenge:
          "Permissions and contexts varied, yet every user needed to understand status, the decision in front of them, and the final result without feeling the weight of the system.",
        processTitle: "From requirements to build-ready screens",
        steps: [
          {
            title: "Brief & requirement map",
            text: "Separated voting types, users, permissions, and backoffice information needs.",
          },
          {
            title: "Workflow & key states",
            text: "Mapped login, eligibility, topic selection, confirmation, and important edge states.",
          },
          {
            title: "UX/UI system",
            text: "Designed user-facing flows and backoffice structure with one consistent visual language.",
          },
          {
            title: "Developer handoff",
            text: "Prepared the Figma file for client confirmation, then documented screen behavior, component states, and implementation-critical conditions.",
          },
        ],
        deliverablesTitle: "Deliverables",
        deliverables: [
          "Mobile Web App UX/UI",
          "Backoffice UX/UI",
          "Client-confirmation Figma prototype",
          "Voting workflow",
          "UI requirement notes",
        ],
        reflectionTitle: "What this case demonstrates",
        reflection:
          "Starting with requirements and system states reduced ambiguity between business, design, and development more effectively than starting from visual screens alone.",
        contactTitle: "Working on a complex system that needs clarity?",
      },
    },
  },
  banProng: {
    slug: "ban-prong",
    number: "02",
    image: "/image/projects/ban-prong-mobile-webapp.png",
    imageAlt: "Baan Prong Walk Run Bike mobile web application",
    meta: [
      ["Role", "UX/UI Designer"],
      ["Surface", "Mobile Website"],
      ["Focus", "Local discovery · Check-in · Rewards"],
    ],
    copy: {
      th: {
        eyebrow: "แพลตฟอร์มกิจกรรมและการท่องเที่ยวชุมชน",
        title: "บ้านโปร่ง Walk Run Bike",
        subtitle:
          "ออกแบบเว็บไซต์มือถือที่ชวนคนในพื้นที่และนักท่องเที่ยวสำรวจบ้านโปร่งผ่านการเดิน วิ่ง และปั่นจักรยาน พร้อมเช็กอินสะสมเหรียญและรับรางวัลจากชุมชน",
        overviewTitle: "เปลี่ยนเส้นทางในชุมชนให้เป็นประสบการณ์ที่เล่นได้",
        overview:
          "ผู้ใช้เลือกกิจกรรมเดิน วิ่ง หรือปั่นจักรยานได้ตั้งแต่หน้าแรก แต่ละกิจกรรมมีเส้นทางและจุดเช็กอินตามสถานที่สำคัญของบ้านโปร่ง จังหวัดราชบุรี เมื่อทำกิจกรรมสำเร็จ ระบบจะบันทึกข้อมูลด้วยบล็อกเชนและมอบเหรียญสำหรับแลกเสื้อผ้าให้ตัวละครในเว็บไซต์ ส่วนระยะที่สองเปิดให้ร้านอาหาร คาเฟ่ ร้านขนม และธุรกิจท้องถิ่นร่วมมอบคูปองส่วนลดผ่านกิจกรรมได้",
        challengeTitle: "เมื่อข้อมูลตั้งต้นมีเพียงชื่อสถานที่",
        challenge:
          "หลายสถานที่เป็นพื้นที่ที่ไม่เคยไปจริง จึงต้องค้นคว้าจากเว็บไซต์ รีวิว แผนที่ และภาพถ่าย เพื่อหาจุดเด่นของแต่ละแห่งมาสร้างเป็นการ์ดเช็กอิน ขณะเดียวกันภาพประกอบจากศิลปินใช้สีสดและมีรายละเอียดมาก จึงต้องควบคุมลำดับข้อมูลให้อ่านง่าย และทำให้ผู้ใช้เลือกกิจกรรมหลักได้ทันทีโดยไม่ถูกงานภาพรบกวน",
        processTitle: "จากการค้นหาพื้นที่ สู่ลำดับกิจกรรมที่เข้าใจง่าย",
        steps: [
          {
            title: "รับโจทย์และจัดเงื่อนไข",
            text: "รับเอกสารความต้องการผ่านทีมพัฒนา แล้วแยกกิจกรรม ผู้ใช้ เส้นทาง จุดเช็กอิน เหรียญ รางวัล และเงื่อนไขที่เพิ่มขึ้นระหว่างทาง",
          },
          {
            title: "ค้นคว้าสถานที่",
            text: "ค้นข้อมูลจากเว็บไซต์ แผนที่ รีวิว และภาพถ่าย เพื่อทำความเข้าใจบรรยากาศ จุดเด่น และธุรกิจรอบแต่ละเส้นทาง",
          },
          {
            title: "วางลำดับการใช้งาน",
            text: "ออกแบบเส้นทางตั้งแต่เลือกเดิน วิ่ง หรือปั่นจักรยาน ไปจนถึงดูเส้นทาง เช็กอิน รับเหรียญ และแลกรางวัล",
          },
          {
            title: "ออกแบบและสร้างภาพประกอบ",
            text: "พัฒนาโครงร่างและหน้าจอจริงให้รองรับภาพสีสด พร้อมใช้ปัญญาประดิษฐ์ช่วยสร้างภาพประกอบสำหรับสถานที่ที่มีข้อมูลจำกัด",
          },
          {
            title: "ปรับทิศทางและส่งมอบ",
            text: "แนวคิดรอบแรกยังไม่ตรงกับความต้องการ จึงใช้ภาพอ้างอิงจากผู้ว่าจ้างปรับภาษาและบรรยากาศให้ใกล้เคียงขึ้น ก่อนส่งต่อให้ทีมพัฒนา",
          },
        ],
        deliverablesTitle: "สิ่งที่ส่งมอบ",
        deliverables: [
          "ลำดับการใช้งาน",
          "โครงร่างหน้าจอ",
          "งานออกแบบเว็บไซต์มือถือ",
          "การ์ดสถานที่และจุดเช็กอิน",
          "ภาพประกอบที่สร้างด้วยปัญญาประดิษฐ์",
          "แบบปรับแก้สำหรับทีมพัฒนา",
        ],
        reflectionTitle: "สิ่งที่โปรเจกต์นี้สะท้อน",
        reflection:
          "การทำงานฟรีแลนซ์คนเดียวในโปรเจกต์นี้ไม่ได้จบที่การวาดหน้าจอ แต่ต้องเติมช่องว่างของข้อมูลด้วยการค้นคว้า แปลงสถานที่จริงให้เป็นเนื้อหาที่น่าสนใจ และรักษาความชัดเจนของการใช้งานท่ามกลางภาพประกอบที่มีบุคลิกสูง งานออกแบบใช้เวลาประมาณ 3 เดือนและปรับแก้ต่อเนื่องอีกราว 4 เดือน ปัจจุบันทีมพัฒนาดำเนินการเสร็จแล้ว แต่ยังไม่มีข้อมูลหลังเปิดใช้งานที่ยืนยันได้",
        contactTitle: "มีผลิตภัณฑ์ที่ต้องเชื่อมกิจกรรม ชุมชน และธุรกิจท้องถิ่นเข้าด้วยกันหรือไม่?",
      },
      en: {
        eyebrow: "Community activity and tourism platform",
        title: "Baan Prong Walk Run Bike",
        subtitle:
          "A mobile website that encourages locals and visitors to explore Baan Prong through walking, running, and cycling, with check-ins, collectible coins, and community rewards.",
        overviewTitle: "Turning local routes into a playable experience",
        overview:
          "People choose walking, running, or cycling from the home screen. Each activity has its own route and check-in points across landmarks in Baan Prong, Ratchaburi. Completed activities are recorded using blockchain and award coins that unlock clothing for the in-product character. Phase two allows restaurants, cafés, dessert shops, and other local businesses to support the program with discount coupons.",
        challengeTitle: "When the starting point was only a place name",
        challenge:
          "Many locations were unfamiliar and could not be visited during design. Research across local websites, reviews, maps, and photography was needed to identify the character of each place and turn it into a check-in card. At the same time, vivid artist-led visuals required a disciplined information hierarchy so the core activity choices stayed easy to read.",
        processTitle: "From place research to a clear activity journey",
        steps: [
          {
            title: "Frame the evolving brief",
            text: "Translated developer-supplied documentation into activity types, audiences, routes, check-ins, coins, rewards, and new requirements as they emerged.",
          },
          {
            title: "Research the locations",
            text: "Used websites, maps, reviews, and photography to understand the atmosphere, distinguishing details, and nearby businesses along each route.",
          },
          {
            title: "Map the journey",
            text: "Structured the flow from choosing walk, run, or bike through route discovery, check-in, coin collection, and reward redemption.",
          },
          {
            title: "Design and illustrate",
            text: "Built wireframes and final mobile screens around expressive artwork, using AI-assisted image creation where location assets were limited.",
          },
          {
            title: "Realign and hand off",
            text: "The first visual concept missed the intended direction, so client references were used to refine the visual language before development handoff.",
          },
        ],
        deliverablesTitle: "Deliverables",
        deliverables: [
          "User flow",
          "Wireframes",
          "Mobile website UX/UI",
          "Location and check-in cards",
          "AI-assisted illustrations",
          "Design revisions for development",
        ],
        reflectionTitle: "What this case demonstrates",
        reflection:
          "As the sole freelance designer, the work went beyond screen design: it required filling content gaps through research, translating real places into engaging content, and keeping the experience legible alongside expressive visuals. Initial design took around three months, followed by roughly four months of revisions. Development is complete, but verified post-launch results are not currently available.",
        contactTitle: "Building a product that connects activity, community, and local business?",
      },
    },
  },
  singer: {
    slug: "singer-crm",
    number: "03",
    image: "/image/projects/singer-editorial.png",
    imageAlt: "Singer membership CRM dashboard and mobile rewards interface",
    meta: [
      ["Role", "Graphic Designer · UX/UI"],
      ["Surface", "Mobile CRM · Backoffice"],
      ["Focus", "Member flow · JPoint · Rewards"],
    ],
    copy: {
      th: {
        eyebrow: "Membership CRM adaptation",
        title: "Singer Membership CRM",
        subtitle:
          "ปรับ product CRM เดิมให้เข้ากับ Singer ตั้งแต่ Rich Menu, login และ JPoint ไปจนถึง member experience และ backoffice",
        overviewTitle: "สร้างประสบการณ์ใหม่บนโครงสร้าง product เดิม",
        overview:
          "โปรเจกต์ต้องรักษาความสามารถหลักของระบบ CRM เดิม ขณะเดียวกันก็ปรับ brand, entry point และเงื่อนไขลูกค้าเก่าให้เข้ากับ Singer โดยเริ่มจาก mobile flow ก่อนเชื่อมต่อไปยัง backoffice",
        challengeTitle: "Requirement ชัดขึ้นระหว่างทาง",
        challenge:
          "ข้อมูลและเงื่อนไขถูกเติมทีละส่วน จึงต้องสร้าง mockup เพื่อ alignment เร็ว วาง architecture ที่ยืดหยุ่น และแยกสิ่งที่ reuse ได้ออกจาก requirement ใหม่โดยไม่ทำให้ประสบการณ์ขาดตอน",
        processTitle: "Iterate จาก touchpoint หลักไปสู่ระบบหลังบ้าน",
        steps: [
          {
            title: "Brand & product audit",
            text: "ศึกษา Singer CI และตรวจ flow ของ CRM เดิมเพื่อกำหนดสิ่งที่ reuse ได้",
          },
          {
            title: "Early mockup",
            text: "สร้างภาพต้นแบบเร็วเพื่อให้ทีมตกลงทิศทางก่อน requirement ครบทั้งหมด",
          },
          {
            title: "Mobile journey",
            text: "จัด Rich Menu, login, legacy customer, JPoint, points, coupons และ rewards",
          },
          {
            title: "Backoffice & handoff",
            text: "เชื่อม logic ฝั่งผู้ใช้กับการจัดการสมาชิก แคมเปญ และสถานะใน backoffice",
          },
        ],
        deliverablesTitle: "สิ่งที่ส่งมอบ",
        deliverables: [
          "Brand direction",
          "Mobile CRM flow",
          "JPoint registration",
          "Rewards UI",
          "Backoffice UX/UI",
        ],
        reflectionTitle: "สิ่งที่โปรเจกต์นี้สะท้อน",
        reflection:
          "การทำ mockup เร็วช่วยให้ทีม align ทิศทางได้แม้ requirement ยังเคลื่อนตัว และทำให้การออกแบบสามารถเติบโตทีละส่วนโดยยังรักษา logic ร่วมกัน",
        contactTitle: "ต้องการปรับ product เดิมให้เหมาะกับแบรนด์ใหม่ไหม?",
      },
      en: {
        eyebrow: "Membership CRM adaptation",
        title: "Singer Membership CRM",
        subtitle:
          "Adapting an existing CRM product for Singer—from Rich Menu, login, and JPoint to the member experience and backoffice.",
        overviewTitle: "A new experience on an existing product structure",
        overview:
          "The project preserved core CRM capability while adapting brand, entry points, and legacy-customer conditions for Singer. Work began with the mobile journey before connecting it to backoffice operations.",
        challengeTitle: "Requirements became clearer over time",
        challenge:
          "Information arrived section by section. The process needed fast alignment mockups, a flexible architecture, and a clear separation between reusable CRM logic and new Singer-specific requirements.",
        processTitle: "Iterating from the main touchpoint to backoffice",
        steps: [
          {
            title: "Brand & product audit",
            text: "Studied Singer CI and existing CRM flows to identify reusable foundations.",
          },
          {
            title: "Early mockup",
            text: "Created an early visual to align the team before every requirement was complete.",
          },
          {
            title: "Mobile journey",
            text: "Mapped Rich Menu, login, legacy customers, JPoint, points, coupons, and rewards.",
          },
          {
            title: "Backoffice & handoff",
            text: "Connected user-facing logic to member, campaign, and status management.",
          },
        ],
        deliverablesTitle: "Deliverables",
        deliverables: [
          "Brand direction",
          "Mobile CRM flow",
          "JPoint registration",
          "Rewards UI",
          "Backoffice UX/UI",
        ],
        reflectionTitle: "What this case demonstrates",
        reflection:
          "Fast visual alignment helped the design evolve alongside moving requirements while keeping shared product logic intact.",
        contactTitle: "Adapting an existing product for a new brand?",
      },
    },
  },
  others: {
    slug: "others",
    number: "04",
    image: "/image/projects/others-editorial.png",
    imageAlt: "Collection of campaign, UI support, and design QA work",
    meta: [
      ["Role", "UX/UI · Graphic Design"],
      ["Surface", "Campaign · Components · Visuals"],
      ["Focus", "Speed · Brand fit · Design QA"],
    ],
    copy: {
      th: {
        eyebrow: "Visual support archive",
        title: "Other Projects & Visual Support",
        subtitle:
          "รวมงานแคมเปญ หน้าจอย่อย visual assets และ Design QA ที่ช่วยให้ทีมส่งมอบ product ได้ครบและแม่นยำขึ้น",
        overviewTitle: "งานขนาดเล็กที่มีผลกับภาพรวมของ product",
        overview:
          "นอกจาก case study หลัก ยังมีงานสนับสนุนที่ต้องเข้าใจโจทย์เร็ว รักษาแบรนด์ และส่งต่อไฟล์ให้ทีมใช้งานได้ทันที ตั้งแต่ campaign UI ไปจนถึง component และ design inspection",
        challengeTitle: "เร็ว แต่ยังต้องรักษามาตรฐาน",
        challenge:
          "งานลักษณะนี้มักมีเวลาจำกัดและบริบทต่างกัน การสร้าง pattern และ checklist ที่ชัดช่วยให้ตัดสินใจเร็วโดยไม่สูญเสีย consistency",
        processTitle: "Pattern สำหรับงานสนับสนุน",
        steps: [
          {
            title: "Visual brief",
            text: "สรุป mood, channel, brand constraint และสิ่งที่ต้องส่งมอบให้ชัด",
          },
          {
            title: "UI & graphic support",
            text: "ออกแบบ campaign, component หรือ visual asset ตามบริบทการใช้งานจริง",
          },
          {
            title: "Design QA",
            text: "ตรวจ typography, spacing, color, state และความตรงกับ design intent",
          },
          {
            title: "Delivery support",
            text: "จัดไฟล์และ note ให้ทีมพัฒนาหรือทีมธุรกิจนำไปใช้งานต่อได้ทันที",
          },
        ],
        deliverablesTitle: "ตัวอย่างผลลัพธ์",
        deliverables: [
          "Campaign UI",
          "Graphic assets",
          "UI components",
          "Design specs",
          "QA notes",
        ],
        reflectionTitle: "สิ่งที่งานกลุ่มนี้สะท้อน",
        reflection:
          "ความละเอียดและความคล่องตัวสามารถอยู่ด้วยกันได้ เมื่อทีมมี token, pattern และเกณฑ์ตรวจที่เป็นภาษาร่วมกัน",
        contactTitle: "ต้องการคนช่วยเชื่อม visual quality กับการส่งมอบจริงไหม?",
      },
      en: {
        eyebrow: "Visual support archive",
        title: "Other Projects & Visual Support",
        subtitle:
          "Campaigns, supporting screens, visual assets, and design QA that help teams deliver products with more consistency.",
        overviewTitle: "Small assignments that influence the whole product",
        overview:
          "Beyond full case studies, support work demands fast understanding, brand accuracy, and implementation-ready delivery—from campaign UI to components and design inspection.",
        challengeTitle: "Moving fast without lowering the standard",
        challenge:
          "These assignments often arrive with limited time and different contexts. Clear patterns and checklists make decisions faster without losing consistency.",
        processTitle: "A repeatable support pattern",
        steps: [
          {
            title: "Visual brief",
            text: "Clarified mood, channel, brand constraints, and delivery requirements.",
          },
          {
            title: "UI & graphic support",
            text: "Designed campaign screens, components, or visual assets for the actual use context.",
          },
          {
            title: "Design QA",
            text: "Checked typography, spacing, color, states, and alignment with design intent.",
          },
          {
            title: "Delivery support",
            text: "Prepared files and notes so business and development teams could continue immediately.",
          },
        ],
        deliverablesTitle: "Selected outputs",
        deliverables: [
          "Campaign UI",
          "Graphic assets",
          "UI components",
          "Design specs",
          "QA notes",
        ],
        reflectionTitle: "What this work demonstrates",
        reflection:
          "Detail and speed can coexist when a team shares design tokens, patterns, and a clear quality bar.",
        contactTitle: "Need help connecting visual quality to delivery?",
      },
    },
  },
};
