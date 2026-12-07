# Set up Google Analytics for the Makiling Botanic Gardens website

For MBG staff who manage the website. This guide creates MBG's own Google Analytics, connects it to the website and sets up the reports. Allow about 30 minutes.

**Before you start**, have ready:

- A **Google account that belongs to MBG** (not a staff member's personal one). Whoever owns this account owns the data.
- Your sign-in for the **website admin**: <https://makilingbotanicgardens.com/admin>.
- A computer with Chrome, Edge or Firefox.

**How to read the pictures:** red numbers on a picture match the numbered steps above it. The pictures were taken on 8 December 2026 in a test setup, so some names on your screen will differ. Google also changes its screens from time to time.

## Part 1. Create the account and property

Go to <https://analytics.google.com> and sign in with MBG's Google account.

### 1.1 Create the account

If this Google account has never used Analytics, click **Start measuring**. You then see the screen below. If the account already has an Analytics account for MBG, skip to 1.2.

1. Type **Makiling Botanic Gardens** as the account name.
2. The data sharing boxes are optional. The website needs none of them; leaving them all unticked keeps the data with MBG. Then scroll down and click **Next**, and continue at 1.3.

![Create an account screen](img/01-account.jpg)

### 1.2 Add a property to an existing account

1. Click the **gear icon** (Admin) at the bottom left.
2. Click **Create** at the top left.
3. Click **Property**.

![Admin page with the Create menu open](img/02-create-menu.jpg)

### 1.3 Property details

1. Property name: **Makiling Botanic Gardens**.
2. Reporting time zone: **Philippines**.
3. Currency: **Philippine Peso**.
4. Click **Next**.

![Property details form](img/03-property.jpg)

### 1.4 About the business

1. Industry category: **Travel** (the closest choice for a garden that visitors tour).
2. Business size: pick the one that matches MBG.
3. Click **Next**.

![Business details form](img/04-business.jpg)

### 1.5 Business objectives

1. Tick **Understand web and/or app traffic** and **View user engagement & retention**.
2. Click **Create**. If Google asks you to accept its terms, choose **Philippines** and accept.

![Business objectives screen](img/05-objectives.jpg)

## Part 2. Connect the property to the website address

### 2.1 Add a web stream

Right after step 1.5, Google may ask you to **choose a platform**: click **Web** and go to 2.2. Otherwise:

1. In **Admin**, open **Data collection and modification** and click **Data streams**.
2. Click **Add stream**.
3. Click **Web**.

![Data streams page with the Add stream menu](img/06-add-stream.jpg)

### 2.2 Fill in the web stream

1. Website URL: **makilingbotanicgardens.com**.
2. Stream name: **Website**.
3. Leave **Enhanced measurement** switched on.
4. Click **Create & continue**. If a window with installation code opens, close it: the website already has the code.

![Set up your web stream form](img/07-stream-form.jpg)

### 2.3 Copy your Measurement ID

1. Find the **Measurement ID**. It starts with **G-**. Copy it and keep it somewhere (a note or an email to yourself). You need it in Part 6. Do not paste it into the website yet.
2. Click the **gear icon** in the Enhanced measurement box.

A yellow "Data collection isn't active" warning is normal until Part 6 is done.

![Web stream details with the Measurement ID](img/08-measurement-id.jpg)

### 2.4 Check page changes are counted

1. Under **Page views**, click **Show advanced settings** (the picture shows it already open).
2. Make sure **Page changes based on browser history events** is ticked. The map and species pages need it.
3. Click **Save** if you changed anything. Otherwise close the panel.

![Enhanced measurement settings](img/09-history.jpg)

## Part 3. Privacy settings (required)

The privacy notice on the website promises these two settings, so please do not skip them.

### 3.1 Keep data for 14 months

1. In **Admin**, under **Data collection and modification**, click **Data retention**.
2. Under **Event data**, set Data retention to **14 months** (it starts at 2 months). Set **User data** to 14 months too.
3. Click **Save**.

![Data retention settings](img/10-retention.jpg)

### 3.2 Leave Google signals off

1. Open **Data collection** and look at **Google signals data collection**.
2. **Do not click Turn on.** A Turn on button means it is off, which is correct.

![Data collection page with Google signals off](img/11-signals.jpg)

## Part 4. Add the 12 report details (custom dimensions)

The website sends details with each action, such as which plant was opened. Reports show a detail only after you register it, and only for visits after that. This is why you do it before connecting the website.

### 4.1 Open Custom definitions

1. In **Admin**, open **Data display** and click **Custom definitions**.
2. Click **Create custom dimension**. In a new property the list is empty; the picture shows how it looks when all 12 are done.

![Custom definitions list](img/12-dimensions.jpg)

### 4.2 Fill in one dimension, then repeat

1. **Dimension name:** from the table below.
2. **Scope:** Event.
3. **Event parameter:** type it exactly as in the table, in small letters with the underscore. The description is optional.
4. Click **Save**.

![New custom dimension form](img/13-new-dimension.jpg)

Do this once for each of these 12 rows:

| Done | Dimension name | Event parameter | Description |
|---|---|---|---|
| ☐ | Booking destination | `destination` | Where Book Now led: external form or FAQ |
| ☐ | Place number | `place_number` | Number of the map place selected |
| ☐ | Place name | `place_name` | Name of the map place selected |
| ☐ | Plant ID | `plant_id` | Database id of the plant |
| ☐ | Plant name | `plant_name` | Plant shown in the pop-up |
| ☐ | Plant view source | `source` | Page the plant was opened on: map or species |
| ☐ | Model surface | `surface` | Where the 3D model was shown: map preview or plant pop-up |
| ☐ | Map 3D reason | `reason` | Why the 3D map could not show |
| ☐ | Species area | `area` | Area filter chosen on Species |
| ☐ | Species sort | `sort` | Sort order chosen on Species |
| ☐ | FAQ question | `question` | FAQ question opened |
| ☐ | Contact method | `method` | Contact link clicked: phone, Facebook or email |

## Part 5. Mark the 3 important actions (key events)

Key events are the actions MBG cares most about:

| Done | Event name | Counts when a visitor |
|---|---|---|
| ☐ | `book_now_click` | clicks Book Now |
| ☐ | `plant_view` | opens a plant |
| ☐ | `contact_click` | clicks a phone, Facebook or email link |

### 5.1 Start a new event

1. In **Admin**, under **Data display**, click **Events**.
2. Click **Create event**.

![Events page with Create event](img/14-create-event.jpg)

### 5.2 Name it and mark it

1. Type the event name, for example **book_now_click**.
2. Switch on **Mark as key event**.
3. Choose **Don't set a default key event value**. Google pre-selects a money value, so change it.
4. Leave counting on **Once per event**.

![Create an event form](img/15-key-event.jpg)

### 5.3 Finish

Scroll to the bottom of the same panel.

1. Choose **Create with code**. Google pre-selects "Create without code", so change it. You do not need to install any code.

![Create with code selected](img/16-with-code.jpg)

1. Click **Create** at the top right.

![Create button](img/16b-create.jpg)

Repeat 5.1 to 5.3 for `plant_view` and `contact_click`. When you are done:

1. All three show a star under **Key events**. The extra `purchase` row is added by Google; ignore it.

![The three key events](img/17-key-events.jpg)

## Part 6. Connect the website

1. Sign in to the website admin, open **Settings**, scroll to **Analytics** and paste your Measurement ID, replacing the old one.
2. Click **Save**. The website switches over at once.

![Website admin, Analytics setting](img/18-website.jpg)

Until now the website sent data to the developer's test property. That older data stays there and is not moved.

## Part 7. Check that it works

### 7.1 Visit the website as a visitor

1. Open <https://makilingbotanicgardens.com> in a **private window** and click **Accept** on the cookie banner. Then open the map and a plant.

![Cookie banner with Accept](img/19-accept.jpg)

### 7.2 Look at Realtime

1. In Google Analytics, click the **Reports** icon on the left.
2. Click **Realtime overview**.
3. Within a minute or two you should see at least 1 active user. Further down, **Event count by Event name** lists `page_view`.

![Realtime overview](img/20-realtime.jpg)

## If nothing shows up

| Check | What to do |
|---|---|
| Did you click **Accept**? | Visitors who decline, or ignore the banner, are never counted. |
| Ad blocker or Brave browser? | These stop Google Analytics. Try Chrome or Edge with no blocker. |
| Is the ID right? | Compare Settings on the website with the Measurement ID in step 2.3. |
| Just set up? | Wait a few minutes and refresh. Normal reports can take 24 to 48 hours. |

## Good to know

- The 12 details from Part 4 appear in reports **24 to 48 hours** later.
- Numbers are lower than real traffic, because only visitors who click Accept are counted.
- Staff who accept the banner are counted too.
- Give a second MBG person access, so the data is not tied to one login: **Admin → Account access management**.
- If MBG wants to add another tracking tool, ask the website developer first: the cookie banner and privacy notice must change.
