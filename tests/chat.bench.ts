import { describe, test } from "vitest";
import { LoremIpsum } from "lorem-ipsum";
import { processMessageText } from "#lib/js/chat";

describe("chat", () => {
  const lorem = new LoremIpsum();

  test("sequential processing", async ({ bench }) => {
    await bench("sequential processing", async () => {
      await processMessageText(lorem.generateWords(10));
    }).run();
  });
});
