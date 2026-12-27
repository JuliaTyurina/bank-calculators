const cookieOptions = { httpOnly: true, sameSite: 'strict', path: '/api/admin' }

function login(req, res) {
  res.cookie('up09.jwt', req.token, { ...cookieOptions, maxAge: 60 * 60 * 1000 })
  res.json({ ok: true })
}

function logout(req, res) {
  res.clearCookie('up09.jwt', cookieOptions)
  res.json({ ok: true })
}

function sendMe(req, res) {
  res.json({ isAuth: true })
}

module.exports = { login, logout, sendMe }
