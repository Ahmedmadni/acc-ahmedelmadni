import { describe, expect, it } from "bun:test";
import { templateDownloadHref, templateStoragePath } from "../../src/lib/templates/download-path";

describe("template download links", () => {
  it("reads the stored file name from a saved storage link", () => {
    expect(
      templateStoragePath(
        "https://example.lovable.cloud/storage/v1/object/public/template-files/1797319929301_vat-return-template.xlsx",
      ),
    ).toBe("1797319929301_vat-return-template.xlsx");
  });

  it("treats external links and unsafe paths as not stored files", () => {
    expect(templateStoragePath("https://example.com/files/template-files/a.xlsx")).toBeNull();
    expect(
      templateStoragePath("https://x.lovable.cloud/storage/v1/object/public/template-files/..%2Fa"),
    ).toBeNull();
    expect(templateStoragePath(null)).toBeNull();
  });

  it("sends visitors through the published-only download address", () => {
    expect(templateDownloadHref("abc")).toBe("/api/public/templates/abc/download");
  });
});
