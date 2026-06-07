# Stamp Rally App

位置情報を使って、指定されたスポットを順番に巡るスタンプラリーアプリです。React / TypeScript / Vite で作成し、Geolocation API で現在地を取得、`geolib` で目的地との距離を判定します。

React実装の実績と位置情報を利用したアプリケーションを作成してみたかった。

## 主な機能

- 現在地の取得と継続監視
- スポット到達時のスタンプ取得
- 次に向かうスポットの表示
- Google Maps へのスポットリンク
- 取得済みスタンプ数の進捗表示
- `localStorage` による進捗保存
- 開発用の進捗リセットボタン

## 技術スタック

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Headless UI
- React Icons
- geolib

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

Vite の設定では、開発サーバーのポートは `5173` です。

```text
http://localhost:5173
```

## ビルド

```bash
npm run build
```

TypeScript のビルドチェック後、Vite で本番用ファイルを生成します。

## プレビュー

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## スタンプ判定

スタンプは以下の条件を満たしたときに取得できます。

- 現在の目的地が存在する
- Geolocation API で現在地を取得できている
- 位置情報の精度が `MAX_ACCURACY_M` 以下
- 現在地が目的地の `radiusM` 圏内にある

現在の設定では、位置精度の上限は `src/assets/ts/constants.ts` の `MAX_ACCURACY_M = 100` です。

## スポットの編集

スポットは `src/assets/ts/spots.ts` で管理しています。

```ts
{
  id: 's1',
  name: 'ナディア札幌オフィス',
  location: { lat: 43.05768186928298, lng: 141.34459276014707 },
  radiusM: 100,
  description: 'STEP1'
}
```

追加・変更する場合は、以下を設定します。

- `id`: 一意なスポットID
- `name`: 表示名
- `location.lat`: 緯度
- `location.lng`: 経度
- `radiusM`: スタンプ取得できる半径メートル
- `description`: 任意の説明

## 進捗データ

進捗はブラウザの `localStorage` に保存されます。

- 保存キー: `stamp-progress`
- 保存内容: 現在のスポット番号、取得済みスポットID、最後に取得した現在地

画面下部の `Reset Progress (DEV)` ボタンを押すと、保存された進捗を削除してページを再読み込みします。

## ディレクトリ構成

```text
src/
  App.tsx                      アプリ本体
  components/                  UIコンポーネント
  assets/ts/
    constants.ts               localStorageキー、位置精度上限
    geo.ts                     距離・半径判定
    progressStore.ts           進捗管理
    spots.ts                   スポット定義
    types.ts                   型定義
    useGeolocation.ts          Geolocation API連携
    validators.ts              スポット定義の検証ヘルパー
```
