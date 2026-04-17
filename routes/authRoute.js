// import express from 'express';
// import { Login } from '../controllers/authController.js';

// const router = express.Router();

// router.post('/login', Login);

// export default router;








import express from 'express';
import { signup} from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);

export default router;