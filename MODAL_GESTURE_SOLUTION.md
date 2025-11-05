# Modal 与 Gesture Handler 兼容性解决方案

## 🎯 问题核心

React Native 的 `Modal` 组件在 Android 上创建了一个**新的原生 Window**，这个新窗口脱离了主应用的手势上下文，导致 `react-native-gesture-handler` 无法捕获手势事件。

## 🔍 技术原理

### Android Modal 的实现机制

```
主应用层级：
<GestureHandlerRootView>           ← 手势上下文 A
  <App>
    <Button onPress={openModal} />
  </App>
</GestureHandlerRootView>

点击按钮后，Android 创建新窗口：
┌─────────────────────────────────┐
│ 原应用窗口 (Context A)          │
│  - 手势上下文有效 ✅            │
└─────────────────────────────────┘
         ↓
┌─────────────────────────────────┐
│ Modal 新窗口 (Context B)        │
│  - 没有手势上下文 ❌            │
│  - 手势事件无法被捕获           │
└─────────────────────────────────┘
```

### 为什么 iOS 没有这个问题？

- **iOS**：Modal 在同一个 Window 内创建视图层
- **Android**：Modal 创建全新的 Activity/Window

---

## ✅ 官方解决方案

`react-native-gesture-handler` 提供了两种官方解决方案：

### 方案 1：在 Modal 内使用 `GestureHandlerRootView`（推荐）

**优点**：
- ✅ 简单直接，代码最少
- ✅ 不需要创建额外组件
- ✅ 性能好
- ✅ 官方推荐

**实现**：

```typescript
import { Modal } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function App() {
  return (
    <Modal visible={visible}>
      {/* 关键：在 Modal 内部创建新的手势根视图 */}
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ImagePreview />
        <Button onPress={close}>关闭</Button>
      </GestureHandlerRootView>
    </Modal>
  );
}
```

**原理**：
```
Modal 新窗口：
<Modal>                                    ← Android 新窗口
  <GestureHandlerRootView>                ← 创建新的手势上下文 ✅
    <GestureDetector>                     ← 可以访问手势上下文
      <ImagePreview />
    </GestureDetector>
  </GestureHandlerRootView>
</Modal>
```

---

### 方案 2：使用 `gestureHandlerRootHOC` 高阶组件

**优点**：
- ✅ 更灵活，可以包装任意组件
- ✅ 适合复杂的组件结构
- ✅ 可以复用

**实现**：

```typescript
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

// 创建手势增强组件
const ModalContent = gestureHandlerRootHOC(({ imageUri, onClose }) => (
  <View style={{ flex: 1, backgroundColor: '#000' }}>
    <ImagePreview source={{ uri: imageUri }} />
    <TouchableOpacity onPress={onClose}>
      <Text>关闭</Text>
    </TouchableOpacity>
  </View>
));

// 使用
function App() {
  return (
    <Modal visible={visible}>
      <ModalContent imageUri={selectedImage} onClose={closeModal} />
    </Modal>
  );
}
```

**或者使用内联方式**：

```typescript
const GestureEnabledContent = gestureHandlerRootHOC(() => (
  <View>
    <ImagePreview />
  </View>
));

<Modal visible={visible}>
  <GestureEnabledContent />
</Modal>
```

---

## 📊 两种方案对比

| 特性 | GestureHandlerRootView | gestureHandlerRootHOC |
|------|------------------------|------------------------|
| 代码复杂度 | ⭐ 简单 | ⭐⭐ 中等 |
| 性能 | ✅ 优秀 | ✅ 优秀 |
| 灵活性 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 组件复用 | ⚠️ 一般 | ✅ 容易 |
| 推荐度 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 💻 完整示例代码

### 示例 1：使用 GestureHandlerRootView（当前项目使用）

```typescript
import React, { useState } from 'react';
import { Modal, View, TouchableOpacity, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ImagePreview } from './ImagePreview';

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <View style={{ flex: 1 }}>
      {/* 主应用内容 */}
      <TouchableOpacity onPress={() => setSelectedImage('https://...')}>
        <Text>打开图片</Text>
      </TouchableOpacity>

      {/* Modal with Gesture Support */}
      <Modal
        visible={selectedImage !== null}
        transparent
        statusBarTranslucent
        onRequestClose={() => setSelectedImage(null)}
      >
        {/* ✅ 关键：在 Modal 内部使用 GestureHandlerRootView */}
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#000' }}>
          {selectedImage && (
            <ImagePreview
              source={{ uri: selectedImage }}
              minZoom={1}
              maxZoom={5}
            />
          )}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedImage(null)}
          >
            <Text style={styles.closeButtonText}>✕ 关闭</Text>
          </TouchableOpacity>
        </GestureHandlerRootView>
      </Modal>
    </View>
  );
}

export default App;
```

### 示例 2：使用 gestureHandlerRootHOC

