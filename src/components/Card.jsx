import React, { useEffect, useState } from 'react'
import Clock from 'react-clock';
import 'react-clock/dist/Clock.css';

function Card({city}) {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);
  if(JSON.stringify(city) !== "{}"){
    
  return (
    <div className='mt-3 d-flex flex-column align-items-center'>    
        <Clock value={value}/>
        <h2>{city.name}.{city.sys.country}</h2>
        <h1><img src={`https://openweathermap.org/img/w/${city.weather[0].icon}.png`} alt="images" />{city.main.temp} </h1>
          <p>{city.weather[0].main} </p>
          <p> Humidity: {city.main.humidity}</p>
          <p> Visibility: {city.visibility} </p>

    </div>
  )
  } else{
    return (
      <h1 className='text center'> Loading!!!!</h1>
    )
  }
  
}

export default Card
