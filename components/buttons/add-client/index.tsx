import { sen } from "@/assets/fonts/custom-font";
import { colors } from "@/constants/Colors";
import { spacing } from "@/constants/Spacing";
import { typo } from "@/constants/Typography";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function AddClient() {
  const handlePress = () => {
    router.push("/screens/register-client");
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <Text style={styles.text}>Novo</Text>
      <FontAwesome6 name="plus" size={20} color="white" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 40,
    width: 120,
    borderRadius: spacing.radius,
    backgroundColor: colors.accentColors.main,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.innerPadding,
  },

  text: {
    fontFamily: sen.bold,
    fontSize: typo.h3,
    color: "white",
  },
});
