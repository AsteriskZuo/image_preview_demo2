#!/bin/bash

# Android 真机运行脚本
# 用法: ./run-device.sh

echo "🔍 检查连接的设备..."
echo ""

# 检查是否有设备连接
DEVICE_COUNT=$(adb devices | grep -c "device$")

if [ "$DEVICE_COUNT" -eq 0 ]; then
    echo "❌ 没有检测到已连接的设备！"
    echo ""
    echo "请确保："
    echo "1. 手机已通过 USB 连接到电脑"
    echo "2. 手机已启用 USB 调试"
    echo "3. 手机上已点击'允许 USB 调试'"
    echo ""
    echo "当前设备列表："
    adb devices
    exit 1
fi

echo "✅ 检测到 $DEVICE_COUNT 个设备"
echo ""
adb devices
echo ""

if [ "$DEVICE_COUNT" -gt 1 ]; then
    echo "⚠️  检测到多个设备，将使用第一个设备"
    echo "如需指定设备，请使用: react-native run-android --deviceId=设备ID"
    echo ""
fi

echo "🧹 清理旧的构建..."
cd android && ./gradlew clean && cd ..

echo ""
echo "🚀 开始在真机上运行..."
echo "⏳ 这可能需要几分钟时间，请耐心等待..."
echo ""

# 运行应用
yarn android

echo ""
echo "✅ 完成！应用应该已经在你的手机上启动了。"
echo ""
echo "📱 测试手势功能："
echo "  1. 点击任意图片缩略图"
echo "  2. 双指缩放图片"
echo "  3. 放大后拖动图片"
echo "  4. 双击图片放大/缩小"

