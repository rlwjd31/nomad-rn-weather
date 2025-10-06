import { ReactElement, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";

type WeatherLiteralType =
  | "Thunderstorm"
  | "Drizzle"
  | "Rain"
  | "Snow"
  | "Clear"
  | "Clouds";

type WeatherType = {
  weather: WeatherLiteralType;
  description: string;
  temperature: number;
  date: string;
  time: string;
};

const WEATHER_API_KEY = "0a73a48e9769725722b315bf09ddb9ab";
const weatherIconMap: Record<WeatherLiteralType, ReactElement> = {
  Thunderstorm: (
    <MaterialCommunityIcons
      name="weather-lightning-rainy"
      size={148}
      color="white"
    />
  ),
  Drizzle: (
    <MaterialCommunityIcons name="weather-pouring" size={148} color="white" />
  ),
  Rain: (
    <MaterialCommunityIcons name="weather-pouring" size={148} color="white" />
  ),
  Snow: (
    <MaterialCommunityIcons
      name="weather-snowy-heavy"
      size={148}
      color="white"
    />
  ),
  Clear: (
    <MaterialCommunityIcons name="weather-sunny" size={148} color="white" />
  ),
  Clouds: (
    <MaterialCommunityIcons name="weather-cloudy" size={148} color="white" />
  ),
} as const;
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scrollProps = Platform.select({
  ios: {
    indicatorStyle: "black" as const,
    showsHorizontalScrollIndicator: true,
  },
  android: {
    showsHorizontalScrollIndicator: false,
  },
});

export default function Index() {
  const [city, setCity] = useState<string>("");
  const [weatherDays, setWeatherDays] = useState<WeatherType[]>([]);

  const getWeather = async () => {
    let { granted } = await Location.requestForegroundPermissionsAsync();

    if (!granted) return;

    const {
      coords: { latitude, longitude },
    } = await Location.getCurrentPositionAsync({});

    const location = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });
    const { city, district, region } = location[0];
    const cityName = city || `${region} ${district}` || "위치 정보 없음";

    setCity(cityName);

    // * get weather from open weather API
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&exclude=alerts&appid=${WEATHER_API_KEY}&units=metric`
    );
    const json = await weatherResponse.json();

    setWeatherDays((prev) =>
      json.list.slice(0, 21).map((value: any) => ({
        weather: value.weather[0].main,
        description: value.weather[0].description,
        temperature: parseFloat(value.main.temp).toFixed(1),
        date: value["dt_txt"].split(" ")[0].replaceAll("-", "/").slice(5),
        time: value["dt_txt"].split(" ")[1].slice(0, 2),
      }))
    );
  };

  useEffect(() => {
    getWeather();
  }, []);

  return !city ? (
    <View
      style={{
        ...styles.container,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 60 }}>fuck </Text>
    </View>
  ) : (
    <LinearGradient
      colors={["#000000", "#1a1a1a", "#2d2d2d"]}
      style={styles.container}
    >
      <View style={styles.container}>
        <View style={styles.city}>
          <Text style={styles.cityName}>{city}</Text>
        </View>
        <View style={styles.weather}>
          {weatherDays.length === 0 ? (
            <View style={styles.loading}>
              <ActivityIndicator
                size={100}
                color="white"
                style={{ position: "relative", top: -100 }}
              />
            </View>
          ) : (
            <ScrollView
              horizontal
              pagingEnabled
              {...scrollProps}
              indicatorStyle="black"
            >
              {weatherDays.map((value, index) => (
                <View key={index} style={{ alignItems: "center" }}>
                  <Text
                    style={styles.date}
                  >{`${value.date} ${value.time}시`}</Text>
                  {weatherIconMap[value.weather]}
                  <View style={styles.day}>
                    <Text style={styles.temperature}>
                      {`${value.temperature}\u00B0C`}
                    </Text>
                    <Text style={styles.description}>{value.description}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  city: {
    flex: 0.8,
    alignItems: "center",
    justifyContent: "center",
  },
  cityName: {
    color: "white",
    fontSize: 52,
    fontWeight: "500",
  },
  weather: {
    flex: 3,
  },
  // ! ScrollView는 부모보다 커야 하므로 flex로 비율을 주는 것이 의미가 없어 flex를 지운다.
  // ! 하지만 부모가 flex가 아니므로 flex의 값을 day에 주어도 먹지 않는다.
  // ! 따라서, 휴대폰의 screensize에 따라서 day가 딱 맞아야하는데 이 때 휴대폰 사이즈를 가져올 수 있는 API인 Dimensions라는 것이 있다.
  // ! import { Dimensions } from 'react-native'
  day: {
    color: "white",
    width: SCREEN_WIDTH,
    alignItems: "center",
  },
  date: {
    color: "white",
    fontSize: 64,
    marginBottom: 48,
  },
  temperature: {
    color: "white",
    marginTop: 50,
    fontSize: 100,
  },
  description: {
    color: "white",
    fontSize: 48,
  },
  tinyText: {
    color: "white",
    fontSize: 20,
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
