import React from 'react';
import {View,Text, Button, Image} from "react-native";
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Styles from './css/styles';

const Devs = ()=>{
    const navi = useNavigation();
    return(
        <View style={Styles.body}>
            <Text style={Styles.titledev}>Desenvolvedores do Projeto</Text>
            <Text style={Styles.title}>Théo Souza Santos</Text>
            <Text style={Styles.title}>Bruno Procópio de Azevedo</Text>
            <Button title="Voltar" onPress={()=>{navi.goBack()}} color={"#494949ff"}/>
        </View>
    );
}

export default Devs;