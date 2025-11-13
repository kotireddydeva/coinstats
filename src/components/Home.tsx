import { useEffect, useState } from "react";
import axios from "axios";
import { MoonLoader } from "react-spinners";
import ImgCard from "./ImgCard";


const apiKey = import.meta.env.VITE_API_URL;

interface CryptoData {
  id: string;
  name: string;
  icon: string;
  price: number;
  volume: number;
  marketCap: number;
}

const Home: React.FC = () => {
  const [search, setSearch] = useState<string>("");
  const [data, setData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const getData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://openapiv1.coinstats.app/coins?limit=100", {
        headers: {
          "X-API-KEY": apiKey,
        },
      });
      setData(response.data.result);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch cryptocurrency data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredData = data.filter((crypto) =>
    crypto.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="header">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Crypto Currency"
        />
      </div>
      {loading && <MoonLoader />}
      {error && <p>{error}</p>}

      {!loading && !error && data.length > 0 && (
        <div className="grid-container">
          {filteredData.map((eachCurrency) => (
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
      )}

      {!loading && !error && filteredData.length === 0 && (
        <p>No results found for "{search}"</p>
      )}
    </>
  );
};

export default Home;
