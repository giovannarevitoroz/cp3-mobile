import { useContext, useState } from "react";
import { Alert, StyleSheet } from "react-native";
import { AuthContext } from "../../Context/AuthContext";
import {
  Button,
  Surface,
  TextInput,
  Snackbar,
  ActivityIndicator,
  Text,
} from "react-native-paper";

const NewUser = () => {
  const { createAccount } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const showMessage = (msg: string) => {
    setSnackbarMessage(msg);
    setSnackbarVisible(true);
  };

  const onCreate = async () => {
    const emailTrim = email.trim();
    if (!emailTrim || !password) {
      showMessage("Informe e-mail e senha");
      return;
    }
    if (password.length < 6) {
      showMessage("A senha deve ter no mínimo 6 caracteres");
      return;
    }
    try {
      setLoading(true);
      await createAccount(emailTrim, password);
      showMessage("Conta criada com sucesso! Faça login.");
    } catch (e: any) {
      const code = e?.code || "erro-desconhecido";
      let msg = "Não foi possível criar a conta.";
      if (code === "auth/email-already-in-use") msg = "E-mail já está em uso.";
      if (code === "auth/invalid-email") msg = "E-mail inválido.";
      if (code === "auth/operation-not-allowed")
        msg = "Método de login não habilitado no Firebase (Email/Senha).";
      if (code === "auth/weak-password") msg = "Senha muito fraca.";
      showMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Surface style={styles.container}>
      <Text variant="titleLarge" style={{ marginBottom: 12 }}>
        Criar conta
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
        onPress={onCreate}
        loading={loading}
        disabled={loading}
      >
        Criar conta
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

export default NewUser;
