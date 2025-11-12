import React, {  useRef } from 'react'

const Searchbox = ({weatherData}) => {
 const data = useRef('')
  return (
    <div>
      <div className='d-flex w-100 justify-content-center mt-3'>
        <input type='text' className='form-control ms-5' placeholder='Enter country'required ref={data}/>
        <input type="button" value="search" className='btn ms-2 me-5 bg-dark text-white' onClick={()=>weatherData(data.current.value)}/>
      </div>
    </div>
  )
}

export default Searchbox
