import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  // MAIN SCREEN
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  // TITLES
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#4F46E5", // modern indigo
    marginBottom: 25,
    letterSpacing: 0.5
  },

  text: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 10
  },

  // BUTTONS
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  },

  // INPUTS
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    width: "100%"
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
    width: "100%"
  },

  icon: {
    fontSize: 20,
    marginRight: 8,
    color: "#6B7280"
  },

  // ROW
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20
  },

  // PROFILE IMAGE
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: "#6366F1"
  },

  // CARD (MODERN GLASS STYLE FEEL)
  card: {
    width: "92%",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginVertical: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4
  },

  label: {
    fontSize: 13,
    marginTop: 10,
    color: "#6B7280",
    fontWeight: "600"
  },

  liveTitle: {
    marginTop: 14,
    fontWeight: "700",
    color: "#111827",
    fontSize: 15
  },

  liveText: {
    marginTop: 5,
    color: "#374151",
    fontSize: 14
  }

});