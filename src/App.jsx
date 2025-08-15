import './App.css'
import Card from './Components/Card/Card.jsx'
import Header from './Components/Header/Header.jsx'
import SubHeader from './Components/SubHeader/SubHeader.jsx'
import Title from './Components/Title/Title.jsx'
import { WebsiteEssentialsObj, DomainNameObj, WebsiteInspiration } from './cardObjects.js'
import {useState} from "react"

function App() {
  const [activePage, setActivePage] = useState("Website Essentials");

  const cardObj = [
    {
      name: "Website Essentials",  
      obj: WebsiteEssentialsObj
    },
    {
      name: "Domain name & setup",
      obj: DomainNameObj
    },
    {
      name: "Website inspiration",
      obj: "Hi"
    },
  ]

  const obj = cardObj.find(item => item.name === activePage).obj

  const theArrayToDisplay= obj.map((card) => (
          <Card 
            key={card.id} 
            image={card.image} 
            textTitle={card.textTitle} 
          />
        ))

        console.log(obj);
  
  return (
    <div className='App'>
     <Header/>
     <SubHeader 
        pageActive={activePage} 
        setActivePage={setActivePage}
       />
     <Title 
      activePage={activePage}
      />
     <main className='cards_container'>
       { 
        theArrayToDisplay
      }
     </main>
    </div>
  )
}

export default App
