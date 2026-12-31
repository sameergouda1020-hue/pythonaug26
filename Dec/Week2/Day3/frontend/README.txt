DAY 2 REACT FRONTEND

1. Extract the contents into your existing Day2/frontend folder.
2. Open VS Code terminal in frontend.
3. Run: npm install
4. Run: npm run dev
5. Keep Django running at http://127.0.0.1:8000 and open the Vite URL shown (normally http://127.0.0.1:5173).

If the browser reports a CORS error, in backend terminal (venv active) run:
  pip install django-cors-headers
Then in config/settings.py:
- Add 'corsheaders' to INSTALLED_APPS.
- Add 'corsheaders.middleware.CorsMiddleware' near the top of MIDDLEWARE, before CommonMiddleware.
- Add:
  CORS_ALLOWED_ORIGINS = ['http://127.0.0.1:5173', 'http://localhost:5173']
Restart Django after changes.

Pages: /register, /login, /profile (protected).
