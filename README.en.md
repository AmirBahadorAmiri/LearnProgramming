<p align="center">
  English | <a href="README.md"><b>Persian</b></a>
</p>

<p align="center">
  <img src="assets/logo.svg" width="300" title="LearnProgramming Logo">
</p>

# LearnProgramming (آموزش برنامه‌نویسی)
### Learn programming and web development in Persian

**LearnProgramming** is a Persian-language website for learning programming and web development. Lessons are grouped into step-by-step courses, with searchable lesson lists, syntax-highlighted code samples, and light and dark themes. Your reading progress for each language is saved in your browser.

<br>

<p align="center">
  <img width="720" alt="LearnProgramming home page with the language list and course progress bars" src="assets/screenshot/screenshot.png" />
</p>

<br>

---

<br>

## Running the Website

<p align="center"><strong>Live version:</strong></p>

<p align="center">
  <a href="https://amirbahadoramiri.github.io/LearnProgramming/">
    <img width="260" alt="Open Live Website" src="assets/live-demo-en.svg">
  </a>
</p>

<br>
<br>

**Running Locally:**

You can open `index.html` directly in your browser. To run the site through a local server instead, start the server file from the project root (the folder that contains `index.html`). The site is served at `http://localhost:10800/`, opens in your default browser, and you can stop it with `Ctrl+C` or by closing the terminal window.

**Windows:** Double-click `StartServer.exe`.

**Linux and macOS:** Open a terminal in the project folder and run:

```bash
chmod +x StartServer.sh
./StartServer.sh
```

If you'd rather not change the file permissions, `bash StartServer.sh` works as well. The script automatically uses whichever of these is available: Python 3, PHP, Ruby, Node.js, or BusyBox.

To use another port when 10800 is taken:

```bash
./StartServer.sh 10801
```

<br>

---

<br>

## License

This project is released under the **GNU General Public License v3.0**. See the `LICENSE` file for the full text.
