import React from 'react';
import {View,Text, Button, Image, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Styles from './css/styles';
import Jogos from './Jogos';
const PaginaInicial=()=>{
    
    const navi = useNavigation();
    return(
       <ScrollView style={Styles.body}>
        
            <Text style={Styles.title}>Explorador de Jogos</Text>
            <Text style={Styles.texto} >Esse é um site destinado a mostrar diversos jogos, juntamente com seus detalhes</Text>

            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:1})}}>
                <Image 
                    source={require('./imagens/img01.jpeg')} 
                    style={Styles.image} 
                />
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:2})}}>

                <Image 
                    source={require('./imagens/img02.jpeg')} 
                    style={Styles.image} 
                />

            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:3})}}>

                <Image 
                    source={require('./imagens/img03.jpeg')} 
                    style={Styles.image} 
                />

            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:4})}}>

                <Image 
                    source={require('./imagens/img04.jpeg')} 
                    style={Styles.image} 
                />

            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:5})}}>

                <Image 
                    source={require('./imagens/img05.jpeg')} 
                    style={Styles.image} 
                />

            </TouchableOpacity>

        </ScrollView>
        
    )
}

export default PaginaInicial;