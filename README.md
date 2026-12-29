# Ry Reign Portfolio

My portfolio site for software engineering and IT opportunities. It includes project details, education, skills, and a contact form. The interactive Spider-Man mask is rendered in 3D.

**Live site:** https://ryreign.vercel.app

**Contact:** riyawatkins718@gmail.com · [LinkedIn](https://www.linkedin.com/in/rywat)

## Features

- Interactive 3D mask that rotates when dragged
- Project previews and links to live sites and source code
- Education and technical skills sections
- Contact form that opens the visitor's email app

## Tech stack

- React and Tailwind CSS
- shadcn/ui components and Lucide icons
- Google model-viewer for the 3D mask
- Vercel for hosting

Project details, education, skills, and contact information are in `frontend/src/data/content.js`. Page headings and layout are in the components under `frontend/src/components`.

## Run it yourself

```bash
cd frontend
yarn install
yarn start      # http://localhost:3000
yarn build      # static site in frontend/build
```

To deploy your own copy on Vercel: import the repo, set the Root Directory to `frontend`, and deploy. The build settings are already in `frontend/vercel.json`.

## Credits

3D mask: this work is based on ["Spider-Man Mask (PS4)"](https://sketchfab.com/3d-models/spider-man-mask-ps4-33c0495b85824c7995b1baf044b7d2fa) by [jerrylxia](https://sketchfab.com/jerrylxia), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
