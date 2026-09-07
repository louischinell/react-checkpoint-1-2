import React from 'react'
import product from '../utils/product'

function Image() {
  return (
    <img className='image' src={product.image} alt='' />
  )
}

export default Image