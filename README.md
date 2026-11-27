# とうじょう米 公式サイト

兵庫県・特A地区で育てる食用米ブランド「とうじょう米」の静的ウェブサイトです。
ヘッダー・フッターを共通化し、STORES（オンラインストア）のリンクを外部設定ファイルに集約しています。

## フォルダ構成

```
website_product/
├── index.html          … トップページ
├── products.html       … 商品一覧
├── tojo-yamadanishiki.html … 東条産山田錦とは
├── about.html          … 特A地区について
├── contact.html        … お問い合わせ
├── legal.html          … 利用規約・プライバシー・特商法表記
├── 404.html            … ページが見つからないときの表示（GitHub Pages が自動で使用。検索対象外）
├── favicon.ico         … ファビコン（ブラウザのタブ・検索結果に表示）
├── sitemap.xml         … サイトマップ（検索エンジン向け）
├── robots.txt          … クローラー向け設定（サイトマップの場所を通知）
├── CNAME               … GitHub Pages の独自ドメイン設定
├── css/
│   └── style.css       … スタイルシート
├── js/
│   ├── config.js       … ★STORESリンクの外部設定（ここだけ編集すればOK）
│   └── main.js         … 共通ヘッダー／フッター生成・リンク注入・挙動
└── images/             … 画像を配置（README.txt にファイル名一覧）
```

## STORESリンクの変更方法

`js/config.js` の値を書き換えるだけで、全ページ・全リンクに反映されます。

```js
window.SITE_CONFIG = {
  stores: {
    base: "https://tojormo.stores.jp/",              // ストアのトップ
    items: {
      hinohikari: "https://tojormo.stores.jp/",      // 商品ページができたら個別URLに差し替え
      konohoshi:  "https://tojormo.stores.jp/"
    }
  }
};
```

本文中の購入ボタンは `<a data-store="hinohikari">` のように `data-store` 属性でキーを指定します（`base` はストアのトップ）。

## ヘッダー／フッターの編集方法

共通パーツは `js/main.js` が生成しています。文言やリンクを直す場合は main.js の1か所を編集すれば全ページに反映されます。
各HTML側はプレースホルダーを置くだけです。

```html
<div id="site-header" data-current="products">
  <noscript> … JavaScript 無効時用のナビ … </noscript>
</div>
<main>
   ... 本文 ...
</main>
<div id="site-footer">
  <noscript> … JavaScript 無効時用のリンク … </noscript>
</div>
<script src="js/config.js"></script>
<script src="js/main.js"></script>
```

- data-current … ナビの現在地（home / products / yamadanishiki / about。該当なしは空）
- data-variant … 省略時＝最上部では透過、スクロールすると黒に変化。`dark`＝最初から黒で固定（上部に写真がないページ用）
- `<noscript>` 内のリンク … JavaScript を実行しないクローラー向けの内部リンクです。
  ナビ項目やフッターのリンクを main.js で変更したときは、各HTMLの `<noscript>` もあわせて更新してください。

## 公開方法

GitHub Pages で公開しています（`main` ブランチに push すると `https://store.yamadanishiki.com/` に反映）。
別のWebサーバーで公開する場合は、このフォルダ一式をそのままアップロードしてください。
ヘッダー・フッターはJavaScriptで描画されるため、JavaScriptを有効にした状態でご利用ください。

## SEO設定について

- 各ページの `<head>` に canonical URL、OGP／Twitterカード、構造化データ（JSON-LD）を設定しています。
- 基準URLは `https://store.yamadanishiki.com/` です。ドメインを変更する場合は、各HTMLの canonical・og:url・og:image・JSON-LD、および `sitemap.xml`・`robots.txt`・`CNAME` のURLをあわせて変更してください。
- 構造化データは1ページにつき1つの `@graph` にまとめています。
  - `<title>` を変更したら、同じページの JSON-LD 内 `WebPage`（`CollectionPage`／`ContactPage`）の `name` も同じ文言にしてください。
  - 「東条産山田錦とは」のFAQを変更したら、JSON-LD の `FAQPage` も同じ文言にしてください。本文を更新したら `Article` の `dateModified` も更新してください。
- 画像（`<img>`）には実寸の `width`・`height` を指定しています（読み込み中のレイアウトのずれ防止）。画像を差し替えてサイズが変わった場合は、この値も更新してください。ロゴのサイズは `js/main.js` の `LOGO` にもあります。
- SNSシェア用画像は `images/og-image.jpg`（1200×630px）です。サイズを変えた場合は各HTMLの `og:image:width`・`og:image:height` も更新してください。
- ファビコンは `favicon.ico`（16・32・48px）、`images/icon-192.png`、`images/apple-touch-icon.png`（iPhoneのホーム画面用）の3つです。ロゴの米粒マークから作成しています。
- `404.html` は `<base href="/">` でパスの基準をサイトのルートに固定しています（PC上でファイルを直接開くと表示が崩れますが、公開後は正常です）。
- 見出しは各ページ `h1` を1つとし、`h1 → h2 → h3` の順に使っています。
- ページを追加・更新した際は `sitemap.xml` の `<lastmod>` を更新し、Google Search Console からサイトマップを送信してください。
