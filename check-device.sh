#!/bin/bash

# 检查 Android 设备连接状态
# 用法: ./check-device.sh

echo "📱 Android 设备连接检查工具"
echo "================================"
echo ""

# 检查 adb 是否可用
if ! command -v adb &> /dev/null; then
    echo "❌ 未找到 adb 命令"
    echo ""
    echo "请确保已安装 Android SDK 并配置了环境变量："
    echo "  export ANDROID_HOME=\$HOME/Library/Android/sdk"
    echo "  export PATH=\$PATH:\$ANDROID_HOME/platform-tools"
    echo ""
    exit 1
fi

echo "✅ adb 已安装"
echo ""

# 检查设备连接
echo "🔍 正在扫描设备..."
echo ""

ADB_OUTPUT=$(adb devices)
echo "$ADB_OUTPUT"
echo ""

# 统计设备数量
DEVICE_COUNT=$(echo "$ADB_OUTPUT" | grep -c "device$")
UNAUTHORIZED_COUNT=$(echo "$ADB_OUTPUT" | grep -c "unauthorized")
OFFLINE_COUNT=$(echo "$ADB_OUTPUT" | grep -c "offline")

echo "================================"
echo "设备状态统计："
echo "  ✅ 已连接并授权: $DEVICE_COUNT"
echo "  ⚠️  未授权: $UNAUTHORIZED_COUNT"
echo "  ⚠️  离线: $OFFLINE_COUNT"
echo "================================"
echo ""

if [ "$DEVICE_COUNT" -eq 0 ]; then
    echo "❌ 没有可用的设备！"
    echo ""
    echo "故障排查："
    echo "  1. 确认手机已通过 USB 连接"
    echo "  2. 确认手机已启用 USB 调试"
    echo "  3. 检查手机上是否有'允许 USB 调试'弹窗"
    echo "  4. 尝试重新插拔 USB 线"
    echo "  5. 尝试运行: adb kill-server && adb start-server"
    echo ""
elif [ "$DEVICE_COUNT" -eq 1 ]; then
    echo "✅ 检测到 1 个可用设备，可以直接运行："
    echo "   ./run-device.sh"
    echo "   或"
    echo "   yarn android"
    echo ""
else
    echo "⚠️  检测到 $DEVICE_COUNT 个设备"
    echo ""
    echo "如需指定设备运行，使用："
    echo "   react-native run-android --deviceId=设备ID"
    echo ""
fi

if [ "$UNAUTHORIZED_COUNT" -gt 0 ]; then
    echo "⚠️  有设备未授权！"
    echo "   请检查手机上的'允许 USB 调试'弹窗"
    echo "   如果没有弹窗，尝试："
    echo "   adb kill-server && adb start-server"
    echo ""
fi

if [ "$OFFLINE_COUNT" -gt 0 ]; then
    echo "⚠️  有设备离线！"
    echo "   尝试重新插拔 USB 线"
    echo "   或运行: adb kill-server && adb start-server"
    echo ""
fi

