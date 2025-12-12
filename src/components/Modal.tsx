import {
  View,
  ModalProps,
  Pressable,
  TouchableWithoutFeedback,
  Modal as RNModal,
} from "react-native";
import React from "react";

type modalProps = ModalProps & {
  isOpen: boolean;
  onClose: () => void;
};

export default function Modal({
  isOpen,
  onClose,
  children,
  ...rest
}: modalProps) {
  return (
    <RNModal
      visible={isOpen}
      transparent
      animationType="fade"
      statusBarTranslucent
      {...rest}
    >
      <Pressable onPress={onClose} className="flex-1  bg-zinc-900/40">
        <TouchableWithoutFeedback>
          <View>{children}</View>
        </TouchableWithoutFeedback>
      </Pressable>
    </RNModal>
  );
}
