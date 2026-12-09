# JOE.DEV portfolio
React + Vite. Edit content in `src/data/*.js` (email and repo links live in `profile.js` and `projects.js`).

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/
    npm run preview

Resume: place your PDF at `public/resume.pdf`.

Contact form: it has no backend, so it shows an honest "not sent" notice. To send for real, point the form's submit handler at Formspree or Web3Forms.

Deploy (Vercel): push to GitHub, then vercel.com > Add New Project > import the repo. Framework preset "Vite" (build `npm run build`, output `dist`). Or run `npx vercel` in this folder.
