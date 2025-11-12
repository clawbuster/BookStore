import React from 'react'
import {Link} from 'react-router-dom'
import {BsArrowLeft} from 'react-icons/bs'

const BackButton = ({destination='/'}) => {
  return (
    
    <Link to={destination}>
        <BsArrowLeft></BsArrowLeft>
    </Link>

  )
}

export default BackButton