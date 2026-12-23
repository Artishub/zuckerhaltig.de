import { describe, expect, it } from "vitest";
import { articles, articleTopics } from "./articles";

describe("article topics", () => {
  it("list every article exactly once", () => {
    const listed = articleTopics.flatMap((topic) => topic.slugs).sort();
    expect(listed).toEqual(articles.map((article) => article.slug).sort());
  });
});
