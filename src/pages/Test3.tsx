import axios from "axios";
import React, { useState, useEffect, useCallback } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { getUseOfValueInStyleWarning } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const LIMIT = 10;

const UsersScreen = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    // const fetchUsers = useCallback(async () => {
    //     try {
    //         setLoading(true);

    //         const response = await fetch(
    //             "https://jsonplaceholder.typicode.com/users"
    //         );

    //         const data = await response.json();

    //         console.log("The Data is: ", data);


    //         setUsers(data);
    //     } catch (error) {
    //         console.log("The Error is: ", error);

    //     } finally {
    //         setLoading(false);

    //     }
    // }, []);


    const fetchUsers = useCallback(async (pageNumber: number) => {
        try {
            pageNumber === 1 ? setLoading(true) : setLoadingMore(true)

            const response = await axios.get(`https://jsonplaceholder.typicode.com/users?page=${pageNumber}&limit=${LIMIT}`)

            if (!response.data) {
                throw new Error("Failed to fetch");
            }

            const data = response.data;

            console.log("The Data is: ", data);

            if (data.length < LIMIT) {
                setHasMore(false);
            }

            if (pageNumber === 1) {
                setUsers(data)
            } else {
                setUsers(prev => [...prev, ...data])
            }


        } catch (error) {
            console.log("The Error is: ", error);

        } finally {
            setLoading(false)
            setLoadingMore(false)
        }
    }, [])

    useEffect(() => {
        fetchUsers(1);
    }, [fetchUsers]);

    const renderFooter = () => {
        if (!loadingMore) return null;

        return (
            <ActivityIndicator
                style={{ marginVertical: 20 }}
            />
        );
    };

    const renderItem = useCallback(({ item, index }: { item: any, index: number }) => {
        // console.log("The ITem is: ", item?.name);
        return (
            <SafeAreaView style={style.container}>
                <TouchableOpacity>
                    <Text>{item?.name}</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }, []);

    const loadMore = () => {
        if (loadingMore || loading || !hasMore) {
            return;
        }

        const nextPage = page + 1;
        setPage(nextPage);
        fetchUsers(nextPage);

    }


    if (loading) {
        return <ActivityIndicator />;
    }

    return (
        <View style={style.flexBox}>
            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                initialNumToRender={8}
                maxToRenderPerBatch={10}
                windowSize={10}
                removeClippedSubviews={true}
                onEndReached={loadMore}
                ListFooterComponent={renderFooter}
            />
        </View>
    );
};

export default UsersScreen;

const style = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: 'white',
        padding: 16
    },
    flexBox: {
        flex: 1
    }
})