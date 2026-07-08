import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './component/Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setindex] = useState(1)

  const getData = async () => {
    // console.log("data aa gyaa");

    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)

    setUserData(response.data)
    console.log(response.data);

  }


  let printUserdata = <h3 className='text-gray-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>;



  if (userData.length > 0) {
    printUserdata = userData.map((elem, idx) => {
      return <div>
        <Card elem={elem} />
      </div>
    })
  }

  useEffect(function () {
    getData()
  }, [index])

  return (
    <div className='bg-black h-screen p-4 text-white overflow-auto'>
      {/* <button
        onClick={getData}
        className='bg-green-600 active:scale-95 mb-3 px-5 text-white py-2 rounded'>
        Get data</button> */}

      <div className='flex flex-wrap gap-4 h-[82%]'>
        {printUserdata}
      </div>

      <div className='flex gap-2 justify-center items-center p-4'>
        <button
          style={{opacity: index == 1? 0.5 : 1}}
        className='bg-green-400 text-black
        rounded px-4 py-2 text-sm cursor-pointer'
        onClick={() => {
          // console.log('prev button click');

          if (index > 1) {
            setindex(index - 1)
            setUserData([])
          }
        }}
        >
        Prev
      </button>
      <h3>Page {index}</h3>
      <button className='bg-green-400 text-black 
        rounded px-4 py-2 text-sm cursor-pointer'
        onClick={() => {
          // console.log('next button click');
          setUserData([])
          setindex(index + 1)
        }}
      >
        Next
      </button>
    </div>
    </div >
  )
}

export default App;