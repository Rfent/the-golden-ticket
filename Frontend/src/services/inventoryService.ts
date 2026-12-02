const url = 'http://localhost:8000'

export async function fetchInventory() {
    const responce = await fetch(url + '/inventory')
    return responce
}

export async function postBuy() {
    const response = await fetch(url + '/buy', {
        method: "POST"
    })
    return response
}