import React from 'react'
import './ProgressBar.css'
import {CircleIcon, CheckCircledIcon, Cross1Icon, DotFilledIcon, RadiobuttonIcon} from "@radix-ui/react-icons";
import Logo from '../assets/Logo.svg'


const ProgressBar = ({ stepStates }) => {
  
  /* Helper function to render the appropriate icon based on the state of each step,
     it takes the state and the x position as parameters and returns the corresponding icon */

  const renderIcon = (state, x) => {
    switch (state) {
      case 'Completed':
        return (
          <>
            <circle cx={x} cy="50%" r="9px" fill="white" />
            <foreignObject className='stepIcon' x={x} y="50%" width="20px" height="20px" transform="translate(-10, -11)">
              <CheckCircledIcon style={{ width: '100%', height: '100%' }} />
            </foreignObject>
          </>
        )
        break;
      case 'Active':
        return (
          <>
            <circle cx={x} cy="50%" r="9px" fill="white" />
            <foreignObject className='stepIcon' x={x} y="50%" width="20px" height="20px" transform="translate(-10, -11)">
              <RadiobuttonIcon style={{ width: '100%', height: '100%' }} />
            </foreignObject>
          </>
        )
        break;
      case 'Incomplete':
        return (
          <>
            <circle cx={x} cy="50%" r="9px" fill="white" />
            <foreignObject className='stepIcon' x={x} y="50%" width="20px" height="20px" transform="translate(-10, -11)">
              <CircleIcon style={{ width: '100%', height: '100%' }} />
            </foreignObject>
          </>
        )
        break;
    }
  };

  return (
    <div className='progressBar'>
      {/* DB Icon */}
      <img src={Logo} alt="Logo" className="Logo" />
      {/* Progress Bar */}
      <svg className="progressBarSvg" viewBox="0 0 1000px 200px">
        <line 
                x1="2%" 
                y1="50%" 
                x2="98%" 
                y2="50%" 
                stroke="#e0e0e0" 
                strokeWidth="4"
        />
          {renderIcon(stepStates['Arbeitsfelder'], '2%')}
          {renderIcon(stepStates['Interessensfelder'], '50%')}
          {renderIcon(stepStates['SeatChoice'], '98%')}
      </svg>

      {/* Cancel Button */}
      <p className='cancelButton'>Abbrechen <Cross1Icon /></p>

    </div>
  )
}

export default ProgressBar