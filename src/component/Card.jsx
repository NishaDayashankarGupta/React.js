import React from 'react'

const Card = (props) => {
  return (
    <div>
       <a href={props.elem.url} target='_blank'>
          <div className='h-40 w-33'>
            <img className='h-40 object-cover rounded-2xl' src={props.elem.download_url} alt="" />
          </div>
          <h1>{props.elem.author}</h1>
        </a>
    </div>
  )
}

export default Card
