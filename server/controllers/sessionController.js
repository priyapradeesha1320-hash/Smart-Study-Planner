import StudySession from '../models/StudySession.js'

export const getSessions = async (request, response, next) => {
  try {
    const sessions = await StudySession.find({ user: request.userId }).sort({
      studyDate: 1,
      reminderTime: 1,
    })
    response.json(sessions)
  } catch (error) {
    next(error)
  }
}

export const getSession = async (request, response, next) => {
  try {
    const session = await StudySession.findOne({
      _id: request.params.id,
      user: request.userId,
    })

    if (!session) {
      return response.status(404).json({ message: 'Study session not found' })
    }

    response.json(session)
  } catch (error) {
    next(error)
  }
}

export const createSession = async (request, response, next) => {
  try {
    const session = await StudySession.create({
      ...request.body,
      user: request.userId,
    })
    response.status(201).json(session)
  } catch (error) {
    next(error)
  }
}

export const updateSession = async (request, response, next) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      status,
    } = request.body
    const updates = {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      status,
    }

    Object.keys(updates).forEach((key) => {
      if (updates[key] === undefined) {
        delete updates[key]
      }
    })

    const session = await StudySession.findOneAndUpdate(
      { _id: request.params.id, user: request.userId },
      updates,
      { new: true, runValidators: true },
    )

    if (!session) {
      return response.status(404).json({ message: 'Study session not found' })
    }

    response.json(session)
  } catch (error) {
    next(error)
  }
}

export const deleteSession = async (request, response, next) => {
  try {
    const session = await StudySession.findOneAndDelete({
      _id: request.params.id,
      user: request.userId,
    })

    if (!session) {
      return response.status(404).json({ message: 'Study session not found' })
    }

    response.json({ message: 'Study session deleted' })
  } catch (error) {
    next(error)
  }
}
