import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import {
    GiphyContent,
    GiphyGridView,
    GiphyMediaType,
    GiphySDK,
    GiphyVideoView
} from '@giphy/react-native-sdk'


GiphySDK.configure({ apiKey: 'W6eUDnsq5BQuwBYNXGeqrA9GHNeUNJ60' })


export default function Demo() {

    const [searchQuery, setSearchQuery] = useState('');
    const [media, setMedia] = useState<any>(null);



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
            {/* <Text>Demo</Text> */}
            <TextInput
                autoFocus
                onChangeText={setSearchQuery}
                placeholder='Search...'
                value={searchQuery}
            />

            <GiphyGridView
                content={GiphyContent.search({
                    searchQuery: searchQuery,
                    mediaType: GiphyMediaType.Video
                })}
                cellPadding={3}
                style={{ height: 300, marginTop: 24 }}
                onMediaSelect={e => setMedia(e.nativeEvent.media)}
            />

            {media && (
                <ScrollView
                    style={{ aspectRatio: media.aspectRatio, maxHeight: 400, padding: 24, width: '100%' }}
                >

                    <GiphyVideoView
                        media={media}
                        autoPlay={true}
                        style={{ aspectRatio: media.aspectRatio }}
                    />

                </ScrollView>
            )}

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})