import { useEffect, useState } from "react"
import axios from "axios"
import ImgCard from "./ImgCard"

const apiKey = import.meta.env.VITE_API_URL

const Home = () => {
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://openapiv1.coinstats.app/coins?limit=100', {
      headers: {
        'X-API-KEY': apiKey
      }
    });
    setData(response.data.result);
  }
  useEffect(() => {
    getData()
  }, [])
  return (
    <>
      <div className="header">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Crypto Currency"
        />
      </div>

      {
        data.length > 0 &&
        <div className="grid-container">
          {data.filter(crypto => crypto.name.toLowerCase().includes(search.toLowerCase()))
          .map(eachCurrency => (
            <ImgCard
              key={eachCurrency.id}
              name={eachCurrency.name}
              url={eachCurrency.icon}
              price={eachCurrency.price}
              volume={eachCurrency.volume}
              marketCap={eachCurrency.marketCap}
            />
          ))}
        </div>
      }

    </>
  )
}

export default Home