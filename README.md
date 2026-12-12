## Build and Preview
- **Node version tested:** v24.18.0
- **Install dependencies:** `npm install`
- **Build:** `npx @11ty/eleventy`
- **Preview locally:** `npx @11ty/eleventy --serve` (opens at http://localhost:8080)
- **Output folder:** `_site/`

## Rebuild Checks
**Part 1: shared layout.** The shared layout is `_includes/base.html`, which includes `_includes/header.html` and `_includes/footer.html`. To check: edit a line in `footer.html`, rebuild, and see the change on every page. EX:
- https://jamiehan-hw6.vercel.app/
- https://jamiehan-hw6.vercel.app/casestudies/
- https://jamiehan-hw6.vercel.app/contact/

**Part 2: collection.** The source is the `casestudies/` folder. Each file's front matter (`title`, `summary`, `topic`) provides content for both the index and its detail page, through `casestudies/casestudies.json` and `_includes/casestudies.html`. To check: add a new file in `casestudies/`, rebuild, and see it on the index and at its own URL:
- Index: https://jamiehan-hw6.vercel.app/casestudies/
- Example detail page: https://jamiehan-hw6.vercel.app/casestudies/cosmo-connect/ 

## Portfolio Walkthrough

### 1. Visitor Task and Design Decisions
- **Who is your site for, and what is one task a visitor comes to do?** The site is for recruiters to view my work and be interested in contacting me to learn more about my skills.
- **Starting at your deployed homepage, which links and controls would the visitor use?** The path from the homepage is to go to "Case Studies" in the nav (https://jamiehan-hw6.vercel.app/casestudies/), view one of the case studies, press the "back to all case studies" to view more or navigate to "Contact" through the nav (https://jamiehan-hw6.vercel.app/contact/). From there, users can fill out the form accordingly and view the "Best time to reach me" section
- **Why did you place the Web Component where you did? How does it help with that task?** The web component I created was the "best time to reach me section," which was placed next to the contact form. I did this because if a visitor is trying to contact me through the site, they won't really know when I will actually reply. However, by showing my current local time, they can see if it is day time and if it's appropriate to send a message. They also can guess how fast I may respond, where if it was currently midnight for me, they can guess that I won't respond until much later. This helps with providing some sort of feedback as they are filling out the contact form, even though I may not be present to respond at the moment.
- **Which files define the shared layout, page content, and component?** Files that define a shared layout include `_includes/base.html`, `header.html`, `footer.html`; the page content includes `index.html`, `casestudies.html`, `casestudies/*.html`, `contact.html`; and the component is `local-time.js`
- **What does the generator produce at build time? What happens in the browser when the visitor uses the component?** Eleventy turns the content files and layouts into static HTML in `_site/`, which includes building one page for each file in `casestudies/` (casestudies/casestudies.json gives them all the same layout and shared tag that `casestudies.html` loops to build the index). `local-time.js` fetches the time from timeapi.io, shows it, and the page button changes `data-format.` This is loaded in `contact.html`.

### 2. Testing and Failure Recovery
- **Request succeeded:** On my contact page, https://jamiehan-hw6.vercel.app/contact/, it prints the current Pacific Time when successful. An example would be "It is 1:00AM on Monday in San Diego (Pacific Time)."
- **Request blocked:** When network is offline, there is an error message, "Could not load my local time. Check your connection and try again," paired with a "Try again" button.
- **Unblocked and retried:** If a user tries again and the request is successful, the time statement will appear without reloading. 
- **JavaScript disabled:** The navigation, case study index and detail pages, and contact form still work. The local time component will look a little different. There will not be a live indicator of my local time but instead, `<noscript>` will show my time zone as text. It will say, "I'm on Pacific Time (UTC−8). Enable JavaScript to see my current local time."
- **Code or markup that handles those cases:** The `catch` block in `loadTime()` in `local-time.js`shows the error message and reveals the "Try again" button when the request fails, and clicking that button calls `loadTime()` again. The `<noscript>` in `contact.html` shows my time zone as plain text when JavaScript is off.

### 3. Fetch and Error Handling (option B)
`fetch()` only goes to `catch` for network failures, not for HTTP errors like 404 since `fetch()` counts that as a completed request. When checking `response.ok` in `loadTime()`:
```js
const response = await fetch(
  'https://timeapi.io/api/Time/current/zone?timeZone=America/Los_Angeles'
);
if (!response.ok) {
  throw new Error('Request failed with status ' + response.status);
}
```
`response.ok` is `false` for any status outside 200–299. Therefore, the code throws an error on purpose, which sends it to the same `catch` block that handles network failures. I also throw if the JSON doesn't contain a numeric `hour` and `minute`, so a bad response can't show up as "undefined:undefined". Again, `catch` block clears the saved data and allows the visitors to see the error text, "Could not load my local time. Check your connection and try again.", along with the "Try again" button. Clicking it runs `loadTime()` again without reloading the page. I was able to check the offline case on the deployed Contact page by setting dev tools Network to Offline and reloading.

### 4. The API Is Frequently Unavailable. (option A)
If the API is frequently unavailable, I would keep the component useful but showing the latest, most accurate time that was last saved instead of just showing an error. I would save the time and timestamp after each success in `localStorage`. When a failure occurs, I would show that saved timestamp as "last updated at ..." for users to see how recent the component has been working (and of course the last "good" time). For example, a time that was saved 30 minutes ago would say "Last updated 6:57PM (saved 25 minutes ago). Live time is unavailable," and would include a try again button. If no time is saved, it shows the current error message and try again button. Files I would change include `local-time.js` (`loadTime()` and `render()`), and `styles.css`. In `local-time.js`, `loadTime()` would save { hour, minute, savedAt: Date.now() } after a successful response and read it in the catch block. `render()` would take a flag for "live" or "saved" and add the label text. `styles.css` would get a style so the "saved" label looks different from live data. There is a tradeoff with this solution though; seeing the last updated time could mislead the visitor and make them assume that it is the live time. Therefore, it is important that this alternative is labeled well so users don't get confused. To test this solution, I would try to load the contact page once online, go offline, then reload and check if the labels show the time and timestamp of last updated. Offline should show the not live label and the try again button. I also would clear `localStorage` and reload offline to see if the plain error still appears.

### 5. AI Code Review
![AI Response Part 1](image.png)
![AI Response Part 2](image-1.png)
I gave the AI the loadTime() method from local-time.js, which fetches the time and shows an error message and a Try again button if the request fails. The AI said it was already easy to maintain because every fail goes to one catch block. However, it recommended to pull the URL and messages out into named constants and put them at the top of the file. This recommendation was given to streamline changing content, where developers can easily locate and change only one line on the top of the file versus searching through the code. I think my code supports this reasoning because my URL and strings are written inline inside loadTime() (lines 27-49). Changing the time zone or wording now would mean I would edit the middle of the method. Therefore, the suggested code doesn't contradict and would help me edit the content faster. I didn't paste in render() or connectedCallback() so I checked those myself, ensuring that connectedCallback() attaches the retry button's click listener once.

I would probably adopt some of the suggestions, where I would move the API URL and error text into constants at the top of the file, but leave the loading message inline. This is because that message is only used once and the constant would be unnecessary. Since my file is not that big, the problem with having extra top-level names and indirection is not major. If I had to include different time zones on various pages, I would probably use a time zone attribute instead and not use a constant. 

To test if this change is appropriate, I would make sure the contact page still shows the live time. I will then set the dev tools network to offline and confirm an error message and try again button appears (and try again after going back online still works). I would also write the URL constant to be a wrong address and see if it triggers an error. Then, I would be able to see if the constant is active and being used. Lastly, I would see if the 12/24 hour toggle still updates the displayed time through render(). 

### Extra Credit
On /casestudies/ (https://jamiehan-hw6.vercel.app/casestudies/), a visitor can filter the case studies by topic without reloading the page. The following topics are mobile, web, and product. The result has a shareable URL such as /casestudies/?topic=mobile.

**Submit handler:** In filter.js lines 55-58, `form.addEventListener('submit', ...)` runs when the visitor presses Filter. It calls `event.preventDefault()`, reads the selected topic with `new FormData(form).get('topic')`, and passes it to `loadTopic()`.

**What gets passed to `fetch()`:** `loadTopic()` sends the topic to the course endpoint:
```js
const response = await fetch(API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ inputs: { topic: topic } })
});
```
This code checks response.ok and throws an error if status is not 200. It reads the JSON with response.json() and uses the topic the endpoint shows.

**What updates result:** `showTopic(data.inputs.topic)` in `filter.js` will show and hide cards depending on if they match or not. If a card does not match a topic, it is hidden. If no card matches a topic, it writes a status message saying "No case studies match." `history.pushState()` then updates the URL, and a popstate listener restores the right view when the visitor presses Back or Forward. If the request fails, the catch block shows an error message and the Try again button.

**Outcome of no preventDefault():** `preventDefault()` prevents the page from reloading. Without it, the browser would have a default form submission and navigate to an entire page dedicated to /casestudies/?topic=.... The page would reload and cancel the in-progress `fetch()`. This would interrupt the loading, result, and error messages my code is supposed to provide. It would re-read the URL acter each time I use the filter (and reload). Cards would be filtered but it would not have a single page behavior.