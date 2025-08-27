import { Stack } from "expo-router";
import { StyleSheet, Text } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {},
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerStyle: {
            backgroundColor: "#2172f3ff",
        },
          headerShadowVisible: false,
          headerTitle : () => (
            <Text style={styles.titleText}>Todo List</Text>
          )
          
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
    titleText : {
        fontSize: 40,
        marginTop: 10,
        padding: 20,
        fontWeight: 500,
        color: "white",
        textAlign: "center"
    }
})