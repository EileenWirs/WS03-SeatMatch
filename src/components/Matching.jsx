import React from 'react'
import ProgressBar from './ProgressBar'
import Arbeitsfelder from './Arbeitsfelder'
import SeatChoice from './SeatChoice'
import './Matching.css'
import { useSearchParams } from "react-router";

const Matching = () => {

  /* Read the URL to see if the user wants to do the matching process,
   this is determined by the "match" query parameter which can be "true" or "false" */
  const [searchParams, setSearchParams] = useSearchParams();
  const matchFromUrl = searchParams.get("match");

  /* Track the progrees of the user through the matching process, each step can be "Incomplete", "Active" or "Completed" */
  /* The initial states of the steps are determined by the user's choice in the previous page,
     if they choose to do the matching process, it will start with the first step active and the others incomplete,
     if they choose not to do the matching process, it will start with all steps completed except the last one active */
  const [stepStates, setStepStates] = React.useState({ 
    'Arbeitsfelder': matchFromUrl === "true" ? 'Active' : 'Completed',
    'Interessensfelder': matchFromUrl === "true" ? 'Incomplete' : 'Completed',
    'SeatChoice': matchFromUrl === "true" ? 'Incomplete' : 'Active'
  });


  /* Options for the first two steps, these can be fetched from an API or defined as constants */
  const options_Arbeitsfelder = new Map([
    ['key1', 'value1'],
    ['key2', 'value2'],
    ['key3', 'value3'],
    ['key4', 'value4'],
    ['key5', 'value5'],
    ['key6', 'value6'],
    ['key7', 'value7'],
    ['key8', 'value8'],
    ['key9', 'value9'],
    ['key10', 'value10'],
    ['key11', 'value11'],
    ['key12', 'value12'],
    ['key13', 'value13'],
    ['key14', 'value14'],
    ['key15', 'value15'],
    ['key16', 'value16'],
    ['key17', 'value17'],
    ['key18', 'value18']
  ]);
  const options_Interessensfelder = new Map([
    ['key1', 'value1'],
    ['key2', 'value2'],
    ['key3', 'value3'],
    ['key4', 'value4'],
    ['key5', 'value5'],
    ['key6', 'value6'],
    ['key7', 'value7'],
    ['key8', 'value8'],
    ['key9', 'value9'],
    ['key10', 'value10'],
    ['key11', 'value11'],
    ['key12', 'value12'],
    ['key13', 'value13'],
    ['key14', 'value14'],
    ['key15', 'value15'],
    ['key16', 'value16'],
    ['key17', 'value17'],
    ['key18', 'value18']
  ]);

  /* Track the current step index, this is used to determine which step is currently active and to navigate between steps */
  /* starts at 0 which corresponds to the first step "Arbeitsfelder" */
  const [currentStep, setCurrentStep] = React.useState(0);

  /* Helper function to update the state of a specific step, this is used when the user completes a step or goes back to a previous step */
  const steps = ['Arbeitsfelder', 'Interessensfelder', 'SeatChoice'];
  
  /* Helper functions to update step states */
  const updateStepState = (stepName, state) => {
    /*create a new state object copying the previous states and update the specific step's state*/
    setStepStates(prev => ({
      ...prev,
      [stepName]: state
    }));
  };

  /* Function to navigate to the next step, it updates the current step state to "Completed" and the next step state to "Active" */
  const goToNextStep = () => {
    updateStepState(steps[currentStep], 'Completed');
    if (currentStep < 2) {
      updateStepState(steps[currentStep + 1], 'Active');
      setCurrentStep(prev => prev + 1);
    }
  };

    
    /* Function to navigate to the previous step, it updates the current step state to "Incomplete" and the previous step state to "Active" */
    const goToPreviousStep = () => {
    updateStepState(steps[currentStep], 'Incomplete');
    if (currentStep > 0) {
      updateStepState(steps[currentStep - 1], 'Active');
      setCurrentStep(prev => prev - 1);
    }
  };

  /* The component renders the progress bar and the content of the current step, it also includes navigation buttons to go back and forth between steps */
  return (
    <div className='matching'>
      <ProgressBar stepStates={stepStates} />
      <div className='content_wrapper'>      
        {stepStates['Arbeitsfelder'] === 'Active' && <Arbeitsfelder title="Arbeitsfelder" options={options_Arbeitsfelder} />}
        {stepStates['Interessensfelder'] === 'Active' && <Arbeitsfelder title="Interessensfelder" options={options_Interessensfelder} />}
        {stepStates['SeatChoice'] === 'Active' && <SeatChoice />}
        <div className='button_wrapper'>
          {/* If the user choose not to do the matching process or is at the first step, leads back to rest-or-match 
              else it will lead back one step*/}
          {matchFromUrl === "false" || currentStep === 0 ? <a href="/rest-or-match">
                <button className="footer-button">Zurück</button>
            </a> : <button className="footer-button" onClick={goToPreviousStep}>Zurück</button>}
          {/* If the user is at the last step, leads to success page, else it will lead to the next step*/}
          {currentStep === steps.length - 1 ? <a href="/success">
                <button className="footer-button">Weiter</button>
            </a> : <button className="footer-button" onClick={goToNextStep}>Weiter</button>}
        </div>
    </div>
    
    </div>
  )
}


export default Matching

