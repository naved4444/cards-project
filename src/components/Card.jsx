import React from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
  return (
    <div className='card'>
        <div className='upper_section'>
            <img src={props.logo} alt='logo'></img>
            <button>Save <Bookmark size={13}/></button>
        </div>
        <div className='middle_section'>
            <h4>{props.company}<sub>{props.posted}</sub></h4>
            <h3>{props.role}</h3>
            <div className='keywords'>
                <div>{props.keyword1}</div>
                <div>{props.keyword2}</div>
            </div>

        </div>
        <div className='lower_section'>
            <h3>{props.pay}<br></br><sub>{props.location}</sub></h3>
            <button>Apply Now</button>
        </div>
      
    </div>
  )
}

export default Card
