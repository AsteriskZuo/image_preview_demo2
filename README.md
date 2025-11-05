# 图片预览组件演示 (Image Preview Demo)

这是一个基于 React Native 的图片预览组件示例项目，展示了如何实现支持以下功能的图片查看器：

- ✅ **双指缩放**：使用双指捏合手势缩放图片
- ✅ **单指拖动**：放大后可以拖动查看图片不同部分
- ✅ **双击缩放**：双击快速放大/缩小图片
- ✅ **流畅动画**：基于 Reanimated 3 的高性能动画

## 技术栈

- React Native 0.81.5
- react-native-gesture-handler 2.29.1
- react-native-reanimated 3.19.0
- TypeScript 5.8.3

## ⚠️ 重要说明

**Android Modal 手势支持**：React Native 的 `Modal` 组件在 Android 上需要特殊配置才能与 `react-native-gesture-handler` 正常工作。本项目使用官方推荐的 `GestureHandlerRootView` 方案。

详细说明请查看：
- [MODAL_GESTURE_SOLUTION.md](./MODAL_GESTURE_SOLUTION.md) - 官方解决方案
- [MODAL_ISSUE.md](./MODAL_ISSUE.md) - 问题原理和其他方案

---

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

#### 在模拟器上运行

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

#### 🚀 在真机上运行（推荐）

手势功能在真机上体验更佳！使用以下命令：

```sh
# 1. 检查设备连接状态
yarn android:check

# 2. 在真机上运行（自动清理并构建）
yarn android:device
```

详细的真机运行指南请参考 **[ANDROID_DEVICE_GUIDE.md](./ANDROID_DEVICE_GUIDE.md)**

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
