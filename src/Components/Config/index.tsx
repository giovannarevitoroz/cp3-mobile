import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import {
  Button,
  Surface,
  Text,
  TextInput,
  ActivityIndicator,
  Snackbar,
} from "react-native-paper";
import { StyleSheet, ScrollView, Alert } from "react-native";
import * as Location from "expo-location";
import { reverseGeocode } from "../../api/mapbox";

const Config = () => {
  const { user, logout, updateUserProfile } = useContext(AuthContext);

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [username, setUsername] = useState(user?.username || "");
  const [address, setAddress] = useState(user?.address || "");

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const handleGetCurrentLocation = async () => {
    try {
      setLoadingLocation(true);

      // Solicita permissão de localização
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permissão Negada",
          "Precisamos de permissão para acessar sua localização."
        );
        return;
      }

      // Obtém a localização atual
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;

      // Faz a geocodificação reversa usando Mapbox
      const addressText = await reverseGeocode(latitude, longitude);
      setAddress(addressText);
      showSnackbar("Localização obtida com sucesso!");
    } catch (error) {
      console.error("Erro ao obter localização:", error);
      Alert.alert(
        "Erro",
        "Não foi possível obter sua localização. Tente novamente."
      );
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      await updateUserProfile({
        firstName,
        lastName,
        username,
        address,
      });

      showSnackbar("Dados salvos com sucesso!");
      setIsEditing(false);
    } catch (error) {
      console.error("Erro ao salvar dados:", error);
      Alert.alert("Erro", "Não foi possível salvar os dados. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFirstName(user?.firstName || "");
    setLastName(user?.lastName || "");
    setUsername(user?.username || "");
    setAddress(user?.address || "");
    setIsEditing(false);
  };

  return (
    <Surface style={styles.container}>
      <ScrollView>
        <Surface mode="flat" style={styles.content}>
          <Text variant="headlineSmall" style={styles.title}>
            Dados Pessoais
          </Text>

          <TextInput
            label="Primeiro Nome"
            value={firstName}
            onChangeText={setFirstName}
            mode="outlined"
            disabled={!isEditing}
            style={styles.input}
          />

          <TextInput
            label="Último Nome"
            value={lastName}
            onChangeText={setLastName}
            mode="outlined"
            disabled={!isEditing}
            style={styles.input}
          />

          <TextInput
            label="Nome de Usuário"
            value={username}
            onChangeText={setUsername}
            mode="outlined"
            disabled={!isEditing}
            style={styles.input}
          />

          <TextInput
            label="Email"
            value={user?.email || ""}
            mode="outlined"
            disabled
            style={styles.input}
          />

          <TextInput
            label="Endereço"
            value={address}
            onChangeText={setAddress}
            mode="outlined"
            disabled={!isEditing}
            multiline
            numberOfLines={2}
            style={styles.input}
          />

          {isEditing && (
            <Button
              mode="outlined"
              onPress={handleGetCurrentLocation}
              loading={loadingLocation}
              disabled={loadingLocation}
              style={styles.locationButton}
              icon="map-marker"
            >
              {loadingLocation
                ? "Obtendo localização..."
                : "Usar Localização Atual"}
            </Button>
          )}

          {!isEditing ? (
            <Button
              mode="contained"
              onPress={() => setIsEditing(true)}
              style={styles.button}
            >
              Editar Dados
            </Button>
          ) : (
            <Surface style={styles.buttonGroup}>
              <Button
                mode="contained"
                onPress={handleSave}
                loading={loading}
                disabled={loading}
                style={styles.saveButton}
              >
                Salvar
              </Button>
              <Button
                mode="outlined"
                onPress={handleCancel}
                disabled={loading}
                style={styles.cancelButton}
              >
                Cancelar
              </Button>
            </Surface>
          )}
        </Surface>

        <Button
          mode="contained-tonal"
          onPress={logout}
          style={styles.logoutButton}
          buttonColor="#f44336"
          textColor="#fff"
        >
          Sair da Conta
        </Button>
      </ScrollView>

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
  },
  content: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    marginBottom: 12,
  },
  locationButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  button: {
    marginTop: 16,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    gap: 10,
    backgroundColor: "transparent",
  },
  saveButton: {
    flex: 1,
  },
  cancelButton: {
    flex: 1,
  },
  logoutButton: {
    margin: 20,
    marginTop: 8,
  },
});

export default Config;
