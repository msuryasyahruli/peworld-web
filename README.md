<br />
<p align="center">
  <div align="center">
    <img height="150" src="https://cdn.discordapp.com/attachments/1118733891738554480/1147830303457550416/Screenshot_120-removebg-preview.png" alt="blanja" border="0"/>
  </div>
  <h3 align="center">Peworld</h3>
  <p align="center">
    <a href="https://github.com/msuryasyahruli/peworld-web"><strong>Explore the docs »</strong></a>
    <br />
    <a href="https://peworld-hirejob-web.vercel.app/">View Demo</a>
    ·
    <a href="https://backend-peworld.vercel.app/">Api Demo</a>
  </p>
</p>

<!-- TABLE OF CONTENTS -->

## Table of Contents

- [Table of Contents](#table-of-contents)
- [About The Project](#about-the-project)
  - [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Setup .env](#setup-env)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [Related Project](#related-project)
- [Contact](#contact)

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

This is an example of how to list things you need to use the software and how to install them.

- [Node.Js](https://nodejs.org/en/download/)
- [Bootstrap Css](https://getbootstrap.com/)
- [NextJS](https://nextjs.org/)

### Installation

- Clone This Front End Repo

```
git clone https://github.com/msuryasyahruli/peworld-web
```

- Go To Folder Repo

```
cd peworld-web
```

- Install Module

```
npm install
```

- <a href="#setup-env">Setup .env</a>
- Type ` npm run start` To Start Website
- Type ` npm run production` To Start Production

### Setup .env

Create .env file in your root project folder.

```
NEXT_PUBLIC_API = [BACKEND_URL]
```

<!-- ROADMAP -->

## Screenshots

<table>
 <tr>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/register-worker.png"  border="0" border="0" alt="1" /></td>
    <td> <img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/register-recruiter.png" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td>Register as worker</td>
    <td>Register as recruiter</td>
  </tr>
  <tr>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/login-worker.png"  border="0" border="0" alt="1" /></td>
    <td> <img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/login-recruiter.png" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td>Login as worker</td>
    <td>Login as recruiter</td>
  </tr>
   <tr>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/landingPage-.png"  border="0" border="0" alt="1" /></td>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/home-.png" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td>Landing Page</td>
    <td>Home Page</td>
  </tr>
   <tr>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/profile-worker.png"  border="0" border="0" alt="1" /></td>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/profile-recruiter.png" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td>Profile as worker</td>
    <td>Profile as recruiter</td>
  </tr>
   <tr>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/profile-edit-worker.png"  border="0" border="0" alt="1" /></td>
    <td><img width="350px" src="https://github.com/msuryasyahruli/peworld-web/blob/master/scrnsht/profile-edit-recruiter.png" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td>Edit profile worker</td>
    <td>Edit profile recuiter</td>
  </tr>
<!--    <tr>
    <td><img width="350px" src=""  border="0" border="0" alt="1" /></td>
    <td><img width="350px" src="" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td></td>
    <td></td>
  </tr>
   <tr>
    <td><img width="350px" src=""  border="0" border="0" alt="1" /></td>
    <td><img width="350px" src="" \ border="0"  border="0"  border="0"  alt="2" /></td>
  </tr>
   <tr>
    <td></td>
    <td></td>
  </tr> -->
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

:rocket: [`Backend Peworld`](https://github.com/msuryasyahruli/backend-peworld-web)

:rocket: [`Frontend Peworld`](https://github.com/msuryasyahruli/peworld-web)

:rocket: [`Demo Peworld`](https://peworld-hirejob-web.vercel.app/)
Project Link: [https://github.com/msuryasyahruli/peworld-web](https://github.com/msuryasyahruli/peworld-web)
