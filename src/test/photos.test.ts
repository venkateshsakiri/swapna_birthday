import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { distributeIntoColumns, getPhoto, PHOTO_THUMBS, PHOTOS, repeatToFill, toFullSize } from "@/lib/photos";

describe("photos", () => {
  it.each(PHOTOS)("%s exists in the public folder", (photo) => {
    expect(existsSync(join(process.cwd(), "public", photo))).toBe(true);
  });

  it("lists every photo in the public images folder", () => {
    const photoFiles = readdirSync(join(process.cwd(), "public", "images")).filter((name) =>
      /^swapna-\d+\.jpg$/.test(name),
    );
    // If this fails, update PHOTO_COUNT in src/lib/photos.ts to match the folder.
    expect(PHOTOS.length).toBe(photoFiles.length);
  });

  it("reuses earlier photos when the position exceeds the list", () => {
    expect(getPhoto(PHOTOS.length)).toBe(PHOTOS[0]);
  });

  it("repeats whole copies of the list to reach the minimum", () => {
    expect(repeatToFill(["a", "b"], 3)).toEqual(["a", "b", "a", "b"]);
    expect(repeatToFill(["a", "b"], 1)).toEqual(["a", "b"]);
    expect(repeatToFill([], 3)).toEqual([]);
  });
});

describe("distributeIntoColumns", () => {
  it("deals photos left to right and keeps their positions", () => {
    expect(distributeIntoColumns(["a", "b", "c", "d", "e"], 2)).toEqual([
      [{ src: "a", index: 0 }, { src: "c", index: 2 }, { src: "e", index: 4 }],
      [{ src: "b", index: 1 }, { src: "d", index: 3 }],
    ]);
  });

  it("uses at least one column", () => {
    expect(distributeIntoColumns(["a"], 0)).toEqual([[{ src: "a", index: 0 }]]);
  });
});

describe("photo thumbnails", () => {
  // If this fails, run: powershell -ExecutionPolicy Bypass -File scripts/make-thumbnails.ps1
  it.each(PHOTO_THUMBS)("%s exists in the public folder", (thumb) => {
    expect(existsSync(join(process.cwd(), "public", thumb))).toBe(true);
  });

  it("maps each thumbnail back to its full-size photo", () => {
    expect(PHOTO_THUMBS.map(toFullSize)).toEqual(PHOTOS);
  });
});
