import './Copyright.css'

function Copyright() {
  return (
    <footer className="copyright" suppressHydrationWarning>
      © {new Date().getFullYear()} Lucas Filla
    </footer>
  )
}

export default Copyright
