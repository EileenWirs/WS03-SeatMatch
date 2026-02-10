import React from 'react'
import './Success.css'
import Logo from '../assets/Logo.svg'

const Success = () => {
  return (
    <div className='success'>
        <img className='logo' src={Logo} alt="Logo" />
        <h1 className='header'>Sitzwahl<br /> erfolgreich</h1>
        <p className='paragraph'>Ihre Bestätigung wurde per Mail versendet!</p>
        <a href="/"><button className='button'>Beenden</button></a>
    </div>
  )
}

export default Success