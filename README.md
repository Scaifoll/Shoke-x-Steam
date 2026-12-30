# Steam → CYBERSHOKE

Open the matching CYBERSHOKE profile straight from a Steam Community profile. The extension adds a **Перейти на Cybershoke** button below the status block.

## Load the extension

1. Download the current source tree and extract it. Use the directory containing [manifest.json](manifest.json). The older ZIP inside the repository predates this version.
2. Open `chrome://extensions`, enable Developer mode and choose **Load unpacked**.
3. Visit a Steam profile with a numeric `/profiles/` URL or a custom `/id/` URL.

[The content script](content.js) reads the numeric ID from the URL or embedded profile data. It checks for the anchor immediately and observes late DOM updates. The button opens a new tab only when clicked. The extension depends on Steam’s markup and does not use a Steam API key.

## Verify

Run `node --test` with Node.js 22. The [fixtures](test/content.test.cjs) simulate two supported URL formats and a malformed ID. Live Steam markup is outside the test.
