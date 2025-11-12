/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Searchbox from './components/Searchbox'
import Card from './components/Card'
import { api, key } from "./Api"

const App = () => {
  const [country, setcountry] = useState("Yangon")
  const [city, setCity] = useState({})
  const weatherData = async (countryData) => {
    if(countryData === undefined){
     try{
       const res = await api.get(`/weather?q=${country}&appid=${key}`)
        setCity(res.data)
        console.log(res.data);
        
     }catch(err){
      console.log(err);
      
     }
    }else{
      setcountry(countryData)
    }
    }
  useEffect(() => {
    weatherData()
  }, [country])



  return (
    <div className='w-full min-vh-100 d-flex justify-content-center align-items-center'>
      <div className='shadow-lg bg-light gap-4'>
        <Searchbox weatherData={weatherData} />
        <Card city={city} />
      </div>
    </div>
  )
}

export default App
//
// 