import { useState } from 'react'

const services = [
  ['Guarding', 'Trained officers for offices, warehouses and retail sites, day and night.'],
  ['Video surveillance', 'Camera installation and live monitoring from our control room.'],
  ['Access control', 'Badges, visitor registration and entry logs for every door.'],
  ['Alarm response', 'A patrol is sent to your site when an alarm is confirmed.'],
]

export default function App() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <header>
        <strong>Sentinel Security</strong>
        <nav><a href="#services">Services</a><a href="#contact">Contact</a></nav>
      </header>

      <section className="hero">
        <h1>Your site, watched all night.</h1>
        <p>Guards, cameras and access control for businesses, managed by one team.</p>
        <a className="button" href="#contact">Request a site visit</a>
      </section>

      <section id="services">
        <h2>Services</h2>
        <dl>
          {services.map(([name, text]) => (
            <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>

      <section id="contact">
        <h2>Request a site visit</h2>
        {sent ? (
          <p role="status">This is a demo form, so your request was not sent.</p>
        ) : (
          <form onSubmit={submit}>
            <label>Name<input required /></label>
            <label>Email<input type="email" required /></label>
            <label>What do you need to protect?<textarea rows="4" required /></label>
            <button className="button">Send request</button>
          </form>
        )}
      </section>

      <footer>© {new Date().getFullYear()} Sentinel Security</footer>
    </>
  )
}
