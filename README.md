# IgrDataChart 棒グラフの色を条件で色分けする。

IgrDataChart の棒グラフを、点数に応じて緑、黄、赤に色分けして表示するサンプルです。
`IgrColumnSeries` の `isCustomCategoryStyleAllowed` を `true` にして、`assigningCategoryStyle` に関数を指定すると、棒ごとの塗りと枠線の色を、データの値に応じて決められます。
このサンプルでは、80 点以上を緑、50 点以上を黄、50 点未満を赤にしています。

詳しい解説は、KB 記事「[IgrDataChart 棒グラフの色を条件で色分けする。](https://kb.jp.infragistics.com/?p=6223)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): `onAssigningCategoryStyle` で点数を判定して `fill` と `stroke` を設定し、`IgrColumnSeries` の `assigningCategoryStyle` に指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
