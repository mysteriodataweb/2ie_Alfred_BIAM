'use client';
import React from 'react'

interface btitle{
    title1: string,
    title2?: string,


}

const Title = ({title1,title2}: btitle) => {
  return (
    <div>
          < span className="text-rotate text-7xl duration-6000" >
              <span className="justify-items-center">
                  <span>{title1}</span>
                  <span className="font-bold italic px-2">{title2}</span>
              </span>
          </span >
         
    </div>
  )
}

export default Title



   