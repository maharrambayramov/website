import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Card } from 'antd';
import { Link } from 'react-router-dom';
import { ProductsAdd } from '../Schema/ProductsAdd';
import { getAirlines, addAirline } from '../api';
import "../css/Main.css"

const ProductsPost = () => {
  const [data, setData] = useState(getAirlines)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(ProductsAdd),
  });

  const onSubmit = (values) => {
    addAirline(values)
    setData(getAirlines())
    reset()
  }

  return (
    <div className='products-post'>
      <h2>Add an airline</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Airline name</label>
        <input id="name" type="text" {...register("name")} />
        {errors.name && <span className='error'>Name is required</span>}

        <label htmlFor="slogan">Slogan</label>
        <input id="slogan" type="text" {...register("slogan")} />

        <label htmlFor="logo">Logo URL (optional)</label>
        <input id="logo" type="text" placeholder="Leave empty to generate one" {...register("logo")} />

        <label htmlFor="website">Website</label>
        <input id="website" type="text" {...register("website")} />
        {errors.website && <span className='error'>{errors.website.message}</span>}

        <button type='submit'>Submit</button>
      </form>

      <h2>Airlines ({data.length})</h2>
      <div className='card'>
        {data.map(e => (
          <Card key={e.id} title={e.name} hoverable style={{ width: 240 }} cover={<img alt={e.name} src={e.logo} />}>
            <p>{e.slogan}</p>
            {e.website && <a href={e.website} target="_blank" rel="noreferrer">Website</a>}
          </Card>
        ))}
      </div>
      <Link to="/">← Back to home</Link>
    </div>
  )
}

export default ProductsPost
