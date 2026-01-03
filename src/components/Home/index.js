import './index.css'
import Cookies from 'js-cookie'

import {Component} from 'react'

class Home extends Component {
  logoutBtn = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/ebank/login')
  }
  render() {
    return (
      <div className="div">
        <div className="nav">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ebank-logo-img.png"
            alt="website logo"
            className="img-logo"
          />
          <button className="btn1" onClick={this.logoutBtn}>
            Logout
          </button>
        </div>
        <div className="div1">
          <h1>Your Flexibility, Our Excellence</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/ebank-digital-card-img.png"
            alt="digital card"
            className="img-digital"
          />
        </div>
      </div>
    )
  }
}

export default Home
