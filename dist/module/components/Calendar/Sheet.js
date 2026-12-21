"use strict";

import { useColors } from "../../hooks/useColors.js";
import { Modal, Pressable, Text, View, ScrollView } from "react-native";
import { NepaliCalendar } from "./index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}) {
  const c = useColors(props);
  const label = props.language === "ne" ? "बन्द गर्नुहोस्" : "Close";
  return /*#__PURE__*/_jsx(Modal, {
    visible: visible,
    transparent: true,
    animationType: "slide",
    onRequestClose: onClose,
    children: /*#__PURE__*/_jsxs(View, {
      style: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "#061D2B77"
      },
      children: [/*#__PURE__*/_jsx(Pressable, {
        accessible: false,
        style: {
          flex: 1
        },
        onPress: onClose
      }), /*#__PURE__*/_jsxs(View, {
        accessibilityViewIsModal: true,
        style: {
          maxHeight: "90%",
          backgroundColor: c.surface,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingBottom: 32
        },
        children: [/*#__PURE__*/_jsx(Pressable, {
          accessibilityRole: "button",
          onPress: onClose,
          style: {
            alignSelf: "flex-end",
            padding: 16
          },
          children: /*#__PURE__*/_jsx(Text, {
            style: {
              color: c.accent,
              fontWeight: "700"
            },
            children: label
          })
        }), /*#__PURE__*/_jsx(ScrollView, {
          children: /*#__PURE__*/_jsx(NepaliCalendar, {
            ...props,
            onDateSelect: date => {
              onDateSelect?.(date);
              onClose();
            }
          })
        })]
      })]
    })
  });
}
//# sourceMappingURL=Sheet.js.map