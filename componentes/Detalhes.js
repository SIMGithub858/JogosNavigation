import React from 'react';
import {View,Text, Button, Image} from "react-native";
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Styles from './css/styles';
import Jogos from './Jogos'

const Detalhes = ({route})=>{
    const navi = useNavigation();
    const {id} = route.params;
    
    const jogo = Jogos.find(j => j.id === id);
    return(
        <View style={Styles.body}>
            <Text style={Styles.title}>Detalhes do Jogo</Text>
            <Image source={jogo.imagem} style={{width:200, height:200, resizeMode:"contain"} } />
            <Text style={Styles.title}>Título: {jogo.nome}</Text>
            <Text style={Styles.texto}>Preço: {jogo.preco}</Text>
            <Text style={Styles.texto}>Data de Lançamento: {jogo.datalanc}</Text>
            <Text style={Styles.texto}>Descrição: {jogo.descricao}</Text>
            <Button title="Voltar" onPress={()=>{navi.goBack()}} color={"#494949ff"}/>
        </View>
    );
}

export default Detalhes;