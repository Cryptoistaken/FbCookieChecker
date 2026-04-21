const fetch = require("node-fetch");
const readline = require("readline");

const API_KEY = "";
const CHECKER_URL = "https://fbcookiechecker.vercel.app/api/check";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("FB Cookie Checker Terminal Script\n");

const prompt = () => {
  rl.question("Enter Cookie > ", async (input) => {
    const cookie = input.trim();

    if (cookie.toLowerCase() === "exit") {
      rl.close();
      return;
    }

    if (!cookie || cookie.length < 10) {
      console.log("Invalid cookie.\n");
      prompt();
      return;
    }

    process.stdout.write("Checking cookie...");

    try {
      const response = await fetch(CHECKER_URL, {
        method: "POST",
        headers: {
          accept: "*/*",
          "content-type": "application/json",
          "x-api-key": API_KEY,
          "cache-control": "no-cache",
          pragma: "no-cache",
        },
        body: JSON.stringify({ cookie }),
      });

      const data = await response.json();

      process.stdout.clearLine();
      process.stdout.cursorTo(0);

      if (
        !data.ok ||
        data.creditsRemaining === 0 ||
        data.result === undefined
      ) {
        if (data.creditsRemaining === 0 || !data.ok) {
          console.log("API Credits Exhausted\n");
          prompt();
          return;
        }
      }

      const status = data.result?.status || "UNKNOWN";
      console.log(`Status: ${status}\n`);
    } catch (error) {
      process.stdout.clearLine();
      process.stdout.cursorTo(0);
      console.log("Error checking cookie.\n");
    }

    prompt();
  });
};

prompt();
