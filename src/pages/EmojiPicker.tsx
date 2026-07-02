import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const EmojiPicker = () => {
    return (
        <SafeAreaView style={{
            flex: 1, justifyContent: 'center', alignItems: 'center'
        }}>
            <Button title='Press Me' />
        </SafeAreaView>
    )
}

export default EmojiPicker

const styles = StyleSheet.create({})