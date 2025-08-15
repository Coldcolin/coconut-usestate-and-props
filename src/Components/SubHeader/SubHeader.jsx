import "./SubHeader.css";
import {useState} from "react"

const SubHeader = ({pageActive, setActivePage}) => {
  const [show, setShow] = useState(false);
  
  console.log(show);
  return (
    <div className="sub_header">
        <div className="sub_header_title">Wix Blogx</div>
        <div className="sub_header_content">
            <div className="sub_header_search">
                <input/>
                <div>
                    🔍
                </div>
            </div>
            <div className="sub_header_line"></div>
            <div style={{cursor: "pointer"}} 
            onClick={()=> {
              setShow(!show);
            }}>Build your Website</div>
            <div>Grow your Business</div>
            <div className="sub_header_button">Create your Website</div>
        </div>
        {
          show ? <div className="sub_header_menu">
          <ul>
            <li
              className={pageActive === "Website Essentials" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Website Essentials")}}
            >
              Website Building</li>
            <li
              className={pageActive === "Domain name & setup" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Domain name & setup")}}
            >
              Domain name & setup</li>
            <li
              className={pageActive === "Website inspiration" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Website inspiration")}}
            >
              Website inspiration</li>
            <li
              className={pageActive === "Portfolio website" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Portfolio website")}}
            >
              Portfolio website</li>
            <li 
             className={pageActive === "Blog like pro" ? "active" : ""}
             onClick={()=> { setShow(false), setActivePage("Blog like pro")}}
            >
              Blog like pro</li>
            <li
             className={pageActive === "Wix experts guides" ? "active" : ""}
             onClick={()=> { setShow(false), setActivePage("Wix experts guides")}}
            >
              Wix experts guides </li>
            {/* <li>Resources</li> */}
          </ul>
        </div>: null
        }
        
    </div>
  )
}

export default SubHeader