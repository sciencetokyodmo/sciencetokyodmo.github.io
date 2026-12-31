# DMO 公式サイト

東京科学大学 Drivin' Music Orchestra の公式サイトです。
https://dmo.tokyo

HTML、CSS、JavaScript で作り、GitHub Pages で公開しています。

## 更新のしかた

- NEWS：`data/news.js` に1件足す。フライヤーは `images/news/` に入れる
- リサイタル：`data/recital.js` を書き換える
- 紹介文：`about.html`
- 連絡先：`contact.html`

`index.html` をブラウザで開けば、公開する前に見た目を確認できます。
CSS、JS、`data/` を直したときは、4つのHTMLにある `?v=0101c` を別の文字に変えます（前の表示が残らないように）。

## 中身

- `css/`、`js/`：見た目と動き。`units/` は部品ごと
- `data/`：NEWSとリサイタルの内容
- `images/`、`fonts/`：画像とフォント（フォントのライセンスは `fonts/LICENSE-*.txt`）
- `sitemap.xml`：検索エンジンに渡すページの一覧。ページを増やしたら足す
- `google6a3529658068e026.html`：Google検索の登録に使う確認用ファイル。消さない
