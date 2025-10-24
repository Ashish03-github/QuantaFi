import { View, Text } from 'react-native'
import React, { useState } from 'react'
import useApi from '../../../hooks/useApi'

const useGetInstitutionAndAccountList = () => {
    const [accountsList, setAccountList] = useState()
    const { loading: isGetInstitutionAndAccount, makeApiCall: getInstitutionAndAccountsListApiCall } = useApi({
        url: '/api/plaid/institutions',
        method: "GET"
    })

    const getInstitutionAndAccountList = async () => {
        try {
            const { response, error } = await getInstitutionAndAccountsListApiCall()
            console.log("Response =>", response)
        } catch (error) {
            console.log('Failed to get institution list', error)
        }
    }

    return {
        accountsList,
        isGetInstitutionAndAccount,
        getInstitutionAndAccountList
    }
}

export default useGetInstitutionAndAccountList