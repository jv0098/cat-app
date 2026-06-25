import { View, Text, StyleSheet, ActivityIndicator, Image } from "react-native"
import { buscarCat } from "../services/catService"
import { Button } from "../components/button/button"
import { useState } from "react";

export default function Home() {

    const[imageUrl, setImageUrl] = useState('');
    const[carregando, setCarregando] = useState(false);
    const[erro, setErro] = useState('');

    async function aoClicarButton() {
        setCarregando(true);
        setErro('');
        setImageUrl('');

        try {
            const resposta = await buscarCat();
            setImageUrl(resposta)
        } catch (e) {
            setErro('Nao foi possivel tente novamente');
        } finally {
            setCarregando(false);
        }
    }


    return(
        <View style={style.container}>
            <Text style={style.title}>Ver gatinho fofinho</Text>
            <Button title="ver Cat" onPress={aoClicarButton}/>

            {carregando && <ActivityIndicator size="large"  color="red"/>}
            {erro !== '' && <Text>{erro}</Text>}
            {imageUrl !== '' && (
                <Image
                source={{uri: imageUrl}}
                style={style.imagem}
                resizeMode="cover"
                />
            )}
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        padding: 28,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D8BFD8'
    },
    title:{
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',

    },
    imagem:{
        width: 300,
        height: 300,
        borderRadius: 16,
        padding: 24,
        marginTop: 16
    }
})