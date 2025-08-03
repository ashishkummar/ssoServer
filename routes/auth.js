import express from 'express';
import { findByEmail, findById } from '../users.js';
import { generateToken } from '../utils/jwt.js';

const router = express.Router();

router.get('/login', (req, res) => {
  res.render('login', req.query);
});

router.post('/login', (req, res) => {
  const { email, password, redirect_uri, client_id } = req.body;
  const user = findByEmail(email);
  if (!user || user.password !== password) {
    return res.send("Invalid credentials");
  }
  res.redirect(`/consent?user_id=${user.id}&redirect_uri=${redirect_uri}&client_id=${client_id}`);
});

router.get('/consent', (req, res) => {
  res.render('consent', req.query);
});

router.post('/consent', (req, res) => {
  const { user_id, redirect_uri, client_id, allow } = req.body;
  if (allow !== 'yes') {
    return res.send("Access denied");
  }

  const user = findById(Number(user_id));
  const token = generateToken(user);

  // Send JWT to client app using redirect_uri
  res.send(`
    <script>
      window.opener.postMessage({ type: "SSO_RESPONSE", token: "${token}" }, "${redirect_uri}");
      window.close();
    </script>
  `);
});

export default router;
