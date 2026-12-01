import { sen } from "@/assets/fonts/custom-font";
import { colors } from "@/constants/Colors";
import { spacing } from "@/constants/Spacing";
import { typo } from "@/constants/Typography";
import React, { ComponentType, ReactElement } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from "react-native";

type IconProps = {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

type FormInputProps = {
  label: string;
  placeholder?: string;
  error?: boolean;
  value: string;
  keyboardType?: "number-pad" | "email-address" | "default";
  isPassword?: boolean;
  icon?: ComponentType<IconProps> | ReactElement<IconProps>;
  full?: boolean;
  height?: number;
  multiline?: boolean;
  onChangeText?: (text: string) => void;
};

export default function FormInput({
  label,
  placeholder,
  error,
  value,
  keyboardType = "default",
  isPassword,
  icon,
  full = false,
  height,
  multiline = false,
  onChangeText,
}: FormInputProps) {
  return (
    <View style={[styles.container, full && styles.containerFull]}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.input,
          full && styles.inputFull,
          height !== undefined && { height },
          multiline && styles.inputMultiline,
        ]}
      >
        {icon &&
          (React.isValidElement(icon)
            ? React.cloneElement(icon, {
                size: typo.h3,
                color: colors.light.placeholder,
              })
            : React.createElement(icon, {
                name: isPassword ? "lock" : "at",
                size: typo.h3,
                color: colors.light.placeholder,
              }))}

        <TextInput
          style={[styles.textInput, multiline && styles.textInputMultiline]}
          placeholder={placeholder}
          placeholderTextColor={colors.light.placeholder}
          onChangeText={onChangeText}
          value={value}
          keyboardType={keyboardType}
          secureTextEntry={isPassword}
          autoCapitalize="none"
          autoCorrect={false}
          multiline={multiline}
          textAlignVertical={multiline ? "top" : "center"}
        />

        {error && <Text style={styles.error}>This field is mandatory!</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },

  containerFull: {
    width: "100%",
  },

  input: {
    flexDirection: "row",
    alignItems: "center",
    height: 45,
    width: 250,
    borderWidth: 1,
    borderColor: colors.light.placeholder,
    backgroundColor: colors.light.background,
    borderRadius: 13,
    marginBottom: 10,
    paddingLeft: 10,
    gap: spacing.gap,
  },

  inputFull: {
    width: "100%",
  },

  inputMultiline: {
    alignItems: "flex-start",
    paddingTop: 12,
  },

  textInput: {
    flex: 1,
    height: "100%",
  },

  textInputMultiline: {
    paddingTop: 0,
  },

  label: {
    fontSize: typo.s,
    fontFamily: sen.regular,
    color: colors.light.text,
  },

  error: {
    fontSize: typo.s,
    fontFamily: sen.regular,
    color: "#530a0a",
  },
});
