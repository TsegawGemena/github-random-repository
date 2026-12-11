# github-random-repository
# GitHub Random Repository Finder

Discover interesting open-source projects on GitHub!

GitHub Random Repository Finder is a web application that helps developers discover random GitHub repositories based on their preferred programming language. Instead of manually searching through GitHub, users can select or enter a programming language and discover an interesting open-source project.

## Features

- **Search by Programming Language:** Find repositories based on a programming language such as JavaScript, Python, Java, C++, and more.
- **Random Repository Selection:** Automatically select a random repository from the search results.
- **Repository Information:** Display important repository details, including:
  - Repository name
  - Description
  - Programming language
  - Number of stars
  - Number of forks
- **GitHub Repository Link:** Visit the original repository directly on GitHub.
- **Find Another Repository:** Discover another random repository without submitting a new search manually.
- **Loading State:** Display a loading message while fetching repository data.
- **Error Handling:** Display useful error messages when a request fails.
- **Responsive Interface:** A dark-themed interface built with Tailwind CSS.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| JavaScript (ES6+) | Application logic and functionality |
| Tailwind CSS | Styling and responsive design |
| Webpack | Module bundling and development server |
| PostCSS | CSS processing |
| GitHub REST API | Fetching repository information |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
github-random-repository/
│
├── src/
│   ├── js/
│   │   ├── api.js
│   │   ├── repositories.js
│   │   ├── dom.js
│   │   └── main.js
│   │
│   ├── styles/
│   │   └── input.css
│   │
│   ├── assets/
│   │
│   ├── index.js
│   └── template.html
│
├── .gitignore
├── package.json
├── package-lock.json
├── postcss.config.js
├── webpack.config.js
└── README.md
```

## How It Works

The application uses the GitHub REST API to search for repositories.

1. The user enters or selects a programming language.
2. JavaScript handles the form submission.
3. The application sends a request to the GitHub repository search API.
4. The API returns a collection of matching repositories.
5. The application randomly selects one repository.
6. Repository information is displayed dynamically on the webpage.
7. The user can click **Find Another** to discover another repository.

## Application Architecture

Each JavaScript module has a specific responsibility.

### `api.js`

Responsible for communicating with the GitHub REST API.

- Sends HTTP requests using Fetch API.
- Builds search queries using URLSearchParams.
- Handles unsuccessful HTTP responses.
- Returns repository data as JSON.

### `repositories.js`

Responsible for repository-related logic.

- Selects a random repository from the returned repository array.
- Handles an empty repository array.

### `dom.js`

Responsible for updating the webpage.

- Displays repository information.
- Displays loading messages.
- Displays error messages.
- Updates the repository result section dynamically.

### `main.js`

Responsible for connecting the application components.

- Handles form submission.
- Reads the selected programming language.
- Calls the API module.
- Uses the repository selection function.
- Updates the webpage through DOM functions.
- Handles the Find Another button.

### `index.js`

The main application entry point.

- Imports the Tailwind CSS file.
- Imports the main application logic.

## GitHub API

This project uses the GitHub REST API:

**Repository Search Endpoint:**

`https://api.github.com/search/repositories`

Example search query:

`https://api.github.com/search/repositories?q=language:javascript&per_page=100`

The API provides repository information such as names, descriptions, programming languages, stars, forks, and repository URLs.

Official documentation:

[GitHub REST API – Search Repositories](https://docs.github.com/en/rest/search/search#search-repositories)

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/TsegawGemena/github-random-repository
```

### 2. Navigate to the Project Directory

```bash
cd github-random-repository
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Webpack will start the development server. Open the local URL shown in your terminal, usually:

`http://localhost:8080/`

### 5. Build for Production

To generate an optimized production build, run:

```bash
npm run build
```

The production files will be generated inside the `dist/` directory.

## How to Use

1. Open the application in your browser.
2. Enter or select a programming language.
3. Click **Find a Repository**.
4. Wait for the application to retrieve repository information.
5. Explore the displayed repository.
6. Click **View on GitHub** to visit the original project.
7. Click **Find Another** to discover another repository.

## Error Handling

The application handles different situations:

- Displays a loading message while waiting for the API response.
- Displays an error message if the API request fails.
- Handles repositories without descriptions.
- Handles repositories without a specified programming language.
- Handles empty repository results.

## Future Improvements

Possible improvements for future versions include:

- Add pagination or additional search filters.
- Allow users to filter repositories by stars.
- Add repository owner information and profile links.
- Add a copy repository URL feature.
- Add a favorites or saved repositories feature.
- Improve loading animations and error feedback.
- Add more advanced search options.

## Learning Objectives

This project was developed to practice and improve practical JavaScript development skills, including:

- Working with REST APIs.
- Using Fetch API and asynchronous JavaScript.
- Understanding promises and async/await.
- Handling form submissions and browser events.
- Manipulating the DOM dynamically.
- Organizing JavaScript code into modules.
- Using ES6 import and export.
- Styling interfaces with Tailwind CSS.
- Configuring Webpack and PostCSS.
- Handling errors and API responses.
- Using Git and GitHub for version control.

## Author

**Tsegaw Gemena**

GitHub: [https://github.com/TsegawGemena]

---

*Built with JavaScript, Tailwind CSS, Webpack, and the GitHub REST API.*