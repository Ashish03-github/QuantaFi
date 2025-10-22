import { View, Text } from 'react-native'
import React from 'react'
import useApi from '../../../hooks/useApi'
import { useToast } from '../../../hooks'

type Payload = {
    itemId: string
}

type MarkReconnectCompleteType = {
    success: boolean,
    message: string,
    itemId: string,
    institutionName: string,
    status: string
}

const useMarkReconnectionComplete = () => {
    const { loading: isMarkReconnectionLoading, makeApiCall: markReconnectCompleteApiCall } = useApi({
        url: "/plaid/reconnect-complete",
        method: 'POST'
    })

    const { showToast } = useToast()

    const markReconnectComplete = async (itemId: string = '') => {
        const { response, error } = await markReconnectCompleteApiCall<Payload, MarkReconnectCompleteType>({
            itemId: itemId
        })

        if (response?.success) {
            showToast('success', response.message)
        }

        if (error) {
            showToast('error', response?.message || "Failed to Reconnect")
        }
    }

    return {
        isMarkReconnectionLoading,
        markReconnectComplete
    }
}

export default useMarkReconnectionComplete