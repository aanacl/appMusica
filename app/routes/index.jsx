import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';

// Import das telas
import Login from '../pages/login';
import Cadastro from '../pages/cadastro';
import Home from '../pages/home';
import Favoritos from '../pages/favoritos';
import TocandoMusica from '../pages/tocandoMusica';

// Import dos navegadores
const Stack = createStackNavigator();
const Tabs = createBottomTabNavigator();
const Draw = createDrawerNavigator();

function AbasInferiores() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: '#1DB954',
        tabBarInactiveTintColor: '#777',
        tabBarIcon: ({ color, size, focused }) => {
          let nomeIcone = 'home-outline';

          if (route.name === 'Home') {
            nomeIcone = focused ? 'musical-notes' : 'musical-notes-outline';
          }

          if (route.name === 'Favoritos') {
            nomeIcone = focused ? 'heart' : 'heart-outline';
          }

          return (
            <Ionicons
              name={nomeIcone}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="Home" component={Home} />
      <Tabs.Screen name="Favoritos" component={Favoritos} />
    </Tabs.Navigator>
  );
}

function MenuSuperior() {
  return (
    <Draw.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        drawerActiveTintColor: '#1DB954',
        drawerInactiveTintColor: '#777',
        drawerIcon: ({ color, size, focused }) => {
          let nomeIcone = 'menu-outline';

          if (route.name === 'Início') {
            nomeIcone = focused ? 'musical-notes' : 'musical-notes-outline';
          }

          if (route.name === 'Home') {
            nomeIcone = focused ? 'home' : 'home-outline';
          }

          if (route.name === 'Favoritos') {
            nomeIcone = focused ? 'heart' : 'heart-outline';
          }

          return (
            <Ionicons
              name={nomeIcone}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Draw.Screen name="Início" component={AbasInferiores} />
      <Draw.Screen name="Home" component={Home} />
      <Draw.Screen name="Favoritos" component={Favoritos} />
    </Draw.Navigator>
  );
}

export default function Rotas() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Cadastro"
        component={Cadastro}
        options={{ title: 'Cadastro de Usuário' }}
      />

      <Stack.Screen
        name="Principal"
        component={MenuSuperior}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="TocandoMusica"
        component={TocandoMusica}
        options={{ title: 'Tocando Agora' }}
      />
    </Stack.Navigator>
  );
}