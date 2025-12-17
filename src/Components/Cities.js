import React ,{useState} from 'react';



function Cities(){


   let[city,setCity]=useState("");
   let[country,setCountry]=useState("");
   let[temperature,setTemperature]=useState("");
   let[citylist,setCityList]= useState([]);

function addNewCity(){
  if(!city || !country || !temperature){
    return;
  }
    setCityList([...citylist,{ city, country, temperature }]);
   
    setCity("");
    setCountry("");
    setTemperature("");
}

  return(
    <>
       <div className='container main-holder fade-in'>
        <h1><span>Cities</span> and current weather</h1>
        <div className='row'>
            <div className='col-md-6 form-holder'>
                <div className='input-holder'>
                    <label>City</label>
                    <input value={city} onInput={(e)=>setCity(e.currentTarget.value)} type="text" placeholder='Type city name...' />
                </div>
                <div className='input-holder'>
                    <label>Country</label>
                    <input value={country} onInput={(e)=>setCountry(e.currentTarget.value)} type="text" placeholder='Type country name...' />
                </div>
                <div className='input-holder'>
                    <label>Temperature</label>
                    <input value={temperature} onInput={(e)=>setTemperature(e.currentTarget.value)} type="number" placeholder='Type temperature...' />
                </div>
                <div className='input-holder'>
                    <button onClick={addNewCity}>Add city</button>
                </div>
            </div>
            <div className='col-md-6 list-holder'>
                <ul>
                    {citylist.map(item => (
                       <li>{item.city}, {item.country} - {item.temperature}<nobr>°C</nobr></li>
                    ))}
                    
                </ul>
            </div>
        </div>
       </div>
    </>
  )

}







export default Cities;