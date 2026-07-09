import React, { memo, useCallback, useMemo, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    TextInput,
    StyleSheet,
} from "react-native";


interface Items {
    id: string;
    name: string;
    price: number;
    image: string
}

const PRODUCTS = Array.from({ length: 5000 }, (_, i) => ({
    id: i.toString(),
    name: `iPhone ${i}`,
    price: Math.floor(Math.random() * 100000),
    image: "https://picsum.photos/200",
}));


const ImageC = memo(({ url }: { url: string }) => {
    return <Image
        source={{ uri: url }}
        style={{
            width: 120,
            height: 120,
        }}

    />
})

const RenderItem = memo(({ item, wishlist, onToggle }: { item: Items, wishlist: any, onToggle: (id: string) => any }) => {
    console.log("Rendering", item.id);

    const isWishlisted = wishlist.includes(item.id);

    // const handlePress = () => {
    //     if (isWishlisted) {
    //         setWishlist(
    //             wishlist.filter((id: any) => id !== item.id)
    //         );
    //     } else {
    //         setWishlist([...wishlist, item.id]);
    //     }
    // }

    return (
        <TouchableOpacity
            onPress={() => onToggle(item.id)}
            style={styles.card}
        >
            {/* <Image
                source={{ uri: item.image }}
                style={{
                    width: 120,
                    height: 120,
                }}

            /> */}
            <ImageC url={item?.image} />

            <Text>{item.name}</Text>

            <Text>{item.price}</Text>

            <Text>
                {isWishlisted ? "❤️" : "🤍"}
            </Text>
        </TouchableOpacity >
    );
})


export default function ProductScreen() {
    // const [products, setProducts] = useState(PRODUCTS);
    const products = useMemo(() => PRODUCTS, []);
    const [wishlist, setWishlist] = useState<string[]>([]);
    const [search, setSearch] = useState("");

    console.log("Screen Render");

    const query = search.toLowerCase();



    const filteredData = useMemo(() => products.filter((item) =>
        item.name.toLowerCase().includes(query)
    ), [search, products])

    const toggleWishlist = useCallback((id: string) => {
        setWishlist(prev => {
            if (prev.includes(id)) {
                return prev.filter(itemId => itemId !== id)
            }

            return [...prev, id];
        })
    }, [])



    const renderItem = useCallback(({ item }: { item: Items }) => (
        <RenderItem item={item} wishlist={wishlist} onToggle={toggleWishlist} />
    ), [wishlist])


    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Search"
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={filteredData}
                keyExtractor={(item) => item?.id.toString()}
                renderItem={renderItem}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={11}
                removeClippedSubviews={true}
                updateCellsBatchingPeriod={50}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={() => <Text>No Products</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    card: {
        margin: 10,
        padding: 15,
        backgroundColor: "#eee",
        borderRadius: 10,
    }
});