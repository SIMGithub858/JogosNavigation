// react e navegação
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Feather, Ionicons } from '@expo/vector-icons';

// componentes próprios
import PaginaInicial from './componentes/Home';
import Detalhes from './componentes/Detalhes';
import Buscar from './componentes/Buscar';
import Explorar from './componentes/Explorar';
import Devs from './componentes/Desenvolvedores';

// Usando Stack e Tab
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

//Navegação da Home (Stack)
const Home = () => {

  return (

    <Stack.Navigator>

      <Stack.Screen name="Home" component={PaginaInicial} options={{headerShown: false,}}/>
      <Stack.Screen name="Detalhes" component={Detalhes} options={{ title: 'Detalhes do Jogo',headerShown: false }} />

    </Stack.Navigator>
    
  );

}

//Navegação da Busca (Stack)
const Busca = () => {

  return (

    <Stack.Navigator>

        <Stack.Screen name='Buscar' component={Buscar} options={{headerShown: false,}}/>        
        <Stack.Screen name="Detalhes" component={Detalhes} options={{ title: 'Detalhes do Jogo',headerShown: false}} />

      </Stack.Navigator>

  );

}

//Navegação do Explorador (Stack)
const Explora = () => {

  return (

    <Stack.Navigator>

        <Stack.Screen name='Explorar' component={Explorar} options={{headerShown: false,}}/>        
        <Stack.Screen name="Detalhes" component={Detalhes} options={{ title: 'Detalhes do Jogo', headerShown: false}} />

    </Stack.Navigator>

  );
}

const Tabs = () => {
  return (
    
        <Tab.Navigator initialRouteName="Home" screenOptions={{
          }}>

          <Tab.Screen 
            name='Home' 
            component={Home} 
            options={{ 
              headerShown: false,
              tabBarIcon : ({ focused, color, size }) => {          
                return <Ionicons name="home" size={size} color={color} />;
              },
            }} 
          />

          <Tab.Screen 
            name='Busca' 
            component={Busca} 
            options={{ 
              headerShown: false,
              tabBarIcon : ({ focused, color, size }) => {              
                return <Ionicons name="search" size={size} color={color} />;
              },
            }}
          />     

          <Tab.Screen 
            name='Explorar' 
            component={Explora} 
            options={{ 
              headerShown: false,
              tabBarIcon : ({ focused, color, size }) => {
                return <Ionicons name="compass" size={size} color={color} />;
              },
            }}
          />  

          <Tab.Screen 
            name='Desenvolvedores' 
            component={Devs} 
            options={{ 
              headerShown: false,
              tabBarIcon : ({ focused, color, size }) => {
                return <Feather name="users" size={size} color={color} />;
              },
            }}
          />  

        </Tab.Navigator>   


  );
}
//Tema escuro
const temaEscuro = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#252525ff',
    text: '#ffffff',
    drawerActiveTintColor: '#bb86fc',
    drawerInactiveTintColor: '#fff',
  },
}

//Navegações Tab
export default function App() {

  return (

    <NavigationContainer theme={temaEscuro} >    
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: '#bb86fc',
          drawerInactiveTintColor: '#fff',
          drawerStyle: {
            backgroundColor: '#1e1e1e',
          },
          headerStyle: {
            backgroundColor: '#252525',
          },
          headerTintColor: '#fff',
        }}
      >
        <Drawer.Screen name="Início" component={Tabs} />
        <Drawer.Screen name="Desenvolvedores" component={Devs}/>
      </Drawer.Navigator>
    </NavigationContainer>

  );

}

