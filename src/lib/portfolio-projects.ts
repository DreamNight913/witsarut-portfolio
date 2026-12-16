import "server-only";

import { portfolioLocales, type Locale } from "./portfolio-locale";

type Localized = Record<Locale, string>;
export type PortfolioProject = {
  slug: string;
  title: Localized;
  category: Localized;
  contributionRole?: Localized;
  summary: Localized;
  role: Localized;
  deliverable?: Localized;
  outcome?: Localized;
  searchFocus?: Localized;
  image: string;
  imageAlt: Localized;
  homeImage?: { src: string; alt: Localized };
  updatedAt?: string;
  socialImage?: `/${string}`;
  featuredOrder?: number;
  published: boolean;
};

const projects: readonly PortfolioProject[] = [
  {
    slug: "mevote", title: { th: "MeVote", en: "MeVote" },
    category: { th: "ระบบโหวตองค์กร", en: "Organizational voting platform" },
    contributionRole: { th: "ออกแบบ UX/UI", en: "UX/UI design" },
    searchFocus: { th: "ออกแบบ UX/UI ระบบโหวตหลายรูปแบบ", en: "UX/UI design for a multi-format voting system" },
    summary: { th: "หน่วยงานต้องจัดโหวตแบบเลือกหนึ่งข้อ เลือกหลายข้อ หรือจัดอันดับได้ในระบบเดียว โดยผู้ลงคะแนนเข้าใจกติกาก่อนเลือก", en: "Organizations needed one platform for single-choice, multiple-choice, and ranked voting, with clear rules before voters made a selection." },
    role: { th: "ผมวางลำดับหน้าจอ ทำโครงร่าง และออกแบบหน้าจอ โดยแยกขั้นเลือก ตรวจคำตอบ และยืนยันการลงคะแนน", en: "I mapped the screen flows, built wireframes, and designed the interface, separating vote selection, review, and confirmation." },
    outcome: { th: "ตามสถานะที่บันทึกไว้ ทีมพัฒนาเสร็จแล้วและกำลังทดสอบก่อนเปิดใช้งาน ยังไม่มีตัวชี้วัดหลังเปิดใช้", en: "At the last documented update, the development team had completed implementation and was testing before launch. No post-launch metrics were available." },
    deliverable: { th: "Wireframe และหน้าจอเลือก ยืนยัน และดูผลโหวต", en: "Wireframes and the vote selection, confirmation, and results screens" },
    image: "/image/projects/mevote-figma-cover.webp",
    imageAlt: { th: "แบนเนอร์ MeVote พร้อมหน้ารายการโหวตและหน้าเลือกคำตอบบนมือถือ", en: "MeVote banner, ballot list and choice selection screens" },
    homeImage: {
      src: "/image/projects/mevote-figma-home.webp",
      alt: { th: "ม็อกอัปมือถือ MeVote: รายการโหวตและหน้าจอเลือกคำตอบ", en: "MeVote phone mockup showing a ballot list and a selected choice" },
    },
    socialImage: "/social/mevote-figma.jpg", featuredOrder: 1, published: true,
  },
  {
    slug: "ban-prong", title: { th: "บ้านโป่ง Walk Run Bike", en: "Ban Pong Walk Run Bike" },
    category: { th: "เช็กอินและรางวัล", en: "Community check-ins and rewards" },
    contributionRole: { th: "ออกแบบ UX/UI", en: "UX/UI design" },
    searchFocus: { th: "ออกแบบเว็บกิจกรรมที่มีเช็กอินและสะสมรางวัล", en: "Activity website design with check-ins and rewards" },
    summary: { th: "เชื่อมการเดิน วิ่ง และปั่นจักรยานในบ้านโป่งกับเส้นทางสำรวจชุมชน จุดเช็กอิน และรางวัลดิจิทัล", en: "The brief was to connect walking, running, and cycling in Ban Pong with local routes, check-ins, and digital rewards." },
    role: { th: "ผมค้นคว้าสถานที่ วางขั้นตอนตั้งแต่เลือกกิจกรรมถึงแลกรางวัล และออกแบบหน้าจอมือถือกับการ์ดเช็กอิน", en: "I researched local landmarks, mapped the journey from activity selection to redeeming rewards, and designed the mobile screens and check-in cards." },
    outcome: { th: "ส่งมอบลำดับการใช้งานและแบบหน้าจอ ทีมพัฒนาเสร็จแล้วตามสถานะที่บันทึกไว้ แต่ยังไม่มีข้อมูลหลังเปิดใช้ที่ยืนยันได้", en: "I delivered the user flows and mobile designs. Development was complete at the last documented update, but post-launch results were not verified." },
    deliverable: { th: "แผนผังลำดับหน้าจอและภาพสำหรับประสบการณ์กิจกรรม", en: "Screen-flow maps and visuals for the activity experience" },
    image: "/image/projects/ban-prong/hero.webp",
    imageAlt: { th: "แผนที่เส้นทางกิจกรรมและหน้าแต่งตัวละครบ้านโป่ง", en: "Ban Pong route map and avatar customization screens" },
    updatedAt: "2026-12-16", socialImage: "/social/ban-prong.jpg", featuredOrder: 2, published: true,
  },
  {
    slug: "singer-crm", title: { th: "SINGER Membership CRM", en: "SINGER Membership CRM" },
    category: { th: "ระบบสมาชิกและสิทธิประโยชน์", en: "Membership and loyalty" },
    contributionRole: { th: "ออกแบบ UX/UI", en: "UX/UI design" },
    searchFocus: { th: "ออกแบบระบบสมาชิก คะแนน และคูปอง", en: "Membership, loyalty points, and coupon design" },
    summary: { th: "งานออกแบบ SINGER Membership CRM เชื่อมการดูคะแนน การค้นหาคูปอง การยืนยันแลก และหน้าจอหลักสำหรับผู้ดูแล", en: "A SINGER Membership CRM design case study connecting points, coupon discovery, redemption confirmation, and key admin screens." },
    role: { th: "ผมออกแบบ UX/UI สำหรับการเข้าสู่ระบบผ่าน LINE โปรไฟล์สมาชิก คะแนน โปรโมชัน คูปอง และขั้นตอนที่เกี่ยวข้องกับ Backoffice", en: "I designed UX/UI for LINE login, member profiles, points, promotions, coupons, and related backoffice flows." },
    outcome: { th: "ภาพที่เห็นเป็นงานออกแบบจาก Figma ยังไม่มีข้อมูลผลลัพธ์หลังเปิดใช้ที่ยืนยันได้", en: "These are Figma design examples. No verified post-launch results are available." },
    deliverable: { th: "แบบหน้าจอและลำดับการใช้งาน ตั้งแต่เข้าสู่ระบบผ่าน LINE จนถึงแลกคะแนนและเก็บคูปอง พร้อมหน้าจอหลักสำหรับจัดการคูปอง", en: "Screen designs and user flows from LINE login through points redemption and My Coupons, plus key coupon management screens." },
    image: "/image/projects/singer-crm/hero.webp",
    imageAlt: { th: "ม็อกอัปหน้ารายการคูปองและยืนยันแลกคะแนน SINGER Membership CRM", en: "SINGER Membership CRM mockup showing coupon browsing and redemption confirmation" },
    updatedAt: "2026-12-16", socialImage: "/social/singer-crm.jpg", featuredOrder: 3, published: true,
  },
  {
    slug: "ubon-zoo",
    title: {"th": "สวนสัตว์อุบลราชธานี", "en": "Ubon Zoo"},
    category: {"th": "กิจกรรมและรางวัลดิจิทัล", "en": "Digital activities and rewards"},
    summary: {"th": "ออกแบบให้ผู้เข้าชมเดินตามแผนที่ สแกนสะสมแสตมป์ และรู้ว่าจะไปรับรางวัลที่ไหน", "en": "A visitor experience that connects a route map, stamp scanning, and reward pickup."},
    role: {"th": "กรณีศึกษานี้นำเสนอหน้าจอฝั่งผู้เข้าชม ตั้งแต่เข้ากิจกรรมผ่าน LINE จนถึงแลกรางวัล", "en": "This case study covers visitor-facing designs, from entering through LINE to redeeming a reward."},
    deliverable: {"th": "แบบหน้าจอแผนที่ สแกนแสตมป์ แลกรางวัล และหน้าช่วยเหลือผู้เข้าชม", "en": "Screen designs for the route map, stamp scanning, redemption, and visitor guidance."},
    outcome: {"th": "ภาพจาก Figma แสดงงานออกแบบ ไม่ใช่ผลวัดหลังเปิดใช้", "en": "Figma screens show design work, not post-launch results."},
    image: "/image/projects/ubon-zoo/hero.webp",
    imageAlt: {"th": "ม็อกอัปแผนที่สะสมแสตมป์และหน้ารับรางวัลสวนสัตว์อุบลราชธานี", "en": "Ubon Zoo map and reward pickup screens"},
    socialImage: "/social/ubon-zoo.jpg",
    updatedAt: "2026-12-16",
    published: true,
    featuredOrder: 4,
  },
  {
    slug: "olympus",
    title: {"th": "OLYMPUS", "en": "OLYMPUS"},
    category: {"th": "การยืนยันตัวตนดิจิทัล", "en": "Digital identity verification"},
    summary: {"th": "ช่วยให้ผู้ใช้รู้ว่าต้องเตรียมอะไรและทำอะไรต่อเมื่อสแกนไม่ผ่าน พร้อมให้เจ้าหน้าที่เห็นสถานะคำขอ", "en": "Help people prepare for identity verification and recover when a scan fails, while giving staff a view of request status."},
    role: {"th": "ผมออกแบบหน้าจอและลำดับการใช้งานของ OLYMPUS เวอร์ชันเดิม ไม่รวมหน้า New! ใน Figma", "en": "I designed screens and interactions for the original OLYMPUS version, excluding pages labeled New! in Figma."},
    deliverable: {"th": "แบบหน้าจอยืนยันตัวตนฝั่งผู้ใช้และหน้าหลักสำหรับเจ้าหน้าที่ โดยปิดข้อมูลบัญชีและข้อมูลส่วนบุคคลในภาพ", "en": "User-facing identity verification and key staff screens, with account and personal details removed from the images."},
    outcome: {"th": "กรณีศึกษานี้แสดงขอบเขตงานออกแบบ ไม่ได้อ้างผลหลังเปิดใช้งาน", "en": "This case study shows the design scope and does not claim post-launch outcomes."},
    image: "/image/projects/olympus/hero.webp",
    imageAlt: {"th": "ม็อกอัป OLYMPUS แนะนำการยืนยันตัวตนและการเตรียมบัตร", "en": "Original OLYMPUS introduction and ID card scan guide mockup"},
    socialImage: "/social/olympus.jpg",
    updatedAt: "2026-12-16",
    published: true,
    contributionRole: {"th": "ออกแบบ UX/UI", "en": "UX/UI design"},
  },
  {
    slug: "gold-shop",
    title: {"th": "Gold Shop", "en": "Gold Shop"},
    category: {"th": "ซื้อขายทองและกระเป๋าเงิน", "en": "Gold trading and wallet"},
    summary: {"th": "แนวคิดออกแบบแอปที่เชื่อมการดูราคาทอง การตรวจทานคำสั่งซื้อ การชำระเงิน และการจัดการกระเป๋าไว้ในเส้นทางเดียว", "en": "An app design that connects gold price discovery, order review, payment, and wallet management."},
    role: {"th": "กรณีศึกษานี้นำเสนอหน้าจอฝั่งผู้ใช้ ตั้งแต่การดูราคาถึงการเติมเงิน และสถานะที่ต้องรับมือเมื่อชำระไม่สำเร็จ", "en": "This case study focuses on user-facing screens, from checking prices to topping up the wallet and handling unsuccessful payments."},
    deliverable: {"th": "แบบหน้าจอจาก Figma พร้อมตัวอย่างสถานะก่อนและหลังชำระเงิน ปิดข้อมูลบัญชี ที่อยู่ และรหัสอ้างอิงธุรกรรมในภาพ", "en": "Figma screens include pre- and post-payment states; account details, addresses, and transaction references are masked where shown."},
    outcome: {"th": "ตัวเลขและราคาในภาพเป็นตัวอย่างจากไฟล์ออกแบบ ไม่ใช่ข้อมูลตลาดหรือผลการใช้งานจริง", "en": "Figures and prices are design examples, not live market data or product outcomes."},
    image: "/image/projects/gold-shop/hero.webp",
    imageAlt: {"th": "ม็อกอัป Gold Shop แสดงราคาซื้อขายและหน้าระบุยอดออมทอง", "en": "Gold Shop mockup showing prices and a gold savings amount screen"},
    socialImage: "/social/gold-shop.jpg",
    updatedAt: "2026-12-16",
    published: true,
  },
  {
    slug: "queue-management",
    title: {"th": "ระบบบริหารจัดการคิว", "en": "Hospital Queue Management"},
    category: {"th": "ระบบคิวและขั้นตอนรับบริการ", "en": "Queue and service workflows"},
    summary: {"th": "กรณีศึกษาออกแบบระบบคิวโรงพยาบาล ให้ผู้มารับบริการรู้ว่าต้องรอตรงไหน และเจ้าหน้าที่ส่งต่อคิวไปยังจุดถัดไปได้ชัดเจน", "en": "A hospital queue design that helps visitors know where to wait and staff understand how to route each queue to its next service point."},
    role: {"th": "กรณีศึกษาครอบคลุมหน้าติดตามคิวบนมือถือ บัตรคิว จอเรียก และหน้าจัดการคิวของเจ้าหน้าที่", "en": "The case study covers mobile queue tracking, printed tickets, public queue displays, and staff workflows."},
    deliverable: {"th": "ตัวอย่างภาพจาก Figma ต้นฉบับ ปิดชื่อ รูปบุคคล หมายเลข HN เลขบัตรประชาชน บาร์โค้ด และ QR Code ก่อนเผยแพร่", "en": "Original Figma examples, with names, personal photographs, medical record and national ID numbers, barcodes, and QR codes removed before publication."},
    outcome: {"th": "เป็นตัวอย่างงานออกแบบ ไม่ได้แสดงข้อมูลผู้ป่วยจริงหรือผลวัดระยะเวลารอ", "en": "These are design examples, not live patient information or measured waiting-time outcomes."},
    image: "/image/projects/queue-management/hero.webp",
    imageAlt: {"th": "ม็อกอัปติดตามขั้นตอนรับบริการบนมือถือและจอคิวโรงพยาบาล", "en": "A mobile service progress screen beside a hospital queue display"},
    socialImage: "/social/queue-management.jpg",
    updatedAt: "2026-12-16",
    published: true,
  },
  {
    slug: "emr",
    title: {"th": "ระบบเวชระเบียนอิเล็กทรอนิกส์", "en": "Electronic Medical Records"},
    category: {"th": "เวชระเบียนและการจัดการเอกสาร", "en": "Medical records and document workflows"},
    summary: {"th": "กรณีศึกษาหน้าจอเวชระเบียนสำหรับบุคลากรในโรงพยาบาล ตั้งแต่ประวัติการเข้ารับบริการและภาพรวมผู้ป่วย ไปจนถึงบันทึกแพทย์และพยาบาล", "en": "A hospital EMR design case study, from encounter history and chart overview to medical and nursing notes."},
    role: {"th": "กรณีศึกษานี้นำเสนอการจัดลำดับข้อมูลและการนำทางระหว่างหน้าประวัติ หน้าสรุป OPD/IPD และบันทึกของแต่ละทีม", "en": "This case study presents the information hierarchy and navigation across history, OPD/IPD summaries, and team-specific records."},
    outcome: {"th": "ภาพจาก Figma แสดงโครงหน้าจอ โดยปิดข้อมูลผู้ป่วยและรายละเอียดทางคลินิก ไม่ใช่หน้าระบบจริง", "en": "Figma screens show the interface layout only, with patient and clinical details removed. They are not live records."},
    deliverable: {"th": "หน้าจอหลัก 8 แบบ และหน้าจอสนับสนุน 4 แบบ พร้อมคำอธิบายว่าจัดข้อมูลแต่ละส่วนอย่างไร", "en": "Eight main screens and four supporting screens, with short explanations of how information is organized."},
    image: "/image/projects/emr/hero-workspace.webp",
    imageAlt: {"th": "หน้าภาพรวมเวชระเบียน Chart Summary ที่ปิดข้อมูลผู้ป่วยแล้ว", "en": "The Chart Summary workspace with patient details removed"},
    socialImage: "/social/emr-workspace.jpg",
    updatedAt: "2026-12-16",
    published: true,
  },
];

