import jwt from 'jsonwebtoken'

const auth = (request, response, next) => {
  const authorization = request.headers.authorization

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Authentication required' })
  }

  try {
    const token = authorization.split(' ')[1]
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    request.userId = payload.userId
    next()
  } catch (_error) {
    response.status(401).json({ message: 'Invalid or expired token' })
  }
}

export default auth
