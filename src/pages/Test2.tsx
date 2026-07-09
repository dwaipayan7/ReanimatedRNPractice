import { Button, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuth } from '../components/AuthProvider'


interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}


const ProductCard = ({ productName, price }: { productName: string, price: number }) => {

    const [quantity, setQuantity] = useState<number>(0)

    return (
        <View style={styles.card}>
            <Text style={styles.text}>Item: {productName}</Text>
            <Text style={styles.text}>Price: ${price}</Text>
            <Text style={styles.quantityText}>Quantity Ordered: {quantity}</Text>
            <Button title='Press Me' onPress={() => setQuantity(prev => prev + 1)} />
        </View>
    )
}

const Test2 = () => {
    const { login, logout, user } = useAuth()


    const [dataState, setDataState] = useState<Post[]>([])

    useEffect(() => {
        const fetchResponse = async () => {
            try {

                const response = await axios.get<Post[]>(`https://jsonplaceholder.typicode.com/posts`)
                setDataState(response.data)
            } catch (error) {
                console.log("API Error: ", error);
            }
        }

        fetchResponse()
    }, [])

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={dataState}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard productName={item.title} price={item.userId} />
                )}
            />
        </SafeAreaView>
    )
}

export default Test2

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        flex: 1
    },
    card: {
        padding: 20,
        backgroundColor: 'white',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#eaeaea'
    },
    text: {
        fontSize: 14,
        color: '#333'
    },
    quantityText: {
        fontSize: 14,
        fontWeight: 'bold',
        marginVertical: 5
    }
})