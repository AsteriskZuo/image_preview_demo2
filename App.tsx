/**
 * Sample React Native App
 * 图片预览组件演示
 *
 * @format
 */

import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ImagePreview } from './ImagePreview';

// 示例图片列表
const SAMPLE_IMAGES = [
  {
    id: 1,
    uri: 'https://picsum.photos/800/1200',
    thumbnail: 'https://picsum.photos/200/300',
  },
  {
    id: 2,
    uri: 'https://picsum.photos/1200/800',
    thumbnail: 'https://picsum.photos/300/200',
  },
  {
    id: 3,
    uri: 'https://picsum.photos/1000/1000',
    thumbnail: 'https://picsum.photos/250/250',
  },
];

function App() {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" />
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      {/* 头部 */}
      <View style={[styles.header, { paddingTop: safeAreaInsets.top + 16 }]}>
        <Text style={styles.title}>图片预览组件演示</Text>
        <Text style={styles.subtitle}>支持：双指缩放、单指拖动、双击放大</Text>
      </View>

      {/* 图片网格 */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.grid}>
        {SAMPLE_IMAGES.map(image => (
          <TouchableOpacity
            key={image.id}
            style={styles.imageCard}
            onPress={() => setSelectedImage(image.uri)}
          >
            <Image
              source={{ uri: image.thumbnail }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
            <Text style={styles.imageLabel}>点击预览图片 {image.id}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 功能说明 */}
      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>✨ 功能特性：</Text>
        <Text style={styles.instructionText}>• 双指捏合：缩放图片</Text>
        <Text style={styles.instructionText}>
          • 单指拖动：移动图片（放大后）
        </Text>
        <Text style={styles.instructionText}>• 双击：快速放大/缩小</Text>
      </View>

      {/* 全屏图片预览 */}
      {/* {selectedImage !== null ? (
        <View style={styles.fullscreenOverlay}>
          <ImagePreview
            source={{ uri: selectedImage }}
            minZoom={1}
            maxZoom={5}
          />
          <TouchableOpacity
            style={[styles.closeButton, { top: safeAreaInsets.top + 16 }]}
            onPress={() => setSelectedImage(null)}
          >
            <Text style={styles.closeButtonText}>✕ 关闭</Text>
          </TouchableOpacity>
        </View>
      ) : null} */}
      {/* 全屏图片预览模态框 */}
      <Modal
        visible={selectedImage !== null}
        transparent
        statusBarTranslucent
        onRequestClose={() => setSelectedImage(null)}
      >
        {/* 在 Modal 内部使用 GestureHandlerRootView 确保手势正常工作 */}
        <GestureHandlerRootView style={styles.modalContainer}>
          {selectedImage && (
            <ImagePreview
              source={{ uri: selectedImage }}
              minZoom={1}
              maxZoom={5}
            />
          )}
          <TouchableOpacity
            style={[styles.closeButton, { top: safeAreaInsets.top + 16 }]}
            onPress={() => setSelectedImage(null)}
          >
            <Text style={styles.closeButtonText}>✕ 关闭</Text>
          </TouchableOpacity>
        </GestureHandlerRootView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#2a2a2a',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    padding: 16,
    gap: 16,
  },
  imageCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    backgroundColor: '#3a3a3a',
  },
  imageLabel: {
    padding: 12,
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  instructions: {
    padding: 20,
    backgroundColor: '#2a2a2a',
    borderTopWidth: 1,
    borderTopColor: '#3a3a3a',
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
    zIndex: 1000,
  },
  fullscreenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
    zIndex: 1000,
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
