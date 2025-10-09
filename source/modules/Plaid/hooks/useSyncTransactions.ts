import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import useApi from '../../../hooks/useApi'
import { SyncTransactionsPayload, SyncTransactionsResponse } from '../types'
import { useFocusEffect } from '@react-navigation/native'
import { useToast } from '../../../hooks'

const useSyncTransactions = () => {
    const { loading: isTransactionSyncIsLoading, makeApiCall: syncTransactionsApiCall } = useApi({
        url: '/plaid/sync-transactions',
        method: 'POST',
    })

    const { showToast } = useToast()

    const syncTransactions = async (payload: SyncTransactionsPayload = {
        itemId: "mqPKpm1K7eHNBNwAvEXKFkp67GoAKNfLMEbak",
        startDate: "2020-01-01",
        endDate: "2025-12-31"
    }) => {

        try {
            const { response, error } =
                await syncTransactionsApiCall<SyncTransactionsPayload, SyncTransactionsResponse>(payload)

            if (response?.success) {
                // console.log('Transactions synced successfully:', response)
                showToast('success', response.message)
            }

            if (error) {
                // console.error('Error syncing transactions:', error)
                showToast('error', error.message)
            }

        } catch (error) {
            console.error('Error syncing transactions:', error)
            showToast('error', 'Error syncing transactions. Please try again.')
        }

    }

    // useFocusEffect(
    //     useCallback(() => {
    //         syncTransactions()
    //     }, [])
    // )

    return {
        syncTransactions,
        isTransactionSyncIsLoading,
    }
}

export default useSyncTransactions