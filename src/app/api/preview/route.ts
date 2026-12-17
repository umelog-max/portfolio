import { NextRequest, NextResponse } from "next/server";

// 転送を許可するページ（これ以外へは転送しない）
const ALLOWED_PREFIXES = ["/blog/", "/portfolio/"];

// パスを組み立てるためだけに使う仮のURL（実際の転送先には使わない）
const BASE_URL = "https://www.umeblog.com";

// slug をサイト内のパスに変換する。サイト外や許可していないページなら null を返す
function toSafePath(slug: string, draftKey: string | null): string | null {
  let url: URL;
  try {
    url = new URL(slug, BASE_URL);
  } catch {
    return null;
  }

  // 「https://別サイト」や「//別サイト」を指定された場合はここで弾く
  if (url.origin !== BASE_URL) return null;
  if (!ALLOWED_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) return null;

  if (draftKey) {
    url.searchParams.set("draftKey", draftKey);
  }
  return url.pathname + url.search;
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  const draftKey = request.nextUrl.searchParams.get("draftKey");

  if (!slug) {
    return NextResponse.json({ message: "Missing slug" }, { status: 400 });
  }

  const path = toSafePath(slug, draftKey);
  if (!path) {
    return NextResponse.json({ message: "Invalid slug" }, { status: 400 });
  }

  // ホスト名を付けずパスだけを返すと、ブラウザは今見ているサイトの中で移動する。
  // Amplify で origin が localhost になる問題も、この方法なら起きない
  return new NextResponse(null, { status: 307, headers: { Location: path } });
}
