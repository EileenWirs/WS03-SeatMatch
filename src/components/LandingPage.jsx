import React from 'react'
import './LandingPage.css'
import Rectangle from '../assets/Rectangle.svg'
import * as Dialog from '@radix-ui/react-dialog';
import Logo from '../assets/Logo_white.svg'

const LandingPage = () => {
  /* State to control the visibility of the dialog, it starts as closed (false) and is set to true when the user clicks the "Start" button */
  const [open, setOpen] = React.useState(false);
  
  return (
    <div className='LandingPage'>
      <img className='logo' src={Logo} alt="Logo" />
      <div className="content">
        <img className="image" src={Rectangle} alt='Landing Page Background' />
        <h1 className='title'>Wilkommen</h1>
        <p className='subtitle'>Bitte Ticket Code eingeben</p>
        <input type='text' placeholder="Ticket Code" />
        {/* The dialog component from Radix UI is used to create a dialog 
            that appears when the user clicks the "Start" button,
            it contains a confirmation message and buttons to either go back
            or confirm the ticket code and proceed to the next step */}
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="dialog-trigger">Start</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="dialog-overlay" />
            <Dialog.Content className="dialog-content">
              <h1>Ihr Ticket</h1>
              <p>Ist das Ihre Verbindung?</p>
              <div className='button-container'>
                <Dialog.Close asChild>
                  <button className="dialog-button">Zurück</button>
                </Dialog.Close>
                <a href="/rest-or-match">
                  <button className="dialog-button">Bestätigen</button>
                </a>
              </div>
              <Dialog.Close asChild>
                <button className="dialog-close-button">X</button>
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  )
}

export default LandingPage


