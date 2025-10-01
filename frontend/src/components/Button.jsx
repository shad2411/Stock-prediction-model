import React from 'react'

const Button = (props) => {
  return (
    <>
      <a className={`${props.class}`} href="#">{props.text}</a>
    </>
  )
}

export default Button
