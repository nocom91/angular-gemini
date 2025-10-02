# Angular Gemini

This project is an AI-powered web application built with Angular and Gemini, based on the article ["Building AI Powered Apps with Angular and Gemini"](https://www.angularspace.com/building-ai-powered-apps-with-angular-and-gemini/).

## Features

- Generate AI text responses using Gemini models
- List available Gemini models
- Modern Angular 20+ standalone components

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Environment Variables

Configuration for Gemini API is managed using environment variables.  
Copy `.env.example` to `.env` and set your Gemini API key:

```sh
cp .env.example .env
```

Edit `.env` and replace the placeholder with your actual API key:

```
GEMINI_API_KEY=your-gemini-api-key-here
```

> **Note:** The `.env.example` file provides the required variable names and format.

## Getting Started

### 1. Clone the repository

```sh
git clone https://github.com/your-username/angular-gemini.git
cd angular-gemini
```

### 2. Install dependencies

```sh
npm install
```

### 3. Set up environment variables

See the [Environment Variables](#environment-variables) section above.

### 4. Run the server (Gemini API backend)

```sh
node server.js
```

The server will start on [http://localhost:3000](http://localhost:3000).

### 5. Run the Angular client application

```sh
npm start
```
or
```sh
ng serve
```

The client will be available at [http://localhost:4200](http://localhost:4200).

## Usage

- Open [http://localhost:4200](http://localhost:4200) in your browser.
- Enter a prompt to generate AI text.
- View available Gemini models.

## Reference

This project is based on the tutorial:  
["Building AI Powered Apps with Angular and Gemini"](https://www.angularspace.com/building-ai-powered-apps-with-angular-and-gemini/)

## License

MIT
