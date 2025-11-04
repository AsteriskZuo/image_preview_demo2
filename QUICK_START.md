# 🚀 快速开始 - Android 真机运行

## ✅ 问题已解决

**问题**：Android 手势功能（双击、双指缩放）不响应

**真正原因**：React Native 的 `Modal` 组件在 Android 上与 `react-native-gesture-handler` 不兼容

**解决方案**：
1. ✅ 在 `index.js` 顶部添加 `import 'react-native-gesture-handler';`
2. ✅ 将 `Modal` 替换为普通的绝对定位 `View`
3. ✅ 确保 App 根组件用 `GestureHandlerRootView` 包裹

---

## 📱 三步运行到真机

### 第一步：启用 USB 调试

1. 打开手机 **设置** → **关于手机**
2. 连续点击 **"版本号"** 7次（启用开发者选项）
3. 返回设置 → **开发者选项**
4. 启用 **USB 调试**

### 第二步：连接并检查设备

```bash
# 连接手机到电脑，确认手机上的"允许 USB 调试"弹窗

# 检查设备连接状态
yarn android:check
```

**预期输出示例**：
```
📱 Android 设备连接检查工具
================================

✅ adb 已安装

🔍 正在扫描设备...

List of devices attached
ABC123456    device

================================
设备状态统计：
  ✅ 已连接并授权: 1
  ⚠️  未授权: 0
  ⚠️  离线: 0
================================

✅ 检测到 1 个可用设备，可以直接运行：
   ./run-device.sh
   或
   yarn android
```

### 第三步：运行应用

```bash
# 自动清理并在真机上运行
yarn android:device
```

或者分步执行：

```bash
# 1. 启动 Metro bundler（在一个终端窗口）
yarn start

# 2. 在另一个终端窗口，清理并运行
cd android && ./gradlew clean && cd ..
yarn android
```

---

## 🎯 测试手势功能

应用启动后：

1. ✅ **点击图片缩略图** → 打开全屏预览
2. ✅ **双指捏合/展开** → 缩放图片
3. ✅ **放大后单指拖动** → 移动图片
4. ✅ **双击图片** → 快速放大/缩小

---

## ⚡️ 可用命令

| 命令 | 说明 |
|------|------|
| `yarn android:check` | 检查设备连接状态 |
| `yarn android:device` | 清理并在真机上运行 |
| `yarn android` | 在当前连接的设备/模拟器上运行 |
| `yarn start` | 启动 Metro bundler |
| `yarn start:reset` | 清除缓存并启动 Metro |
| `yarn clean:android` | 清理 Android 构建 |

---

## 🔧 常见问题

### 问题 1：`adb devices` 显示 `unauthorized`

**解决方案**：
1. 检查手机上是否有弹窗，点击"允许"
2. 如果没有弹窗：
   ```bash
   adb kill-server
   adb start-server
   ```
3. 重新插拔 USB 线

### 问题 2：没有检测到设备

**解决方案**：
- 确认已启用 USB 调试
- 更换 USB 线（某些线只能充电）
- 更换 USB 接口
- 重启 adb（见问题 1）

### 问题 3：手势仍不工作

**完整重置流程**：
```bash
# 1. 清理缓存
yarn start:reset  # 在一个终端窗口

# 2. 在另一个终端窗口
# 卸载旧应用
adb uninstall com.image_preview_demo2

# 3. 清理并重新构建
cd android && ./gradlew clean && cd ..

# 4. 重新安装
yarn android
```

### 问题 4：多个设备连接

```bash
# 查看所有设备
adb devices

# 指定设备运行
react-native run-android --deviceId=ABC123456
```

---

## 📖 详细文档

完整的故障排查和详细说明，请查看：
- **[ANDROID_DEVICE_GUIDE.md](./ANDROID_DEVICE_GUIDE.md)** - 完整的真机运行指南

---

## ✨ 关键修改

### 修改的文件

1. **`index.js`**
   - ✅ 在文件顶部添加 `import 'react-native-gesture-handler';`
   - ✅ 这是官方要求的必需配置

2. **`App.tsx`**
   - ✅ 移除了 `Modal` 组件
   - ✅ 改用绝对定位的 `View` 实现全屏预览
   - ✅ 已有 `GestureHandlerRootView` 包裹整个应用

### 新增的文件

1. **`run-device.sh`** - 自动化真机运行脚本
2. **`check-device.sh`** - 设备连接检查脚本
3. **`ANDROID_DEVICE_GUIDE.md`** - 完整的真机运行指南

### 关于 Modal 的说明

⚠️ **重要发现**：React Native 的 `Modal` 组件在 Android 上会创建新的 Window，导致：
- 手势上下文丢失
- `react-native-gesture-handler` 无法正常工作

**解决方案**：
- **方案 1**（当前使用）：用绝对定位的 `View` 代替 `Modal`
- **方案 2**：使用 `react-native-modal` 库（第三方，兼容性更好）

**不需要特殊的 Android 权限**，只需要正确的代码配置。

---

## 💡 提示

1. **首次构建**需要 5-10 分钟
2. **修改原生代码**（如 MainActivity.kt）后必须重新构建
3. **修改 JS/TSX 代码**只需刷新（摇晃手机 → Reload）
4. **真机测试**比模拟器更准确
5. 确保手机和电脑在**同一网络**（用于热重载）

---

祝你测试顺利！🎉

如有问题，请查看 [ANDROID_DEVICE_GUIDE.md](./ANDROID_DEVICE_GUIDE.md)

