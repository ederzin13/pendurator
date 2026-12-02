import { sen } from "@/assets/fonts/custom-font";
import BackButton from "@/components/buttons/back-button";
import Button from "@/components/buttons/button";
import FormInput from "@/components/login-screen/login/form-input";
import FullScreen from "@/components/screen-wrappers/full-screen";
import { colors } from "@/constants/Colors";
import { spacing } from "@/constants/Spacing";
import { typo } from "@/constants/Typography";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, Stack } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function index() {
  const handleCancel = () => {
    router.back();
  };

  return (
    <FullScreen>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.title}>Novo cliente</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.subTitle}>Dados do cliente</Text>
          <Text style={styles.description}>
            Preencha os dados abaixo para cadastrar um novo caloteiro!
          </Text>
        </View>

        <View>
          <FormInput
            label="Nome completo"
            value=""
            icon={
              <MaterialIcons
                name="person-outline"
                size={typo.h3}
                color={colors.light.placeholder}
              />
            }
            full
          />

          <FormInput
            label="Telefone"
            value=""
            icon={
              <Feather
                name="phone"
                size={typo.h3}
                color={colors.light.placeholder}
              />
            }
            full
          />

          <FormInput
            label="Endereço"
            value=""
            icon={
              <Feather
                name="map-pin"
                size={typo.h3}
                color={colors.light.placeholder}
              />
            }
            full
          />

          <FormInput
            label="Observações"
            value=""
            icon={
              <MaterialCommunityIcons
                name="notebook-edit-outline"
                size={typo.h3}
                color={colors.light.placeholder}
              />
            }
            full
            height={100}
            multiline
          />
        </View>

        <View style={styles.footer}>
          <Button label="Cadastrar cliente" />
          <TouchableOpacity onPress={handleCancel}>
            <Text style={styles.cancel}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </FullScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
    padding: spacing.innerPadding,
    gap: spacing.gap,
  },

  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },

  titleContainer: {
    gap: spacing.gap,
    marginTop: spacing.margin,
  },

  title: {
    fontFamily: sen.bold,
    fontSize: typo.h2,
  },

  subTitle: {
    fontFamily: sen.bold,
    fontSize: typo.h3,
  },

  description: {
    fontFamily: sen.regular,
  },

  footer: {
    alignItems: "center",
  },

  cancel: {
    fontFamily: sen.regular,
    fontSize: typo.s,
  },
});
