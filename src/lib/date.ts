// microCMS の日時は世界標準時（UTC）で届く。
// 本番サーバーも UTC で動くため、日本時間を明示しないと朝9時前の公開分が前日になる。
const TIME_ZONE = "Asia/Tokyo";

// 例: 2026年3月17日
export function formatDateJa(iso: string): string {
  return new Date(iso).toLocaleDateString("ja-JP", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// 例: 2026-03-17
export function formatDateHyphen(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
