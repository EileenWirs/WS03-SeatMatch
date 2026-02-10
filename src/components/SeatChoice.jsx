import React from 'react'
import Wagon1 from '../assets/wagon1_1.jpeg'
import Wagon2 from '../assets/wagon2_1.jpeg'

import './SeatChoice.css'


const SeatChoice = () => {
  /* State to keep track of the selected wagon, seat, zone, and the visibility of the recommended and choose sections */
  const [wagon, setWagon] = React.useState(0);
  const [seat, setSeat] = React.useState('2B');
  const [zone, setZone] = React.useState('talk');
  const [recommended, setRecommended] = React.useState(true);
  const [choose, setChoose] = React.useState(true);

  /* Functions to navigate between wagons, they update the wagon state and set the corresponding zone based on the selected wagon */
  const next_wagon = () => {
    setWagon(prev => (prev + 1) % 2); // Toggle between 0 and 1
    if (wagon === 0) {
      setZone('talk');
    } else {
      setZone('quiet');
    }
  }

  const previous_wagon = () => {
    setWagon(prev => (prev - 1 + 2) % 2); // Toggle between 0 and 1
    if (wagon === 0) {
      setZone('talk');
    } else {
      setZone('quiet');
    }
  }

  /* The component renders the seat choice page,
     it includes a section for recommended seats and a section for the user's current choice,
     it also includes an image map of the wagon with clickable areas to select a seat 
     and navigation buttons to switch between wagons */
  return (
    <div className='seat-choice'>
      <h1 className='step-title'>SeatChoice</h1>
      <p className='step-subtitle'>Wähle</p>
      <div className='seat-choice-content-wrapper'>
        <div className='seat-choice-option-wrapper'>
          <div className='recommended-option-wrapper'>
            <div className='recommended-text'>
              <h3>Recommended</h3>
              <p>Description</p>
            </div>
            <label className='recommended-toggle'>
              <input type="checkbox" checked={recommended} onChange={() => setRecommended(!recommended)} />
              <span className="slider"></span>
            </label>
          </div>
          {recommended && (
          <div className='recommendations-wrapper'>
            <div className='recommendation'>
              <p>14cd</p>
            </div>
            <div className='recommendation'>
              <p>12ln</p>
            </div>
            <div className='recommendation'>
              <p>2jb4</p>
            </div>
          </div>
          )}
          <div className='choice-wrapper'>
            <div className='choice-text'>
              <h3>Choose</h3>
              <p>Description</p>
            </div>
              <label className='choice-toggle'>
                <input  type="checkbox" checked={choose} onChange={() => setChoose(!choose)} />
                <span className="slider"></span>
            </label>
          </div>
          {choose && (
          <div className='current-choice'>
            <p className='title'>Seat</p>
            <p className='value'>{seat}</p>
            <div className='divider'></div>
            <p className='title'>Wagon</p>
            <p className='value'>{wagon + 1}</p>
            <div className='divider'></div>
            <p className='title'>Zone</p>
            <p className='value'>{zone}</p>
            <div className='divider'></div>
          </div>
          )}
        </div>
        {/* The image map of the wagon includes transparent rectangles positioned over the seats,
            when the user clicks on a rectangle, it updates the seat state with the corresponding seat number */}
        {wagon === 0 ? ( 
            /* image 1 */
            <svg className='imageMap' version="1.1" xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 2558 1331">
              <image width="2558" height="1331" xlinkHref={Wagon1}></image>
              <rect x="310" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(17)}></rect>
              <rect x="377" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(16)}></rect>
              <rect x="377" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(18)}></rect>
              <rect x="310" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(15)}></rect>
              <rect x="445" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(27)}></rect>
              <rect x="310" y="876" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(13)}></rect>
              <rect x="377" y="877" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(14)}></rect>
              <rect x="377" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(12)}></rect>
              <rect x="581" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(26)}></rect>
              <rect x="648" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(35)}></rect>
              <rect x="580" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(28)}></rect>
              <rect x="648" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(37)}></rect>
              <rect x="715" y="674" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(36)}></rect>
              <rect x="715" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(38)}></rect>
              <rect x="647" y="877" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(33)}></rect>
              <rect x="580" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(22)}></rect>
              <rect x="715" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(32)}></rect>
              <rect x="715" y="877" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(34)}></rect>
              <rect x="782" y="876" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(43)}></rect>
              <rect x="850" y="674" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(46)}></rect>
              <rect x="848" y="741" fill="#fff" opacity="0" width="55" height="50" onClick={() => setSeat(48)}></rect>
              <rect x="917" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(57)}></rect>
              <rect x="850" y="877" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(44)}></rect>
              <rect x="849" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(42)}></rect>
              <rect x="985" y="674" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(65)}></rect>
              <rect x="985" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(67)}></rect>
              <rect x="918" y="876" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(53)}></rect>
              <rect x="986" y="875" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(63)}></rect>
              <rect x="1120" y="877" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(64)}></rect> 
              <rect x="918" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(51)}></rect>
              <rect x="1120" y="674" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(66)}></rect> 
              <rect x="1120" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(68)}></rect> 
              <rect x="1120" y="944" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(62)}></rect> 
              <rect x="986" y="943" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(61)}></rect>
              <rect x="1187" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(75)}></rect>
              <rect x="1188" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(77)}></rect>
              <rect x="1255" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(76)}></rect>
              <rect x="1255" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(78)}></rect>
              <rect x="1323" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(85)}></rect>
              <rect x="1322" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(83)}></rect>
              <rect x="1458" y="808" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(82)}></rect>
              <rect x="1323" y="808" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(41)}></rect>
              <rect x="1458" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(86)}></rect>
              <rect x="1458" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(84)}></rect>
              <rect x="1525" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(93)}></rect>
              <rect x="1525" y="808" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(81)}></rect>
              <rect x="1525" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(95)}></rect>
              <rect x="1660" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(92)}></rect>
              <rect x="1660" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(94)}></rect>
              <rect x="1660" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(96)}></rect>
              <rect x="1729" y="673" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(105)}></rect>
              <rect x="1728" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(103)}></rect>
              <rect x="1727" y="808" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(101)}></rect>
              <rect x="1865" y="669" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(106)}></rect>
              <rect x="1863" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(104)}></rect>
              <rect x="1865" y="810" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(102)}></rect>
              <rect x="1932" y="669" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(115)}></rect>
              <rect x="1931" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(113)}></rect>
              <rect x="1931" y="806" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(111)}></rect>
              <rect x="2067" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(116)}></rect>
              <rect x="2067" y="743" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(114)}></rect>
              <rect x="2068" y="805" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(112)}></rect>
              { /*<rect x="783" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(62)}></rect>  Phone */}
              {/*<rect x="1660" y="876" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(63)}></rect> sonder */}
              {/*<rect x="1727" y="877" fill="#fff" opacity="0" width="53" height="50" onClick={() => setSeat(64)}></rect> sonder */}
              <rect x="157" y="789" fill="#fff" opacity="0" width="60" height="89" onClick={previous_wagon}></rect>
              <rect x="2346" y="788" fill="#fff" opacity="0" width="58" height="92" onClick={next_wagon}></rect>
              <rect x="1962" y="1126" fill="#fff" opacity="0" width="398" height="90" onClick={() => setSeat(65)}></rect>
              {/* <rect x="1255" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(66)}></rect> {/* sonder */}
              {/* <rect x="1866" y="244" fill="#fff" opacity="0" width="64" height="62" onClick={() => setSeat(67)}></rect>
              <rect x="1952" y="246" fill="#fff" opacity="0" width="60" height="58" onClick={() => setSeat(68)}></rect>
              <rect x="2034" y="244" fill="#fff" opacity="0" width="62" height="62" onClick={() => setSeat(69)}></rect>
              <rect x="2114" y="244" fill="#fff" opacity="0" width="64" height="62" onClick={() => setSeat(70)}></rect>
              <rect x="2314" y="114" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(71)}></rect> sonder */}
              {/* <rect x="2196" y="242" fill="#fff" opacity="0" width="166" height="64" onClick={() => setSeat(72)}></rect>  Auswahl bestätigenen Button */}
              </svg>) : (
            /* image 2 */
            <svg className='imageMap' version="1.1" xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 2558 1331">
            <image width="2558" height="1331" xlinkHref={Wagon2}></image>
              <rect x="311" y="675" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(15)}></rect>
              <rect x="444" y="672" fill="#fff" opacity="0" width="54" height="51" onClick={() => setSeat(74)}></rect>
              <rect x="310" y="742" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(75)}></rect>
              <rect x="309" y="943" fill="#fff" opacity="0" width="54" height="50" onClick={() => setSeat(76)}></rect>
              <rect x="445" y="741" fill="#fff" opacity="0" width="51" height="53" onClick={() => setSeat(77)}></rect>
              <rect x="378" y="943" fill="#fff" opacity="0" width="50" height="51" onClick={() => setSeat(78)}></rect>
              <rect x="378" y="876" fill="#fff" opacity="0" width="52" height="50" onClick={() => setSeat(79)}></rect>
              <rect x="580" y="741" fill="#fff" opacity="0" width="52" height="50" onClick={() => setSeat(80)}></rect>
              <rect x="580" y="674" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(81)}></rect>
              <rect x="580" y="943" fill="#fff" opacity="0" width="51" height="52" onClick={() => setSeat(82)}></rect>
              <rect x="646" y="741" fill="#fff" opacity="0" width="54" height="51" onClick={() => setSeat(83)}></rect>
              <rect x="378" y="740" fill="#fff" opacity="0" width="51" height="53" onClick={() => setSeat(84)}></rect>
              <rect x="310" y="876" fill="#fff" opacity="0" width="50" height="52" onClick={() => setSeat(85)}></rect>
              <rect x="445" y="943" fill="#fff" opacity="0" width="51" height="53" onClick={() => setSeat(86)}></rect>
              <rect x="444" y="876" fill="#fff" opacity="0" width="51" height="53" onClick={() => setSeat(87)}></rect>
              <rect x="646" y="944" fill="#fff" opacity="0" width="52" height="50" onClick={() => setSeat(88)}></rect>
              <rect x="647" y="876" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(89)}></rect>
              <rect x="714" y="674" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(90)}></rect>
              <rect x="647" y="672" fill="#fff" opacity="0" width="52" height="53" onClick={() => setSeat(91)}></rect>
              <rect x="714" y="876" fill="#fff" opacity="0" width="52" height="51" onClick={() => setSeat(92)}></rect>
              <rect x="715" y="739" fill="#fff" opacity="0" width="51" height="53" onClick={() => setSeat(93)}></rect>
              <rect x="579" y="873" fill="#fff" opacity="0" width="53" height="55" onClick={() => setSeat(94)}></rect>
              <rect x="849" y="740" fill="#fff" opacity="0" width="52" height="53" onClick={() => setSeat(95)}></rect>
              <rect x="849" y="673" fill="#fff" opacity="0" width="52" height="50" onClick={() => setSeat(96)}></rect>
              <rect x="984" y="741" fill="#fff" opacity="0" width="52" height="52" onClick={() => setSeat(97)}></rect>
              <rect x="917" y="673" fill="#fff" opacity="0" width="51" height="51" onClick={() => setSeat(98)}></rect>
              <rect x="917" y="943" fill="#fff" opacity="0" width="52" height="53" onClick={() => setSeat(99)}></rect>
              <rect x="916" y="737" fill="#fff" opacity="0" width="53" height="56" onClick={() => setSeat(100)}></rect>
              <rect x="849" y="876" fill="#fff" opacity="0" width="52" height="51" onClick={() => setSeat(101)}></rect>
              <rect x="849" y="943" fill="#fff" opacity="0" width="52" height="52" onClick={() => setSeat(102)}></rect>
              <rect x="917" y="875" fill="#fff" opacity="0" width="51" height="52" onClick={() => setSeat(103)}></rect>
              <rect x="985" y="876" fill="#fff" opacity="0" width="51" height="51" onClick={() => setSeat(104)}></rect>
              <rect x="984" y="943" fill="#fff" opacity="0" width="52" height="52" onClick={() => setSeat(105)}></rect>
              <rect x="1120" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(106)}></rect>
              <rect x="1119" y="874" fill="#fff" opacity="0" width="52" height="53" onClick={() => setSeat(107)}></rect>
              <rect x="1188" y="742" fill="#fff" opacity="0" width="50" height="51" onClick={() => setSeat(108)}></rect>
              <rect x="1120" y="944" fill="#fff" opacity="0" width="50" height="51" onClick={() => setSeat(109)}></rect>
              <rect x="1187" y="674" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(110)}></rect>
              <rect x="1255" y="741" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(111)}></rect>
              <rect x="1323" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(112)}></rect>
              <rect x="1253" y="672" fill="#fff" opacity="0" width="54" height="50" onClick={() => setSeat(113)}></rect>
              <rect x="1323" y="670" fill="#fff" opacity="0" width="50" height="55" onClick={() => setSeat(114)}></rect>
              <rect x="1323" y="740" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(115)}></rect>
              <rect x="1458" y="674" fill="#fff" opacity="0" width="51" height="50" onClick={() => setSeat(116)}></rect>
              <rect x="1458" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(117)}></rect>
              <rect x="1526" y="741" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(118)}></rect>
              <rect x="1526" y="808" fill="#fff" opacity="0" width="50" height="51" onClick={() => setSeat(119)}></rect>
              <rect x="1526" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(120)}></rect>
              <rect x="1661" y="739" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(121)}></rect>
              <rect x="1660" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(122)}></rect>
              <rect x="1457" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(123)}></rect>
              <rect x="1727" y="807" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(124)}></rect>
              <rect x="1728" y="740" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(125)}></rect>
              <rect x="1660" y="808" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(126)}></rect>
              <rect x="1727" y="672" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(127)}></rect>
              <rect x="1860" y="667" fill="#fff" opacity="0" width="52" height="57" onClick={() => setSeat(128)}></rect>
              <rect x="1860" y="741" fill="#fff" opacity="0" width="53" height="50" onClick={() => setSeat(129)}></rect>
              <rect x="1863" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(130)}></rect>
              <rect x="1931" y="805" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(131)}></rect>
              <rect x="1962" y="1124" fill="#fff" opacity="0" width="400" height="94" onClick={() => setSeat(132)}></rect>
              <rect x="158" y="788" fill="#fff" opacity="0" width="56" height="90" onClick={previous_wagon}></rect>
              <rect x="2344" y="786" fill="#fff" opacity="0" width="64" height="94" onClick={next_wagon}></rect>
              <rect x="1187" y="807" fill="#fff" opacity="0" width="52" height="53" onClick={() => setSeat(133)}></rect>
              <rect x="1255" y="809" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(134)}></rect>
              <rect x="2196" y="246" fill="#fff" opacity="0" width="164" height="58" onClick={() => setSeat(135)}></rect>
              <rect x="2034" y="242" fill="#fff" opacity="0" width="60" height="64" onClick={() => setSeat(136)}></rect>
              <rect x="2116" y="238" fill="#fff" opacity="0" width="60" height="66" onClick={() => setSeat(137)}></rect>
              <rect x="2316" y="112" fill="#fff" opacity="0" width="50" height="50" onClick={() => setSeat(138)}></rect>
          </svg>)}
      </div>
    </div>
  )
}

export default SeatChoice