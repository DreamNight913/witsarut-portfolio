# Light Studio SEO handoff

## Published routes and locale
- Thai: `/`, `/work`, `/mevote`, `/ban-prong`
- English: `/en`, `/en/work`, `/en/mevote`, `/en/ban-prong`
- The existing translations are rendered in the initial HTML. TH/EN links to the equivalent page; no cookie, browser language or localStorage decides what a URL returns.
- Existing Thai URLs remain valid. Existing redirects stay in place. Each translated page points to itself as canonical and links back to its counterpart with `hreflang`; the Thai URL is the fallback.
- Home and Work metadata lives in `src/lib/portfolio-seo.ts`. Project metadata, both language URLs, and sitemap entries are generated from the published entries in `src/lib/portfolio-projects.ts`. Read [PORTFOLIO-CONTENT.md](./PORTFOLIO-CONTENT.md) for day-to-day additions, drafts, and material updates.

## Deployment and Search Console
1. Deploy the verified changes to the existing production project when approved. Keep `PORTFOLIO_LAYOUT_PREVIEW` unset in production. Vercel preview builds and local layout-preview builds set `noindex`, block crawling, and omit URLs from their sitemap.
2. Recheck both locales, self-canonical URLs, reciprocal hreflang, and `/robots.txt` and `/sitemap.xml` on production. Verify that production does not return `noindex` for public pages.
3. In Google Search Console, add the URL-prefix property `https://witsarut-portfolio.vercel.app/` and verify ownership using a method supported by the account. Submit `sitemap.xml` and use URL Inspection for the Thai and English homepages plus both project pages. Search Console ownership, submission and indexing are separate from a passing local build.
4. Watch index coverage and search queries for the owner and project names. Google chooses the displayed title, snippet, inclusion and ranking; neither a sitemap nor an indexing request guarantees them.

The PR workflow runs `scripts/portfolio-seo-qa.mjs` against the built site. It reads the sitemap and checks indexed pages as well as the existing four locale pairs.

Google: [Localized pages](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) · [URL Inspection](https://support.google.com/webmasters/answer/9012289)

## คำค้นและการดูแลต่อ

- หน้าแรกเน้นชื่อ “วิศรุต ปะวันนา” และ “Witsarut Pawanna” ควบคู่กับผลงานและประสบการณ์ ไม่กำหนดตำแหน่งเป็นตัวตนหลัก
- กรณีศึกษาเน้นชื่อโครงการและคำที่อธิบายงานจริง เช่น ระบบโหวตหลายรูปแบบ และกิจกรรมชุมชนแบบเช็กอิน/รางวัลดิจิทัล
- หน้าโครงการมาตรฐานสร้างตามทะเบียนโดยอัตโนมัติ หากเพิ่มหน้าเฉพาะทางที่ไม่ใช่โครงการ ให้เพิ่ม route ไทย/อังกฤษและลงทะเบียนหน้าในกลุ่มหน้าแกนหลักของ `portfolio-seo.ts` ส่วนการสร้าง meta tags และ sitemap ยังใช้ฟังก์ชันเดิม
- ยืนยันชื่อและสถานะงานกับหลักฐานจริงก่อนเพิ่มข้อความ ไม่ใส่ชื่อบริษัท ข้อมูลภายใน หรือตัวเลขผลลัพธ์ที่ยังไม่ได้รับอนุญาต

## คำตอบในกรณีศึกษาและการค้นหาด้วย AI

ส่วน “สรุปกรณีศึกษา” อยู่ใน HTML แรกของแต่ละหน้าภาษาและอ่านได้เมื่อปิด JavaScript เนื้อหาใช้ทะเบียนเดียวกับรายการผลงาน ปรับบทบาทของเจ้าของงานและสถานะที่ยืนยันได้ในช่อง `role` และ `outcome` ตามหลักฐาน ไม่ใส่ตัวชี้วัดที่ยังไม่ได้วัด

Production robots ระบุ Googlebot และ OAI-SearchBot ให้อ่านหน้าสาธารณะได้โดยตรง ไม่เปลี่ยนนโยบาย GPTBot เดิม และ preview ยังคงไม่ให้ crawl/index ตามกติกาเดิม หลัง deploy ให้ตรวจ robots/หน้าโครงการอีกครั้งบนโดเมนจริง รวมถึงนโยบายบอทและ WAF ของโฮสต์ การทดสอบในเครื่องไม่ยืนยันว่า crawler จริงเคยเข้าหรือ AI จะอ้างอิงเว็บ

[Google AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
