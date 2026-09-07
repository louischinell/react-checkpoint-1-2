import React from 'react'
import Name from './components-prod/Name';
import Price from './components-prod/Price';
import Description from './components-prod/Description';
import Image from './components-prod/Image';

function Product() {
    let name = 'John'
  return (
    <div>
        <div className='product'>
    <Name />
    <Image />
    <Description />
    <Price />
  </div>
  <div>
    <p>Hello, {name || 'there'}!</p>
    {name ? <img alt='' src='https://img.magnific.com/vecteurs-libre/banniere-invitation-moderne-lettres-bienvenue-colorees_1017-50216.jpg?semt=ais_hybrid&w=740&q=80' /> : <></>}
  </div></div>
  )
}

export default Product