import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import Home from "../pages/Home";
import { contactEmail, createResumeText, projects } from "./profile";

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
    expect(text).not.toContain("國立臺北大學");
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
});
