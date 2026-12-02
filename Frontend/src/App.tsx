import { useEffect } from 'react'
import './App.css'
import useInventory from './hooks/useInventory'


function App() {
  const {itemName, remaining, success, soldOut, loading, serviceError, buy, get_inventory} = useInventory()

  useEffect(() => {
    get_inventory()
  }, [])
  
  return (
    <div className='card'>
      {serviceError.hasServiceError ? <p>{serviceError.message}</p> : 
      <>
        <h1 className='item-name'>{itemName}</h1>
        <h2>Remaing stock:</h2>
        <h2>{remaining.toString()}</h2>
        {soldOut.isSoldOut ? 
          <p>{soldOut.message}</p> : 
          <button disabled = {loading} onClick={() => buy()}>{loading ? "Loading" : "Buy Now"}</button>
        }
        {success.isSucessful && <p>{success.message}</p>}
      </>
      }
    </div>
  )
}

export default App
