import React, {useState} from 'react';
import {View, TextInput, Text, Button, Image, TouchableOpacity, StyleSheet} from "react-native";
import { useNavigation } from '@react-navigation/native';
import Styles from './css/styles';
import Jogos from './Jogos';


const Buscar = () => {

    const navi = useNavigation();

    
    let [busca, setBusca] = useState("");
    let [achou, setAchou] = useState(null);
    let [imagem, setImagem] = useState(null);

    function buscarJogo(text){

        setBusca(text);

        const minuscula = text.toLowerCase();

         if (minuscula.trim() === '') {
            setAchou(null);
            setImagem(null);
            return;
        }

        const encontrou = Jogos.find(jogo => jogo.nome.toLowerCase().includes(minuscula));

        if (encontrou) {
            setAchou(encontrou.id);
            setImagem(encontrou.imagem);        
        }else{
            setAchou(null);
            setImagem(null);  
        }
    
    }

    function irdetalhes(){
        if(achou !== null){
            navi.navigate("Detalhes", { id:achou});
        }
        else{
            alert("Erro ao navegar");
        }
    }
    
    return(
        <View style={Styles.body}>          
            <Text style={Styles.title}>Busca de jogos</Text>

            <TextInput 
                placeholder="Digite o nome do produto" 
                placeholderTextColor = "#999"
                onChangeText={buscarJogo} 
                value={busca}
                style={Styles.input}
            />

            {imagem ? (
                <TouchableOpacity onPress={irdetalhes}>

                    <Image 
                        source={imagem} 
                        style={Styles.image} 
                    />

                </TouchableOpacity>) 
                :
                (
                    <Text style={Styles.texto}>Nenhum jogo encontrado</Text>
                )
            }
            
        </View>
    )
}


export default Buscar;