/**
 * ImagePreview Component
 * 支持双指缩放、单指拖动的图片预览组件
 * 基于 react-native-gesture-handler 和 react-native-reanimated
 */

import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface ImagePreviewProps {
  source: { uri: string } | number;
  minZoom?: number;
  maxZoom?: number;
  onClicked?: () => void;
  onDoubleClicked?: () => void;
  onLongPressed?: () => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  source,
  minZoom = 1,
  maxZoom = 5,
  onClicked,
  onDoubleClicked,
  onLongPressed,
}) => {
  // 缩放和位置状态
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  // 双指缩放手势
  const pinchGesture = Gesture.Pinch()
    .onUpdate(event => {
      // 计算新的缩放值
      const newScale = savedScale.value * event.scale;
      // 限制缩放范围
      scale.value = Math.min(Math.max(newScale, minZoom), maxZoom);
    })
    .onEnd(() => {
      // 保存当前缩放值
      savedScale.value = scale.value;

      // 如果缩放小于最小值，弹回最小值
      if (scale.value < minZoom) {
        scale.value = withSpring(minZoom);
        savedScale.value = minZoom;
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      }
    });

  // 单指拖动手势
  const panGesture = Gesture.Pan()
    .onUpdate(event => {
      // 只有在放大时才允许拖动
      if (scale.value > minZoom) {
        translateX.value = savedTranslateX.value + event.translationX;
        translateY.value = savedTranslateY.value + event.translationY;
      }
    })
    .onEnd(() => {
      // 保存当前位置
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  // 双击缩放手势
  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > minZoom) {
        // 如果已放大，则缩小到原始大小
        scale.value = withSpring(minZoom);
        savedScale.value = minZoom;
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
      } else {
        // 如果是原始大小，则放大到2倍
        scale.value = withSpring(2);
        savedScale.value = 2;
      }
      console.log('doubleTapGesture');
      onDoubleClicked?.();
    });

  // 点击手势
  const tapGesture = Gesture.Tap().onEnd(() => {
    console.log('tapGesture');
    onClicked?.();
  });

  // 长按手势
  const longPressGesture = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      console.log('longPressGesture');
      onLongPressed?.();
    });

  const exclusiveGestures = Gesture.Exclusive(
    doubleTapGesture,
    tapGesture,
  );

  // 组合手势：支持同时缩放和拖动
  const composedGesture = Gesture.Simultaneous(
    pinchGesture,
    panGesture,
    longPressGesture,
    exclusiveGestures,
  );

  // 动画样式
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View style={[styles.container]}>
        <Animated.Image
          source={source}
          style={[styles.image, animatedStyle]}
          resizeMode="contain"
        />
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
});
