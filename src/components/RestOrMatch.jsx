import React from 'react'
import './RestOrMatch.css'
import { Collapsible } from "radix-ui";
import { ArrowRightIcon, ArrowDownIcon, ArrowLeftIcon } from "@radix-ui/react-icons";
import Coffee from '../assets/Coffee.svg'
import Logo from '../assets/Logo.svg'

const RestOrMatch = () => {
/* State to control the visibility of the collapsible content,
it starts as closed (false) and is set to true when the user clicks the "Details" button */
  const [isOpen, setIsOpen] = React.useState(false);
/* State to control the user's choice between Rest and Match, it starts as -1 (no choice) and is set to 0 for Rest and 1 for Match when the user clicks the corresponding "Auswählen" button */
  const [isMatch, setIsMatch] = React.useState(-1);

  /* The component renders two options for the user to choose from,
     each option has a collapsible section with more details and a button to select it, */
  return (
    <div className='RestOrMatch'>
        <img className='logo' src={Logo} alt="Logo" />
        <h1>Rest oder Match?</h1>
        <p>Hier könnte eine Beschreibung stehen, die erklärt, was Rest oder Match ist und wie es funktioniert.</p>
        <div className='choice-wrapper'>
            <div className="options">
                <img className="option-icon" src={Coffee} alt="Rest Icon" />
                <p className='question'>Wollen Sie in den Ruhebereich?</p>
                <Collapsible.Root open={isOpen} onOpenChange={setIsOpen}>
                    <Collapsible.Trigger className="collapsible-trigger">
                        {isOpen ? <ArrowDownIcon className='details-arrow'/> : <ArrowRightIcon className='details-arrow'/>}
                        {isOpen ? "" : <div className='details-trigger'>Details</div>}
                    </Collapsible.Trigger>
                    <Collapsible.Content className="collapsible-content">
                        <p>Hier könnte eine Beschreibung stehen, was im Ruhebereich passiert und welche Vorteile er bietet.</p>
                    </Collapsible.Content>
                </Collapsible.Root>
                <button className={`option-button ${isMatch === 0 ? 'selected' : ''}`} onClick={() => setIsMatch(0)}>Auswählen</button>
            </div>
            <div className="options">
                <img className="option-icon" src={Coffee} alt="Rest Icon" />
                <p className='question'> Wollen Sie in den Matchbereich?</p>
                <Collapsible.Root open={isOpen} onOpenChange={setIsOpen}>
                    <Collapsible.Trigger className="collapsible-trigger">
                        {isOpen ? <ArrowDownIcon className='details-arrow'/> : <ArrowRightIcon className='details-arrow'/>}
                        {isOpen ? "" : <div className='details-trigger'>Details</div>}
                    </Collapsible.Trigger>
                    <Collapsible.Content className="collapsible-content">
                        <p>Hier könnte eine Beschreibung stehen, was im Matchbereich passiert und welche Vorteile er bietet.</p>
                    </Collapsible.Content>
                </Collapsible.Root>
                <button className={`option-button ${isMatch === 1 ? 'selected' : ''}`} onClick={() => setIsMatch(1)}>Auswählen</button>
            </div>
        </div>
        <div className='footer'>
            <ArrowLeftIcon />
            {isMatch === 0 ? <a href="/matching?match=false">
                <button className="footer-button">Weiter</button>
            </a>
             : isMatch === 1 ? <a href="/matching?match=true">
                <button className="footer-button">Weiter</button>
            </a>
             :
                <button className="footer-button disabled">Weiter</button>
        }
            
        </div>
    </div>
  )
}

export default RestOrMatch