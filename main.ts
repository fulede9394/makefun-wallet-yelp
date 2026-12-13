// Files the wallet's one-star testimony into the entry slot.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const testimony = {
  cap: 199,
  review:
    "1 star: nine subscriptions, three unopened since April, a $4.99 cloud plan for photos of receipts, and every coffee rounded up — I'm not a wallet, I'm the subscription you forgot to cancel.",
  target: process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
};

function validate(candidate: string, cap: number): string {
  const text = candidate.trim();
  if (!text) throw new Error("review must not be empty");
  if (/[\r\n]/.test(text)) throw new Error("review must be one line");
  if ([...text].length > cap) throw new Error(`review over ${cap} characters`);
  return text;
}

const filed = validate(testimony.review, testimony.cap);
mkdirSync(dirname(testimony.target), { recursive: true });
writeFileSync(testimony.target, `${filed}\n`, "utf8");
