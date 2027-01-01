# The feedback box

Notes from `src/feedback.html` go into a private Google spreadsheet, through the small script in `Code.gs`. Only people the spreadsheet is shared with can read them. Nothing in this folder goes online with the site.

Until the address in step 5 is filled in, the page says it isn't open yet and no other page links to it.

## Set it up (a grown-up, about 10 minutes)
1. Make a new [Google spreadsheet](https://sheets.new). Name it "Talons United feedback" and don't share it publicly.
2. In it, open **Extensions > Apps Script**. Replace what's there with everything in `Code.gs`, and save.
3. Choose **Deploy > New deployment**, and pick **Web app** as the type. Set **Execute as** to **Me** and **Who has access** to **Anyone**. If "Anyone" isn't offered, a work or school account is blocking it, so use a personal Google account.
4. Choose **Deploy** and allow access when Google asks. Google may warn that it hasn't verified the app. That is expected for a script you made yourself: choose **Advanced**, then **Go to** the project. Copy the **Web app URL**, which ends in `/exec`.
5. Put that address between the quotes of `FEEDBACK_ADDRESS` at the top of `src/js/ui.js`. It is fine for the address to be public, because it can only add notes, not read them.
6. Send a test note from the page and check that it appears in the spreadsheet.

Then look at the spreadsheet regularly. Google probably won't email you about new notes, because the script adds them as you.

## Good to know
- Each note has the time, what kind it is, the part of the site and the words. Nothing about who sent it is saved.
- The page and the script both try to turn away notes with an email address, a web link or a phone number. They miss some, and can't spot a name or a school. The site promises parents that you delete any you see.
- The script takes at most 200 notes a day, so a robot can't fill the spreadsheet. A robot could use up a day's notes, and the page then asks fans to try tomorrow.
- After changing `Code.gs`, use **Deploy > Manage deployments > Edit > New version**, which keeps the same address.
- To close the box, empty `FEEDBACK_ADDRESS`, then archive the deployment.
