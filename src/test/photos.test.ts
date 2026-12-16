import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getPhoto, PHOTOS, repeatToFill } from "@/lib/photos";

describe("photos", () => {
  it.each(PHOTOS)("%s exists in the public folder", (photo) => {
    expect(existsSync(join(process.cwd(), "public", photo))).toBe(true);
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
