import { Router } from 'express'
import {
  createSession,
  deleteSession,
  getSession,
  getSessions,
  updateSession,
} from '../controllers/sessionController.js'
import auth from '../middleware/auth.js'

const router = Router()

router.use(auth)
router.get('/', getSessions)
router.post('/', createSession)
router.get('/:id', getSession)
router.put('/:id', updateSession)
router.delete('/:id', deleteSession)

export default router
