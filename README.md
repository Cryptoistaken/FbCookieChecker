# FB Cookie Checker

A simple terminal script to check the status of Facebook cookies using a remote API.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

## Setup

1. Clone or download this repository.
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Open `index.js` and add your API key to the `API_KEY` variable:
   ```javascript
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

## Usage

Start the script:

```bash
npm start
```

Or run directly:

```bash
node index.js
```

Follow the prompt:
1. Paste your Facebook cookie string and press Enter.
2. The script will display the cookie status.
3. Type `exit` and press Enter to quit the script.
