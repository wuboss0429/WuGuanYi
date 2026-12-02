import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import Home from "../pages/Home";
import { contactEmail, createResumeText, projects } from "./profile";
import { localizedProjects, ui } from "./locales";

describe("求職個人網站", () => {
  it("顯示四項真實作品且分類可涵蓋所有作品", () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map(project => project.id)).size).toBe(4);
    expect(
      projects.filter(project => project.category === "網站與系統")
    ).toHaveLength(2);
    expect(
      projects.filter(project => project.category === "互動應用")
    ).toHaveLength(1);
    expect(
      projects.filter(project => project.category === "作業系統")
    ).toHaveLength(1);
  });

  it("每張作品圖片存在且具備替代文字", () => {
    for (const project of projects) {
      for (const image of project.images) {
        expect(existsSync(resolve("client/public", image.src.slice(1)))).toBe(
          true
        );
        expect(image.alt.length).toBeGreaterThan(5);
      }
    }
  });

  it("公開核准的信箱，但簡歷不包含住址與手機", () => {
    const text = createResumeText();
    expect(contactEmail).toBe("lspss97137@gmail.com");
    expect(text).toContain(contactEmail);
    expect(text).not.toMatch(/09\d{8}|十興路|305巷|3樓之3/);
    expect(text).toContain("國立臺北大學 資訊管理研究所");
    expect(text).not.toContain("TOEIC");
  });

  it("頁面含有效分區錨點與 Email，且可產生不依賴瀏覽器的 HTML", () => {
    const html = renderToStaticMarkup(<Home />);
    for (const id of ["main", "about", "work", "experience", "contact"]) {
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain("mailto:lspss97137@gmail.com");
    expect(html).toContain("狀元及地");
    expect(html).toContain("鹿上有草");
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).not.toContain("聯絡信箱尚未公開");
  });

  it("首頁與聯絡區的寫信按鈕直接開啟 Gmail，並帶入收件人", () => {
    const html = renderToStaticMarkup(<Home />);
    const composeLinks = Array.from(
      html.matchAll(/href="(https:\/\/mail\.google\.com\/mail\/\?[^\"]+)" target="_blank"/g),
      ([, href]) => new URL(href.replaceAll("&amp;", "&"))
    );
    expect(composeLinks).toHaveLength(2);
    for (const link of composeLinks) {
      expect(link.searchParams.get("view")).toBe("cm");
      expect(link.searchParams.get("fs")).toBe("1");
      expect(link.searchParams.get("to")).toBe(contactEmail);
    }
  });

  it("有日期的經歷與成就在各區內由新到舊呈現", () => {
    const html = renderToStaticMarkup(<Home />);
    const years = (pattern: RegExp) =>
      Array.from(html.matchAll(pattern), ([, year]) => year);
    expect(years(/<h3>(20\d{2})・[^<]+<\/h3>/g)).toEqual([
      "2026", "2025", "2024",
    ]);
    expect(years(/class="visual-number">\d+ \/ (20\d{2})/g)).toEqual([
      "2023", "2022", "2022", "2021",
    ]);
    expect(years(/class="timeline-date">(20\d{2})/g)).toEqual([
      "2023", "2022", "2021",
    ]);
    expect(years(/class="credential-year">(20\d{2})/g)).toEqual([
      "2024", "2023", "2023",
    ]);
    expect(years(/<li><span>\d+<\/span><div>(20\d{2})・/g)).toEqual([
      "2026", "2025", "2025", "2025", "2025", "2025", "2024", "2024",
    ]);
  });

  it("學歷、研討會、北區競賽獎狀與專業證照都連到可開啟的文件", () => {
    const html = renderToStaticMarkup(<Home />);
    const expectedDocuments = [
      "graduate-transcript.jpg",
      "undergraduate-transcript.jpg",
      "graduate-transcript.jpg",
      "itam-31-2025.jpg",
      "icim-2025.jpg",
      "cloud-computing-north-division-2025.jpg",
      "aws-cloud-practitioner.png",
      "oracle-java-se-8.png",
      "erp-planner.jpg",
    ];
    const proofLinks = Array.from(
      html.matchAll(/href="\/documents\/([^"/]+)" target="_blank" rel="noopener noreferrer"/g),
      ([, filename]) => filename
    );
    expect(proofLinks).toEqual(expectedDocuments);
    for (const filename of proofLinks) {
      expect(existsSync(resolve("client/public/documents", filename))).toBe(true);
    }
    expect(html).toContain("查看北區第 5 名獎狀");
  });

  it("關於我的兩筆學歷各有成績單連結，研究所區也保留連結", () => {
    const html = renderToStaticMarkup(<Home />);
    const about = html.match(/<section id="about"[^>]*>(.*?)<\/section>/)?.[1];
    const graduate = html.match(/<section id="graduate"[^>]*>(.*?)<\/section>/)?.[1];
    expect(about).toContain("國立嘉義大學・資訊管理學系</span><small>畢業</small>");
    expect(about).toMatch(
      /國立臺北大學・資訊管理研究所<\/span><small>碩二<\/small><\/div><a [^>]*href="\/documents\/graduate-transcript\.jpg"/
    );
    expect(about).toContain('href="/documents/undergraduate-transcript.jpg"');
    expect(graduate).toContain('href="/documents/graduate-transcript.jpg"');
  });

  it("提供繁中、英文、韓文文案與研究所國際交流內容", () => {
    expect(ui.zh.nav).toHaveLength(5);
    expect(ui.en.graduate).toContain("Graduate");
    expect(ui.ko.graduate).toContain("대학원");
    for (const locale of Object.values(ui)) {
      expect(locale.milestoneItems.itam).toContain("ITAM-31");
      expect(locale.proofLabels.itam).not.toBe("");
    }
    expect(
      localizedProjects(projects, "en").find(
        project => project.id === "ar-education"
      )?.title
    ).toBe("Jangwon & Jidi");
    expect(
      localizedProjects(projects, "ko").find(project => project.id === "linux")
        ?.title
    ).toBe("작지만 완전한 Linux");
  });

  it("首頁顯示 WCN Lab 研究介紹、碩士論文摘要與關鍵詞", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain(
      "於混合實境中即時重建被遮蔽之下半身人體姿態：以虛擬化身為例"
    );
    expect(html).toContain(ui.zh.graduateDesc);
    expect(html).toContain(ui.zh.researchText);
    expect(html).toContain(ui.zh.researchKeywords);
    expect(html).not.toContain("實際多人混合實境中的即時表現仍待驗證");
    expect(html).not.toContain("研究方向為規劃");
  });
});