export const MAX_FEATURED_PROJECTS = 4;

const reservedSlugs = new Set(["en", "th", "work", "others", "hospital"]);
export const bespokeProjectSlugs = ["mevote", "ban-prong", "singer-crm", "ubon-zoo", "olympus", "gold-shop", "queue-management", "emr"] as const;

function validateProjects() {
  const seen = new Set<string>();
  for (const project of projects) {
    const { slug, updatedAt } = project;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || reservedSlugs.has(slug) || seen.has(slug)) {
      throw new Error(`Invalid, reserved or duplicate portfolio slug: ${slug}`);
    }
    seen.add(slug);
    if (updatedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(updatedAt) ||
        Number.isNaN(Date.parse(updatedAt)) || new Date(updatedAt).toISOString().slice(0, 10) !== updatedAt)) {
      throw new Error(`Portfolio project ${slug} has an invalid updatedAt date`);
    }
    if (project.published) {
      for (const locale of portfolioLocales) {
        for (const field of ["title", "category", "summary", "role", "imageAlt"] as const) {
          if (!project[field][locale].trim()) throw new Error(`Portfolio project ${slug} is missing ${locale} ${field}`);
        }
        for (const field of ["deliverable", "outcome", "searchFocus"] as const) {
          if (project[field] && !project[field][locale].trim()) throw new Error(`Portfolio project ${slug} is missing ${locale} ${field}`);
        }
      }
    }
  }
}
validateProjects();

export function publishedProjects() {
  return projects.filter((project) => project.published);
}

export function getPublishedProject(slug: string) {
  return publishedProjects().find((project) => project.slug === slug);
}

export function projectPath(slug: string): `/${string}` {
  return `/${slug}`;
}

export function featuredProjects() {
  return publishedProjects()
    .filter((project) => project.featuredOrder !== undefined)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
    .slice(0, MAX_FEATURED_PROJECTS);
}
