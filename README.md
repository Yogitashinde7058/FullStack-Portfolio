# Full Stack Developer Portfolio

**Portfolio:** https://full-stack-portfolio-sage.vercel.app/

## Run locally
Requires Node.js 18+.
1. Run `npm install` in the root folder.
2. Copy `backend/.env.example` to `backend/.env`.
3. Copy `frontend/.env.example` to `frontend/.env`.
4. Run `npm run dev`.
5. Open `http://localhost:5173`.

The contact form sends email only after SMTP credentials are configured in `backend/.env`. Never commit `.env` files.

## Deploy
**Backend (Render):** Create a Web Service, root directory `backend`, build command `npm install`, start command `npm start`. Set `FRONTEND_URL` to the deployed Vercel site. Configure SMTP variables if you want contact messages delivered by email.

**Frontend (Vercel):** Import the repository, set root directory `frontend`, build command `npm run build`, output directory `dist`. Set `VITE_API_URL` to the deployed backend base URL (without `/api`), then redeploy.

## Personalize before publishing
Replace `your-email@example.com`, the LinkedIn placeholder, and your name if needed. Add your resume PDF in `frontend/public/resume.pdf` if you want a download link. Check that project descriptions and technology lists accurately reflect your work.
