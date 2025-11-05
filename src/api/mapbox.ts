import axios from "axios";

const MAPBOX_API_KEY = process.env.EXPO_PUBLIC_MAPBOX_KEY;

export interface ReverseGeocodeResponse {
  features: Array<{
    place_name: string;
    place_type: string[];
    properties: any;
    text: string;
    context?: Array<{
      id: string;
      text: string;
    }>;
  }>;
}

/**
 * Obtém o endereço a partir de coordenadas de latitude e longitude
 * usando a API de Reverse Geocoding do Mapbox
 */
export const reverseGeocode = async (
  latitude: number,
  longitude: number
): Promise<string> => {
  try {
    const response = await axios.get<ReverseGeocodeResponse>(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json`,
      {
        params: {
          access_token: MAPBOX_API_KEY,
          types: "address,place",
          limit: 1,
        },
      }
    );

    if (response.data.features && response.data.features.length > 0) {
      return response.data.features[0].place_name;
    }

    throw new Error("Nenhum endereço encontrado");
  } catch (error) {
    console.error("Erro ao buscar endereço:", error);
    throw new Error("Não foi possível obter o endereço");
  }
};
