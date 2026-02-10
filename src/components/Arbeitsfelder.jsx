import React from 'react'
import './Arbeitsfelder.css'
import {MagnifyingGlassIcon, CircleIcon, CheckCircledIcon} from "@radix-ui/react-icons";



  




/* The Arbeitsfelder component renders a list of options for the user to choose from,
   it includes a search bar and uses the renderArbeitsfelder helper function
  to display each option in a styled container 
  The options are passed as props and can be different for "Arbeitsfelder" and "Interessensfelder" steps,
  the title is also passed as a prop to differentiate between the two steps */

const Arbeitsfelder = ({ title, options }) => {
  const [selectedItems, setSelectedItems] = React.useState({});
  
  /* Helper function to toggle the selection of an item,
     it takes the key of the item as a parameter and
     updates the selectedItems state by toggling the boolean value associated with that key */
  const toggleSelection = (key) => {
    setSelectedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  
  // Helper function to render a styled container
  const renderArbeitsfelder = (text, key) => {
    const isSelected = selectedItems[key] || false;
    return (
      <div onClick={() => toggleSelection(key)} key={key} className={`arbeitsfeld-container ${isSelected ? 'selected' : ''}`}>
        {isSelected ? <CheckCircledIcon className='arbeitsfeld-icon selected' /> 
        : <CircleIcon className='arbeitsfeld-icon' />}
        <p>{text}</p>
      </div>
    );
  };


  return (
    <div className='arbeitsfelder-base'>
      <h1 className='title'>{title}</h1>
      <p className='subtitle'>Wähle</p>
      <div className='arbeitsfelder'>

        {/* Search container is a work in progress 
        <div className="search-container">
          <MagnifyingGlassIcon className="search-icon" />
          <input className="arbeitsfelder_search" type="text" placeholder="Search.."></input>
        </div>
        */}
        <div className='arbeitsfelder_options'>
          {Array.from(options.values()).map((option, index) => renderArbeitsfelder(option, index))}
        </div>
      </div>
    </div>
  )
}

export default Arbeitsfelder