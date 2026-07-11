import React from "react";
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  StatusBar as RNStatusBar,
  Platform,
  ImageBackground
} from "react-native";
import { 
  ArrowLeft, 
  Bell, 
  Home, 
  Dumbbell, 
  Calendar, 
  BarChart3, 
  User 
} from "lucide-react-native";
import { NavBtn } from "./components/exercises"; 

const HERO_IMG = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80";

// --- Interfaces ---

interface PhoneShellProps {
  children: React.ReactNode;
}

// --- Componentes ---

function Hero() {
  return (
    <View style={styles.heroContainer}>
      <Image
        source={{ uri: HERO_IMG }}
        style={[styles.heroImage, { opacity: 0.7 }]}
        resizeMode="cover"
      />
      {/* Overlay de Gradiente Simulado */}
      <View style={styles.heroOverlay} />

      {/* Header Buttons */}
      <View style={styles.headerButtons}>
        <TouchableOpacity 
          testID="back-btn" 
          className="w-9 h-9 rounded-full bg-black/50 border border-white/10 items-center justify-center"
        >
          <ArrowLeft size={17} color="white" />
        </TouchableOpacity>

        <TouchableOpacity 
          testID="notif-btn" 
          className="relative w-9 h-9 rounded-full bg-black/50 border border-white/10 items-center justify-center"
        >
          <Bell size={17} color="white" />
          <View className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#1E56FF] border-2 border-black" />
        </TouchableOpacity>
      </View>

      {/* Hero Text */}
      <View style={styles.heroTextContainer}>
        <Text className="text-white/70 text-xs font-medium">Segunda-feira, bora treinar</Text>
        <Text className="text-white font-extrabold text-2xl leading-tight">
          Exercícios <Text className="text-[#4D7FFF]">FitLife</Text>
        </Text>
      </View>
    </View>
  );
}

function BottomNav() {
  return (
    <View style={styles.bottomNav}>
      <NavBtn icon={Home} label="Início" />
      <NavBtn icon={Dumbbell} label="Exercícios" active />
      <NavBtn icon={Calendar} label="Plano" />
      <NavBtn icon={BarChart3} label="Progresso" />
      <NavBtn icon={User} label="Perfil" />
    </View>
  );
}

export default function PhoneShell({ children }: PhoneShellProps) {
  return (
    <View style={styles.shellContainer}>
      {/* Configura a barra de status do celular (hora, bateria, etc) */}
      <RNStatusBar barStyle="light-content" backgroundColor="black" />
      
      {/* Scroll principal do App */}
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]} // Opcional: mantém o header fixo se desejar
      >
        <Hero />
        <View style={styles.content}>
          {children}
        </View>
        {/* Espaçamento extra no fim para não cobrir o conteúdo com a Nav */}
        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  shellContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  heroContainer: {
    height: 220,
    position: "relative",
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)", // Simula o gradiente
  },
  headerButtons: {
    position: "absolute",
    top: Platform.OS === "ios" ? 50 : 20, // Ajuste para o "Notch"
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  heroTextContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === "ios" ? 90 : 70, // Mais alto no iOS por causa da barra home
    backgroundColor: "rgba(0,0,0,0.95)",
    borderTopWidth: 1,
    borderTopColor: "#18181b",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: Platform.OS === "ios" ? 20 : 0,
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
    paddingTop: 10,
  }
});