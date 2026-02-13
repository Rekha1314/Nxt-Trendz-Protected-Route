import {Switch, Route} from 'react-router-dom'
// eslint-disable-next-line import/extensions
import {SpeedInsights} from '@vercel/speed-insights/dist/react/index.js'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import Cart from './components/Cart'
import NotFound from './components/NotFound'

import './App.css'

const App = () => (
  <>
    <Switch>
      <Route exact path="/login" component={LoginForm} />
      <Route exact path="/" component={Home} />
      <Route exact path="/products" component={Products} />
      <Route exact path="/cart" component={Cart} />
      <Route component={NotFound} />
    </Switch>
    <SpeedInsights />
  </>
)

export default App
