import './Title.css'

const Title = ({activePage}) => {
  const subTitle = [
    {
      name: "Website Essentials",
      text: "Experts share web design tips and simple tutorials to help you build a site that works and looks good.",
      subText: "Learn how to choose a platform, design your pages and set it up for success."
    },
    {
      name: "Domain name & setup",
      text: "Your domain is where your website's journey begins. Get tips for choosing the right one, registering it",
      subText: "and setting it up so your site runs smoothly from day one."
    },
    {
      name: "Website inspiration",
      text: "See what works and why. Explore real Wix websites by style, industry and purpose to guide your own",
      subText: "design"
    },
  ]

  return (
    <div className="title_container">
        <h1 className="title">{activePage}</h1>
        <p className="subtitle">
          {subTitle.find(item => item.name === activePage).text }
          <br/>
          {subTitle.find(item => item.name === activePage).subText }
        </p>
    </div>
  )
}

export default Title