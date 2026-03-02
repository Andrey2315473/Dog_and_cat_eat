import React from 'react'

import First from './First'
import Card from './Card'
import Katalog from './Katalog'

const Mmain = () => {

  
  const products = [
    { id: 1, },
    { id: 2, },
  ]

  return (
    <>
      <First />
      <Card />

      
      <Katalog products={products} />
    </>
  )
}

export default Mmain