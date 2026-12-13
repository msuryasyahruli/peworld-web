<br />
<p align="center">
  <div align="center">
    <img height="50" src="./public/assets/nav/logo.png" alt="Peworld" />
  </div>
  <h3 align="center">Peworld</h3>
  <p align="center">
    <a href="https://github.com/msuryasyahruli/peworld-web"><strong>Explore the docs »</strong></a>
    <br />
    <a href="https://peworld-hirejob-web.vercel.app/">View Demo</a>
    ·
    <a href="https://backend-peworld-api-v2.vercel.app/">API Demo</a>
  </p>
</p>

<!-- TABLE OF CONTENTS -->

## Table of Contents

- [Table of Contents](#table-of-contents)
- [About The Project](#about-the-project)
- [Data Rendering Strategy](#data-rendering-strategy)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Setup .env](#setup-env)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [Related Project](#related-project)

<!-- ABOUT THE PROJECT -->

## About The Project

Peworld is a jobseeker website project that aims to assist Software Developers in finding jobs that match their skills.

On this website, job seekers can create a profile, upload their experience and portfolio. Peworld also offers a feature to connect job seekers with companies that are looking for candidates with the required skills.

One of the outstanding features of Peworld is the ability to identify the skills and interests of job seekers based on their abilities. With this information, recruiters can directly connect through the hire feature.

## Data Rendering Strategy

All application pages use the Next.js App Router. Authentication forms submit from client components. The public directory and profile pages are Server Components and use `fetch` with `cache: "no-store"` so query-dependent results and profile changes are current on each request. Directory pagination, sorting, and search are represented in the URL and retain their query parameters during navigation.

Authenticated edit-profile data remains client-fetched because authentication tokens are stored in browser local storage and are not available to server rendering. Redux has been removed; client-side mutations and authenticated data use the API client directly.

<!-- GETTING STARTED -->

## Getting Started

### Prerequisites

- [Node.js 20.9 or later and npm](https://nodejs.org/en/download/)
- The Peworld API (use the deployed API below or run the backend locally)

### Installation

Clone the frontend repository and install dependencies:

```
git clone https://github.com/msuryasyahruli/peworld-web
cd peworld-web
npm install
```

Create `.env.local` in the project root and configure `NEXT_PUBLIC_API` as described below. Start the development server with:

```bash
npm run dev
```

For production, build the app and then start the production server:

```bash
npm run build
npm start
```

### Setup .env

Create `.env.local` in the project root. The deployed backend API can be used as the value; omit a trailing slash.

```
NEXT_PUBLIC_API=https://backend-peworld-api-v2.vercel.app
```

<!-- ROADMAP -->

## Screenshots

<table>
 <tr>
    <td><img width="350px" src="./public/scrnsht/register-worker.png" alt="Register as worker" /></td>
    <td><img width="350px" src="./public/scrnsht/register-recruiter.png" alt="Register as recruiter" /></td>
  </tr>
   <tr>
    <td>Register as worker</td>
    <td>Register as recruiter</td>
  </tr>
  <tr>
    <td><img width="350px" src="./public/scrnsht/login-worker.png" alt="Login as worker" /></td>
    <td><img width="350px" src="./public/scrnsht/login-recruiter.png" alt="Login as recruiter" /></td>
  </tr>
   <tr>
    <td>Login as worker</td>
    <td>Login as recruiter</td>
  </tr>
   <tr>
    <td><img width="350px" src="./public/scrnsht/landingPage-.png" alt="Landing page" /></td>
    <td><img width="350px" src="./public/scrnsht/home-.png" alt="Home page" /></td>
  </tr>
   <tr>
    <td>Landing Page</td>
    <td>Home Page</td>
  </tr>
   <tr>
    <td><img width="350px" src="./public/scrnsht/profile-worker.png" alt="Worker profile" /></td>
    <td><img width="350px" src="./public/scrnsht/profile-recruiter.png" alt="Recruiter profile" /></td>
  </tr>
   <tr>
    <td>Profile as worker</td>
    <td>Profile as recruiter</td>
  </tr>
   <tr>
    <td><img width="350px" src="./public/scrnsht/profile-edit-worker.png" alt="Edit worker profile" /></td>
    <td><img width="350px" src="./public/scrnsht/profile-edit-recruiter.png" alt="Edit recruiter profile" /></td>
  </tr>
   <tr>
    <td>Edit profile worker</td>
    <td>Edit profile recuiter</td>
  </tr>
</table>
<!-- CONTRIBUTING -->

## Contributing

Contributions are what make the open source community such an amazing place to be learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Related Project

:rocket: [`Backend Peworld API v2`](https://github.com/msuryasyahruli/backend-peworld-api-v2)

:rocket: [`Frontend Peworld`](https://github.com/msuryasyahruli/peworld-web)

:rocket: [`Demo Peworld`](https://peworld-hirejob-web.vercel.app/)
Project Link: [https://github.com/msuryasyahruli/peworld-web](https://github.com/msuryasyahruli/peworld-web)
