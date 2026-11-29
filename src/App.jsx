import './App.css'

function App() {
  const title = "My project"
  const link = {
    name: "Spotify",
    href: "https://www.spotify.com"
  }
  const a = 5
  const b = 2
  const colors = ["Червоний", "Синій", "Зелений"];
  return (
    <main>
      <h1>{title}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src='https://images.unsplash.com/photo-1793330777115-b700dc68f9ed?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' alt="city picture" />
      <a href={link.href}> {link.name}</a>
      <p>Result: {a + b}</p>
      <ul>
        {colors.map((color, i) => {
          return <li key={i}>{color}</li>;
        })}
      </ul>
    </main>
  );
}

export default App
