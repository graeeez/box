
import './App.css'

function Main() {
  const surname = 'PASTORAL'
  const subjectCode = 'CPEITEL'

  return (
    <div className="Main">
      <Header surname={surname} />
      <Box subjectCode={subjectCode} />
    </div>
  )
}

function Header({ surname }) {
  return (
    <header className="header">
      <h1>{surname}</h1>
    </header>
  )
}

function Box({ subjectCode }) {
  return (
    <div className="rectangle">
      <p>{subjectCode}</p>
    </div>
  )
}


export default Main;