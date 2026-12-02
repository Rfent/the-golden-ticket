import { useState, useEffect } from 'react'
import { fetchInventory, postBuy } from '../services/inventoryService'

type SoldOutType = {
    isSoldOut: boolean,
    message: string
}

type ServiceErrorType = {
    hasServiceError: boolean,
    message: string
}

type SucessType = {
    message: string,
    isSucessful: boolean
}

export default function useInventory() {
    const [itemName, setItemName] = useState<string>("")
    const [remaining, setRemaining] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)
    const [success, setSucess] = useState<SucessType>({isSucessful: false, message: ""})
    const [soldOut, setSoldOut] = useState<SoldOutType>({isSoldOut: false, message: ""})
    const [serviceError, setServiveError] = useState<ServiceErrorType>({hasServiceError: false, message: ""})

    const get_inventory = async () => {
        setLoading(true)
        try {
            const responce = await fetchInventory()

            if (!responce.ok) {
                throw new Error(`Error: ${responce.status}`)
            }

            const data = await responce.json()
            setRemaining(data.remaining)
            setItemName(data.itemName)
            if (data.remaining <= 0) {
                setSoldOut({isSoldOut: true, message: "Sold out"})
            }
        } catch(error) {
            console.error(`Get request failed: ${error}`)
            setServiveError({hasServiceError: true, message: `Failed to get inventory: ${error}`})
        } finally {
            setLoading(false)
        }
    }

    const buy = async () => {
        setLoading(true)
        setSucess({isSucessful: false, message: "" })
        try {
            const responce = await postBuy()

            if (!responce.ok) {
                throw new Error(`Error: ${responce.status}`)
            }
            
            const data = await responce.json()

            setRemaining(data.remaining)
            if (data.remaining <= 0) {
                // sold out as a result of current buy
                setSoldOut({isSoldOut: true, message: "Sold out."})
            }
            if (data.remaining <= 0 && !data.success) {
                // sold out while current buy was processing
                setSoldOut({isSoldOut: true, message: "Perchace failed! The item is sold out."})
            }
            if (data.success) {
                setSucess({isSucessful: true, message: "Congratulations you have sucessfully perchaced 1 ticket" })
            }
        } catch (error) {
            console.error(`Buy request failed: ${error}`)
            setServiveError({hasServiceError: true, message: `Buy request failed: ${error}`})
        } finally {
            setLoading(false)
        }
    }
    return {itemName, remaining, loading, success, soldOut, serviceError, get_inventory, buy}
}