import React from 'react'
import product from '../product'

function Image() {
  return (
    <img className='image' src={product.image} alt='' />
  )
}

export default Image