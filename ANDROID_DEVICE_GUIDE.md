# Android 真机运行指南

## ✅ 手势问题已修复

**问题原因**：Android 上的手势功能需要在 `MainActivity.kt` 中添加特定的配置。

**解决方案**：已在 `MainActivity.kt` 中添加 `onCreate` 方法，传递 `null` 给 `super.onCreate()`，这是 `react-native-gesture-handler` 在 Android 上正常工作的必要配置。

**权限说明**：手势功能**不需要任何特殊的 Android 权限**，只需要正确的代码配置。

---

## 📱 在 Android 真机上运行

### 步骤 1：启用开发者选项和 USB 调试

1. **打开手机设置** → **关于手机**
2. 连续点击 **"版本号"** 或 **"Build Number"** 7次
3. 返回设置，找到 **"开发者选项"** 或 **"Developer Options"**
4. 启用：
   - ✅ **USB 调试**（USB debugging）
   - ✅ **USB 安装**（Install via USB，某些手机有此选项）
   - ✅ **USB 调试（安全设置）**（USB debugging (Security settings)，如果有的话）

### 步骤 2：连接手机到电脑

1. 使用 **USB 数据线** 连接手机到 Mac
2. 手机上会弹出 **"允许 USB 调试"** 提示，点击 **"允许"** 或 **"确定"**
3. 如果有"始终允许此计算机调试"选项，建议勾选

### 步骤 3：验证设备连接

在终端运行：

```bash
adb devices
```

**预期输出**：
```
List of devices attached
XXXXXXXX    device
```

如果看到 `device` 状态，说明连接成功！

**常见状态说明**：
- `device` ✅ - 设备已连接并授权
- `unauthorized` ⚠️ - 未授权，检查手机上的弹窗
- `offline` ⚠️ - 离线，尝试重新插拔
- 没有显示 ⚠️ - 未检测到设备，检查 USB 线和驱动

### 步骤 4：运行到真机

#### 方式 1：使用 React Native CLI（推荐）

```bash
# 确保 Metro 已启动
yarn start

# 在新终端窗口运行（会自动检测连接的设备）
yarn android
```

#### 方式 2：指定设备运行

如果连接了多个设备，可以指定设备：

```bash
# 1. 列出所有设备
adb devices

# 2. 指定设备ID运行
react-native run-android --deviceId=XXXXXXXX
```

#### 方式 3：清理构建后运行

如果遇到问题，先清理再构建：

```bash
# 清理 Android 构建
yarn clean:android

# 重新运行
yarn android
```

### 步骤 5：重新加载应用（应用手势修复）

由于我们修改了 `MainActivity.kt`，需要重新构建原生代码：

```bash
# 停止之前的进程（Ctrl+C）

# 清理并重新构建
cd android && ./gradlew clean && cd ..

# 重新运行
yarn android
```

---

## 🔧 常见问题排查

### 问题 1：`adb` 命令找不到

**解决方案**：

```bash
# 添加 Android SDK platform-tools 到 PATH
# 编辑 ~/.zshrc 或 ~/.bash_profile，添加：
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# 重新加载配置
source ~/.zshrc
```

### 问题 2：设备显示 `unauthorized`

**解决方案**：
1. 检查手机上是否有弹窗，点击"允许"
2. 如果没有弹窗，运行：
   ```bash
   adb kill-server
   adb start-server
   ```
3. 重新插拔 USB 线

### 问题 3：没有检测到设备

**解决方案**：
1. 确认手机已启用 USB 调试
2. 尝试更换 USB 线（某些充电线不支持数据传输）
3. 尝试更换 USB 接口
4. 重启 adb：
   ```bash
   adb kill-server
   adb start-server
   ```

### 问题 4：多个设备连接

**查看所有设备**：
```bash
adb devices
```

**断开所有设备并只连接一个**，或使用 `--deviceId` 参数指定设备。

### 问题 5：应用安装失败

**解决方案**：

```bash
# 卸载旧版本
adb uninstall com.image_preview_demo2

# 重新安装
yarn android
```

### 问题 6：手势仍然不工作

**确认步骤**：

1. ✅ 已修改 `MainActivity.kt`（添加 `onCreate` 方法）
2. ✅ 已重新构建原生代码（`./gradlew clean` + `yarn android`）
3. ✅ 应用已完全卸载并重新安装
4. ✅ 在真机上测试（不是模拟器）

**完整重置流程**：

```bash
# 1. 清理缓存
yarn start:reset

# 2. 清理 Android 构建
cd android && ./gradlew clean && cd ..

# 3. 卸载旧应用
adb uninstall com.image_preview_demo2

# 4. 重新安装
yarn android
```

---

## 🎯 测试手势功能

应用运行后：

1. **点击任意图片缩略图** 打开预览
2. **测试双指缩放**：两个手指捏合/展开图片
3. **测试拖动**：放大后用单指拖动图片
4. **测试双击**：双击图片快速放大/缩小

---

## 📝 快速命令参考

```bash
# 查看连接的设备
adb devices

# 启动 Metro bundler
yarn start

# 运行到 Android 设备
yarn android

# 指定设备运行
react-native run-android --deviceId=XXXXXXXX

# 清理构建
cd android && ./gradlew clean && cd ..

# 卸载应用
adb uninstall com.image_preview_demo2

# 查看日志
adb logcat | grep ReactNative

# 重启 adb
adb kill-server && adb start-server
```

---

## 💡 提示

1. **首次运行**可能需要较长时间（5-10分钟）构建和安装
2. **后续运行**会快很多（热重载）
3. **修改原生代码**（如 MainActivity.kt）后必须重新构建
4. **修改 JS/TSX 代码**只需刷新即可（摇晃手机 → Reload）
5. **真机测试手势**比模拟器更准确可靠

---

## 🚀 下一步

修改完 `MainActivity.kt` 后，按以下顺序操作：

```bash
# 1. 清理
cd android && ./gradlew clean && cd ..

# 2. 确保设备已连接
adb devices

# 3. 运行
yarn android

# 4. 等待应用安装启动，然后测试手势功能！
```

祝你测试顺利！🎉

