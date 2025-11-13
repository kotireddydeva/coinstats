import React from 'react'

const ImgCard = ({name, url, price, volume, marketCap}) => {
  return (
    <div>
        <img src={url} alt={name} />
        <h2>{name}</h2>
        <p>Price: {price}</p>
        <p>Volume: {volume}</p>
        <p>marketCap: {marketCap}</p>
    </div>
  )
}

export default ImgCard