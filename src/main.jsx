import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)


//* imagining how BrowserRouter was built...
// function BrowserRouter(props) {
   // props.children = App

   // .. implementing a bunch of complex routing functionalities...

//   return props.children // <App />
// }