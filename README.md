# Ume.Blog（ポートフォリオ兼ブログ）

個人開発の制作実績とブログ記事を載せている個人サイトです。記事と制作実績は microCMS で管理し、Next.js で表示しています。

サイト：https://www.umeblog.com

## 主な機能

- トップページ：各ページへのカードと最新記事3件を表示
- About ページ
- Portfolio：制作実績の一覧と詳細ページ（microCMS の `works` から取得）
- Blog：記事の一覧と詳細ページ（microCMS の `blog` から取得）
  - キーワード検索（タイトル・概要・タグ）とカテゴリでの絞り込み
  - microCMS の下書きプレビュー（`draftKey` を使った表示）
- お問い合わせフォーム
  - Amazon SES で管理者への通知メールと、送信者への自動返信メールを送信
  - reCAPTCHA v3 とハニーポット項目によるスパム対策
- ヘッダーに国内7都市の天気と気温を切り替え表示（Open-Meteo API）
- microCMS 更新時に呼び出す再生成用 API（`/api/revalidate`、シークレットで保護）
- サイトマップ・robots.txt の自動生成、Google Analytics
- `public/` に置いたミニアプリ（タイピングゲーム、くじびき、サブスク管理ツール）

## 使用技術

- Next.js 16（App Router）/ React 19 / TypeScript
- Tailwind CSS 4（`@tailwindcss/typography`）
- microCMS（`microcms-js-sdk`）
- Amazon SES（`@aws-sdk/client-ses`）
- Google reCAPTCHA v3
- Open-Meteo API
- AWS Amplify Hosting（`amplify.yml` でビルド設定）
- pnpm

## 動かし方

### 必要なもの

- Node.js 20.9 以上（Next.js 16 の要件。開発は v26 で行っています）
- pnpm
- microCMS のサービス（`blog` と `works` の API）

### 手順

1. リポジトリを取得して依存パッケージを入れる
   ```bash
   git clone https://github.com/umelog-max/portfolio.git
   cd portfolio
   pnpm install
   ```
2. プロジェクト直下に `.env.local` を作り、次の環境変数を設定する（値は各サービスで発行したもの）
   ```
   MICROCMS_SERVICE_DOMAIN=
   MICROCMS_API_KEY=

   # お問い合わせフォームを使う場合
   SES_REGION=
   SES_ACCESS_KEY_ID=
   SES_SECRET_ACCESS_KEY=
   CONTACT_TO_EMAIL=
   CONTACT_FROM_EMAIL=
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
   RECAPTCHA_SECRET_KEY=

   # 再生成APIを使う場合
   REVALIDATE_SECRET=
   ```
3. 開発サーバーを起動する
   ```bash
   pnpm dev
   ```
4. ブラウザで http://localhost:3000 を開く

## 工夫した点

- ページは60秒ごとの再生成（ISR）にし、さらに microCMS の更新時に `/api/revalidate` を呼ぶことで、記事を公開するとサイトにも反映されるようにしています
- Amplify 上ではリクエストの `origin` が localhost になるため、プレビュー用のリダイレクトでは `x-forwarded-host` ヘッダーから正しい URL を組み立てています
- お問い合わせは、ハニーポット → 必須項目チェック → reCAPTCHA のスコア判定の順に確認してからメールを送っています
- `umeblog.com` へのアクセスは `www.umeblog.com` へ恒久リダイレクトしています
- トップページで microCMS の取得に失敗しても、最新記事の欄を出さないだけでページ自体は表示されるようにしています

## 開発の進め方

Claude Code を使って開発し、生成されたコードを自分で確認・修正しながら仕上げました。
