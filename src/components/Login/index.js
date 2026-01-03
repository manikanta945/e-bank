import './index.css'

import {Redirect} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'

class Login extends Component {
  state = {userId: '', pin: '', isError: false, error: ''}

  submitBtn = async event => {
    event.preventDefault()
    const {userId, pin} = this.state
    const userDetails = {user_id: userId, pin}
    const url = 'https://apis.ccbp.in/ebank/login'
    const option = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const request = await fetch(url, option)
    const data = await request.json()

    if (request.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = error => {
    this.setState({isError: true, error})
  }

  inputId = event => {
    this.setState({userId: event.target.value})
  }

  inputPin = event => {
    this.setState({pin: event.target.value})
  }

  render() {
    const {userId, pin, isError, error} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg-container">
        <form className="bg-blue" onSubmit={this.submitBtn}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/ebank-login-img.png"
            alt="website login"
            className="login-img"
          />
          <div className="data">
            <h1>Welcome Back!</h1>
            <label htmlFor="user" className="lab">
              User ID
            </label>
            <br />
            <input
              id="user"
              type="text"
              value={userId}
              onChange={this.inputId}
            />
            <br />
            <br />
            <label htmlFor="pin" className="lab">
              PIN
            </label>
            <br />
            <input
              id="pin"
              type="password"
              value={pin}
              onChange={this.inputPin}
            />
            <br />
            <br />
            <button className="btn" type="submit">
              Login
            </button>
            {isError && <p className="red">{error}</p>}
          </div>
        </form>
      </div>
    )
  }
}

export default Login
