import { useContext, useState } from "react";
import { StyleSheet } from "react-native";
import { AuthContext } from "../../Context/AuthContext";
import { Button, Surface, TextInput, Snackbar, Text } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStack } from "../../types/navigation";

const Login = ({ navigation }: NativeStackScreenProps<AuthStack>) => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const showMessage = (msg: string) => {
    setSnackbarMessage(msg);
    setSnackbarVisible(true);
  };

  const onLogin = async () => {
    const emailTrim = email.trim();
    if (!emailTrim || !password) {
      showMessage("Informe e-mail e senha");
      return;
    }
    try {
      setLoading(true);
      await login(emailTrim, password);
    } catch (e: any) {
      const code = e?.code || "erro-desconhecido";
      let msg = "Não foi possível entrar.";
      if (code === "auth/invalid-credential" || code === "auth/wrong-password")
        msg = "E-mail ou senha incorretos.";
      if (code === "auth/invalid-email") msg = "E-mail inválido.";
      if (code === "auth/user-disabled") msg = "Usuário desabilitado.";
      if (code === "auth/user-not-found") msg = "Usuário não encontrado.";
      showMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Surface style={styles.container}>
      <Text variant="titleLarge" style={{ marginBottom: 12 }}>
        Entrar
      </Text>
      <TextInput
        label="E-mail"
        placeholder="seuemail@exemplo.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        mode="outlined"
      />
      <TextInput
        label="Senha"
        placeholder="Sua senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
      />
      <Button
        mode="contained"
        onPress={onLogin}
        loading={loading}
        disabled={loading}
      >
        Login
      </Button>
      <Button onPress={() => navigation.navigate("NewUser")}>
        Não tem conta? Clique aqui
      </Button>
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    gap: 10,
    justifyContent: "center",
  },
});

export default Login;
