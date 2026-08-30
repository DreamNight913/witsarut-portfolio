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
  hospital: {
    slug: "hospital",
    number: "02",
    image: "/image/projects/hospital-editorial.png",
    imageAlt: "Hospital patient queue dashboard and self-service kiosk interface",
    meta: [
      ["Role", "UX/UI Designer"],
      ["Surface", "iPad WebView · Queue Kiosk"],
      ["Focus", "Service flow · Queue states · Field use"],
    ],
    copy: {
      th: {
        eyebrow: "Healthcare service platform",
        title: "Hospital Patient WebView & Queue Kiosk",
        subtitle:
          "แปลง service flow หน้างานโรงพยาบาลให้เป็น WebView และ Queue Kiosk ที่คนไข้ พยาบาล และหมอเข้าใจสถานะร่วมกัน",
        overviewTitle: "หน้าจอที่ต้องทำงานได้ในบริบทจริง",
        overview:
          "ระบบประกอบด้วย Queue Kiosk สำหรับคนไข้และ iPad WebView สำหรับบุคลากร หน้าจอทุกส่วนต้องทำให้สถานะคิว ข้อมูลสำคัญ และสิ่งที่ต้องทำต่อชัดเจนแม้อยู่ในสภาพแวดล้อมที่เร่งรีบ",
        challengeTitle: "เวลาน้อย ผู้ใช้หลากหลาย และความกังวลสูง",
        challenge:
          "คนไข้ใช้งานในท่ายืนและอาจไม่คุ้นเทคโนโลยี ขณะที่พยาบาลกับหมอต้องสแกนข้อมูลอย่างรวดเร็ว จึงต้องออกแบบ hierarchy และปุ่มให้ชัดโดยไม่เพิ่มภาระการคิด",
        processTitle: "เรียนรู้จาก service flow ก่อนวาดหน้าจอ",
        steps: [
          {
            title: "On-site study",
            text: "ลงพื้นที่ร่วมกับ System Analyst เพื่อดูขั้นตอนและข้อจำกัดของผู้ใช้จริง",
          },
          {
            title: "Map service flow",
            text: "เชื่อม patient journey, queue state และจุดส่งต่อข้อมูลระหว่างแต่ละบทบาท",
          },
          {
            title: "Design two surfaces",
            text: "ออกแบบ Kiosk ให้ปุ่มใหญ่และตรงไปตรงมา พร้อม WebView ที่สแกนรายการได้เร็ว",
          },
          {
            title: "Revision & handoff",
            text: "ปรับจาก feedback หน้างานและเตรียม state/interaction note สำหรับทีมพัฒนา",
          },
        ],
        deliverablesTitle: "สิ่งที่ส่งมอบ",
        deliverables: [
          "Service flow",
          "Patient journey",
          "Queue Kiosk UI",
          "iPad WebView UI",
          "Interaction notes",
        ],
        reflectionTitle: "สิ่งที่โปรเจกต์นี้สะท้อน",
        reflection:
          "ใน healthcare ความชัดเจนและความเร็วในการรับรู้สำคัญกว่าการตกแต่ง การเห็นหน้างานจริงช่วยให้ตัดสินใจเรื่องขนาด ปุ่ม และลำดับข้อมูลได้แม่นยำขึ้น",
        contactTitle: "กำลังออกแบบบริการที่เชื่อมหลาย touchpoint อยู่ไหม?",
      },
      en: {
        eyebrow: "Healthcare service platform",
        title: "Hospital Patient WebView & Queue Kiosk",
        subtitle:
          "Translating hospital service flow into a WebView and queue kiosk where patients, nurses, and doctors share the same status.",
        overviewTitle: "Interfaces that had to work in the real environment",
        overview:
          "The system combined a patient-facing queue kiosk and an iPad WebView for staff. Every surface needed to make queue status, critical information, and the next action obvious in a busy setting.",
        challengeTitle: "Limited time, varied users, high anxiety",
        challenge:
          "Patients used the kiosk while standing and may not be comfortable with technology. Staff needed to scan information quickly, so hierarchy and actions had to stay exceptionally clear.",
        processTitle: "Learning the service before drawing screens",
        steps: [
          {
            title: "On-site study",
            text: "Observed real workflows and constraints with the System Analyst and hospital staff.",
          },
          {
            title: "Map service flow",
            text: "Connected patient journey, queue states, and information handoffs across roles.",
          },
          {
            title: "Design two surfaces",
            text: "Created direct kiosk interactions and a staff WebView optimized for fast scanning.",
          },
          {
            title: "Revision & handoff",
            text: "Iterated from field feedback and prepared state and interaction notes for development.",
          },
        ],
        deliverablesTitle: "Deliverables",
        deliverables: [
          "Service flow",
          "Patient journey",
          "Queue Kiosk UI",
          "iPad WebView UI",
          "Interaction notes",
        ],
        reflectionTitle: "What this case demonstrates",
        reflection:
          "In healthcare, clarity and recognition speed matter more than decoration. Field observation made decisions around type, actions, and information order much more precise.",
        contactTitle: "Designing a service across multiple touchpoints?",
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
