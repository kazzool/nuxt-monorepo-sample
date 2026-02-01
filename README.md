# Nuxt Monorepos Sample on Devcontaier

- [Nuxt Monorepos Sample on Devcontaier](#nuxt-monorepos-sample-on-devcontaier)
  - [概要](#概要)
    - [プロジェクト構成](#プロジェクト構成)
  - [環境構築](#環境構築)
    - [前提](#前提)
    - [初期セットアップ](#初期セットアップ)
    - [ローカル起動](#ローカル起動)

## 概要

このプロジェクトは、コンポーネントとプラグインを共有した複数の Nuxt アプリケーションを作成するためのモノレポプロジェクトのサンプルである。  
ローカル開発環境は Devcontaier で提供する。

### プロジェクト構成

```plaintext
/nuxt-monorepo-sample
├── apps/ ...Nuxtアプリケーションを配置するディレクトリ（サンプルとしてSPA／SSR／SSG用の3つを配置）
│   ├── spa-app/
│   ├── ssr-app/
│   └── ssg-app/
├── packages/ ...複数のNuxtアプリケーションで共有するためのパッケージを配置するディレクトリ（サンプルとしてUI用ライブラリを配置）
│   └── ui/
├── .npmrc
├── .devcontainer/
│   └── devcontainer.json ...Devcontaierの設定を定義するファイル
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml ...モノレポの構造を定義するファイル
```

## 環境構築

### 前提

以下がインストールされていること。

- VSCode
- Docker

### 初期セットアップ

1. 本プロジェクトをVSCodeで起動する。
1. VSCode に Dev Containers 拡張をインストールする。

   ```shell
   code --install-extension ms-vscode-remote.remote-containers
   ```

1. コマンドパレットから `Dev Containers: Reopen in Container` を選択し、Devcontaierを起動する。

1. パッケージをインストールする。

   ```shell
   pnpm i
   ```

### ローカル起動

- まとめて起動

   ```shell
   pnpm run -r dev
   ```

- 個別に起動

   ```shell
   pnpm --filter spa-app run dev
   pnpm --filter ssr-app run dev
   pnpm --filter ssg-app run dev
   ```