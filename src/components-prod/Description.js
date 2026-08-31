import React from 'react'
import product from '../product'

function Description() {
  return (
    <div className='desc'>Description: <br/>
    {product.description}</div>
  )
}

export default Description