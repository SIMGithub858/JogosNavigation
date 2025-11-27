import React, {useState, useEffect, useRef} from 'react';
import {View,Text, Button, Image, TouchableOpacity, Animated} from "react-native";
import { useNavigation } from '@react-navigation/native';
import Styles from './css/styles';
import Jogos from './Jogos';



const Explorar=()=>{
        const navi = useNavigation();
        const [texto, setTexto] = useState(false);
        const timerRef = useRef(null);
        const animacao = useRef(new Animated.Value(0)).current;

        
        useEffect(() => {
                return () => clearTimeout(timerRef.current);
        }, []);


        const [escolhido, setEscolhido] = useState(null);

        function descobreJogo(){
            const aleatorio = Math.floor(Math.random() * Jogos.length);
            setEscolhido(Jogos[aleatorio]);

            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }

            setTexto(false);
            animacao.setValue(0);
            timerRef.current = setTimeout(() => {
                setTexto(true);
            Animated.timing(animacao, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }).start();
            }, 1000);
        }

    return(
        <View style={Styles.body}>
            <Text style={Styles.title}> Descobrir jogos </Text>

            <Button 
                title='Descobrir'
                onPress={descobreJogo}
                color={"#494949ff"}
            />
            
            {escolhido ? (
                <View>
                    <Text style={Styles.title}>O jogo sorteado foi: </Text>
                    {texto && (
                       <Animated.View style={{ opacity: animacao }}>
                            <TouchableOpacity onPress={()=>{navi.navigate("Detalhes", { id:escolhido.id})}}>
                                <Image 
                                    source={escolhido.imagem} 
                                    style={Styles.image} 
                                />
                            </TouchableOpacity>
                            
                            <Text style={Styles.title}>{escolhido.nome}</Text>
                        </Animated.View>
                    )}
                    
                </View>
            ) : (null)}
           
        </View>
    
    )
}

export default Explorar;