```typescript
import React, { useState } from 'react';
import { Modal, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';
import { ImagePreview } from './ImagePreview';

// ✅ 创建手势增强的 Modal 内容组件
const ModalContentComponent = ({ imageUri, onClose, topInset }) => (
  <View style={styles.modalContainer}>
    <ImagePreview
      source={{ uri: imageUri }}
      minZoom={1}
      maxZoom={5}
    />
    <TouchableOpacity
      style={[styles.closeButton, { top: topInset + 16 }]}
      onPress={onClose}
    >
      <Text style={styles.closeButtonText}>✕ 关闭</Text>
    </TouchableOpacity>
  </View>
);

// ✅ 使用 HOC 包装
const GestureEnabledModalContent = gestureHandlerRootHOC(ModalContentComponent);

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity onPress={() => setSelectedImage('https://...')}>
        <Text>打开图片</Text>
      </TouchableOpacity>

      <Modal
        visible={selectedImage !== null}
        transparent
        statusBarTranslucent
        onRequestClose={() => setSelectedImage(null)}
      >
        {selectedImage && (
          <GestureEnabledModalContent
            imageUri={selectedImage}
            onClose={() => setSelectedImage(null)}
            topInset={0}
          />
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  closeButton: {
    position: 'absolute',
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;
```

---

## 🔧 注意事项

### 1. 必须设置 `flex: 1`

```typescript
// ❌ 错误 - 手势区域为空
<GestureHandlerRootView>
  <ImagePreview />
</GestureHandlerRootView>

// ✅ 正确 - 手势区域填满整个屏幕
<GestureHandlerRootView style={{ flex: 1 }}>
  <ImagePreview />
</GestureHandlerRootView>
```

### 2. 在 index.js 中导入

确保在应用入口文件的**最顶部**导入：

```javascript
// index.js
import 'react-native-gesture-handler';  // ← 必须在最前面
import { AppRegistry } from 'react-native';
import App from './App';
// ...
```

### 3. Modal 的 Props 配置

建议配置：

```typescript
<Modal
  visible={visible}
  transparent={true}              // 透明背景
  statusBarTranslucent={true}     // Android 覆盖状态栏
  animationType="fade"            // 淡入淡出动画
  onRequestClose={onClose}        // Android 返回键处理
>
  <GestureHandlerRootView style={{ flex: 1 }}>
    {/* 内容 */}
  </GestureHandlerRootView>
</Modal>
```

---

## 🐛 常见问题排查

### 问题 1：手势仍然不工作

**检查清单**：
- [ ] 是否在 Modal 内部使用了 `GestureHandlerRootView`？
- [ ] `GestureHandlerRootView` 是否设置了 `style={{ flex: 1 }}`？
- [ ] 是否在 `index.js` 顶部导入了 `'react-native-gesture-handler'`？
- [ ] 是否清理了构建缓存并重新编译？

### 问题 2：TypeScript 类型错误

如果使用 HOC 遇到类型问题：

```typescript
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

// 定义 Props 类型
interface ModalContentProps {
  imageUri: string;
  onClose: () => void;
}

// 明确类型
const ModalContent: React.FC<ModalContentProps> = ({ imageUri, onClose }) => (
  // ...
);

const GestureEnabledModalContent = gestureHandlerRootHOC(ModalContent);
```

### 问题 3：多个 Modal 嵌套

每个 Modal 都需要自己的 `GestureHandlerRootView`：

```typescript
<Modal visible={modal1Visible}>
  <GestureHandlerRootView style={{ flex: 1 }}>
    {/* Modal 1 内容 */}
    
    <Modal visible={modal2Visible}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        {/* Modal 2 内容 */}
      </GestureHandlerRootView>
    </Modal>
  </GestureHandlerRootView>
</Modal>
```

---

## 📚 相关资源

- [react-native-gesture-handler 官方文档 - Modal 使用](https://docs.swmansion.com/react-native-gesture-handler/docs/guides/migrating-off-rnghenabledroot#usage-with-modals-on-android)
- [Stack Overflow 讨论](https://stackoverflow.com/questions/61162013/react-native-gesture-handler-not-working-with-modal-on-android)
- [GitHub Issue #139](https://github.com/software-mansion/react-native-gesture-handler/issues/139)

---

## 🎯 推荐方案

**对于本项目**：
✅ **使用方案 1**（`GestureHandlerRootView` 在 Modal 内）- 已实现

**理由**：
1. 代码最简单
2. 性能最好
3. 官方推荐
4. 维护成本低

---

## 📝 总结

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| Modal 中手势不响应 | Android 创建新窗口，手势上下文丢失 | 在 Modal 内添加 `GestureHandlerRootView` |
| 需要复用组件 | 多个地方使用相同的 Modal 内容 | 使用 `gestureHandlerRootHOC` |
| iOS 正常但 Android 不行 | 平台实现差异 | 统一使用手势增强方案 |

**关键要点**：
1. ✅ Modal 内必须有独立的手势上下文
2. ✅ 使用 `GestureHandlerRootView` 或 `gestureHandlerRootHOC`
3. ✅ 设置 `flex: 1` 确保手势区域覆盖整个屏幕
4. ✅ 在 `index.js` 顶部导入 `'react-native-gesture-handler'`

---

**最后更新**：2025-11-04

