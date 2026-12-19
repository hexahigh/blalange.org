import { error } from "@sveltejs/kit";
import { readItems } from "@directus/sdk";
import { getDirectusInstance } from "#lib/js/directus";
import type { PageLoad } from "./$types";

import type { ArticleLoaded, DataType } from "./types";

export const load: PageLoad = async ({ params, fetch }) => {
  const client = getDirectusInstance(fetch);
  const articleId = params.slug;

  let articles;
  try {
    articles = await client.request(
      readItems("art_articles", {
        filter: {
          art_id: {
            _eq: articleId,
          },
        },
        limit: 1,
        fields: [
          "*",
          "translations.*",
          "author.*",
          "image.*",
          {
            blocks: [
              {
                item: ["*.*"],
              },
              "*",
            ],
          },
          {
            authors: ["*", "art_authors_id.*"],
          },
        ],
      })
    );
  } catch (err) {
    console.error(err);
    error(500, err instanceof Error ? err.message : String(err));
  }

  const article = articles[0] as ArticleLoaded | undefined;

  if (!article) {
    error(404, "Article not found");
  }

  return { article } as DataType;
};
