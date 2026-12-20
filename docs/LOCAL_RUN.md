# Read CyberAcademy on your computer

Open [Chapter 1](http://localhost:5173/) to start with computers and virtual machines. If the page opens, you are ready. The [course outline](http://localhost:5173/course) lets you jump to any of the seven modules.

## Start the site again

1. Open the CyberAcademy folder in File Explorer. You should see `package.json`.
2. Right-click a blank area of the folder and choose **Open in Terminal**. Use PowerShell.
3. Run the following command and keep the terminal open while you read.

```powershell
npm.cmd run dev
```

4. Visit [http://localhost:5173](http://localhost:5173). Press **Ctrl+C** in the terminal to stop the server when you finish.

If the terminal cannot find npm, install a current Node.js LTS release and reopen PowerShell. If the project is a fresh copy without the `node_modules` folder, run `npm.cmd ci` once in the project folder with internet access to install the packages. This workspace already has them. If port 5173 is occupied by a running copy, open the existing page.

## Find a lesson

- Start at the top of a chapter. Pick a topic in the introduction to jump to its notes, examples and recommended sources.
- Every topic opens with a captioned diagram. Select the picture for a larger view. On a phone, swipe across a zoomed image to see the rest. **Fit diagram** shows the whole picture. Close it with **×** or **Escape**.
- The sidebar lists modules. On a phone, tap the menu in the upper left. Choose **Course outline** to browse the whole course and featured lectures.
- Press **Ctrl+K** or choose **Search**. Try “subnet”, “virtual machine” or “file integrity”. Search includes explanations, terms and lecture titles. Press **Escape** to return to reading.
- Under **Watch and read**, look for the reason a video was selected. A background lecture explains a related idea. Some topics share the same video. The written notes stand on their own.
- The embedded YouTube player opens only after you choose a video. It needs an internet connection. If the player cannot load, use **Watch on YouTube** or the linked reading. These sites are independent of CyberAcademy.
- Bookmark a topic in your browser if you want to return to it. The site has no sign-in, learner database, saved answers or progress tracking. There is no setup form and the reader ignores credential files.

## Read without internet

The notes, illustrations, fonts, examples and navigation are local. Even without internet you can read while the local server is running. The browser can also keep a static copy of the course files for offline use. This cache contains site resources. Your earlier learning records, if any, remain untouched.

After changing the course or copying it to another computer, run `npm.cmd run build` in the project folder to rebuild the static offline copy. Start the site as above and allow it to finish loading before going offline. If an older edition appears, leave the server running, close all CyberAcademy tabs and reopen the chapter. A hard refresh with **Ctrl+Shift+R** can help. Avoid clearing site data if you want to preserve records from the earlier dashboard.

## Optional local checks

The tutorial runs entirely on your computer without a database or connected account.

To check an edited copy, run `npm.cmd run validate`, `npm.cmd run lint`, `npm.cmd test` and `npm.cmd run build`. Validation checks every topic, its source links and its video recommendations. To view the production files locally, use `npm.cmd run preview` and visit [the local preview](http://localhost:4173/).

The browser checks use installed Chrome and isolated temporary profiles. With the development server running, open another terminal in this folder and run `npm.cmd run test:e2e`. To check the production preview instead, start that preview and set `$env:TEST_ORIGIN='http://localhost:4173'` in the test terminal first. Test requests to video players are intercepted locally. The tests check the links and player configuration, without streaming external media.
