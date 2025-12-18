import { View, Text, LayoutChangeEvent, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import { TabButtonType } from "../types/ui";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type TabButtonProps = {
  buttons: TabButtonType[];
  selectedTab: number;
  setSelectedTab: (index: number) => void;
  resetForm: () => void;
};

export default function TabsButton({
  buttons,
  selectedTab,
  setSelectedTab,
  resetForm,
}: TabButtonProps) {
  const [dimesions, setDimension] = useState({ height: 20, width: 100 });
  const activeIndex = useSharedValue(selectedTab);

  const buttonWidth = dimesions.width / buttons.length;
  const tabPositionX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: withTiming(activeIndex.value * buttonWidth) }],
    };
  });

  useEffect(() => {
    activeIndex.value = selectedTab;
  }, [selectedTab]);

  const onTabbarLayout = (e: LayoutChangeEvent) => {
    setDimension({
      height: e.nativeEvent.layout.height,
      width: e.nativeEvent.layout.width,
    });
  };

  const handlePress = (index: number) => {
    setSelectedTab(index);
  };

  const onTabPress = (index: number) => {
    setSelectedTab(index);
    resetForm();
  };

  return (
    <View className="justify-center rounded-full bg-primary-bgmain">
      <Animated.View
        className={"rounded-full absolute bg-primary-main "}
        style={[
          animatedStyle,
          {
            marginHorizontal: 5,
            height: dimesions.height - 10,
            width: buttonWidth - 10,
          },
        ]}
      />
      <View className="flex-row" onLayout={onTabbarLayout}>
        {buttons.map((button, index) => {
          const color = selectedTab !== index ? "#603678" : "#f4f4f4";
          return (
            <Pressable
              key={index}
              className="flex-1 py-5"
              onPress={() => onTabPress(index)}
            >
              <Text
                style={{ color: color }}
                className={` self-center font-medium text-lg`}
              >
                {button.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
