import React from 'react'

const Title = ({ title }) => {
    return (
        <div className="text-xl font-bold text-[#333333] relative 
        before:absolute before:w-1 before:bg-[#C72D38] before:h-full 
        before:left-0 pl-3">
          {title}
        </div>
    )
}

export default Title