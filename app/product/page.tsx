import React from 'react'
import ProductList from '../compornents/ProductList'

const ProductsPage = async({searchParams} : {searchParams:Promise<{category:string}>;
}) => {

    const category = (await searchParams).category;
  return (
    // cette page refuse de s'ouvrire et je ne saia pas pourquoi.
    <div>
      <ProductList category={category} params='ProductsPage'/>
    </div>
  )
}

export default ProductsPage
