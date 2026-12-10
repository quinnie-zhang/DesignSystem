# SGDS library for OutSystems ODC: setup guide

This kit turns the Singapore Government Design System (SGDS) web components, v3.33.0, into one ODC
library that any of your ODC apps can use.

Menu names below are as I understand ODC Studio; if a label differs slightly in your version, look
for the closest match. The JavaScript and CSS in this kit were tested in a browser by simulating how
ODC runs JavaScript nodes, but not inside ODC itself.

## What's in the kit

| File | Where it goes in ODC |
|------|----------------------|
| `scripts/sgds.js` | Library → Interface → Scripts (all SGDS components) |
| `theme/sgds-theme.css` | Library → Theme style sheet (SGDS colours, spacing, fonts; day and night) |
| `blocks/SGDS_Component.OnReady.js` | JavaScript node in the block's **OnReady** |
| `blocks/SGDS_Component.OnParametersChanged.js` | JavaScript node in the block's **OnParametersChanged** |
| `actions/SGDS_SetNightMode.js` | JavaScript node in a public client action |
| `actions/SGDS_CallMethod.js` | JavaScript node in a public client action |
| `LICENSE-SGDS.txt` | SGDS's MIT licence; keep it with the library |

Instead of one block per component, the library has **one block, `SGDS_Component`, that can show
any SGDS component**. You tell it the tag name (for example `sgds-button`) and its settings.

---

## Step 1: Create the library

1. Open **ODC Studio** and sign in.
2. Click **Create** → **Library**. Name it `SGDS_Lib`.

## Step 2: Add the SGDS script

1. Open the **Interface** tab → right-click **Scripts** → **Import Script**.
2. Choose `scripts/sgds.js`. Leave its name as `sgds`.

## Step 3: Add the theme

1. In the **Interface** tab, open **Themes**. Use the library's theme, or create one named `SGDS`.
2. Open its **Style Sheet** editor and paste the **whole** of `theme/sgds-theme.css`.
   - Don't use `@import` in ODC style sheets; this file is already merged so you don't need it.
3. Set **Public** = **Yes** on the theme.

## Step 4: Build the `SGDS_Component` block

1. **Interface** tab → right-click **UI Flows** (or the library's main flow) → **Add Block**.
   Name it `SGDS_Component`. Set **Public** = **Yes**.
2. Select the block. In its properties, add `sgds` to **Required Scripts**.
3. Drag a **Container** into the block. Set its **Name** to `Host`.
4. Add **input parameters** (all **Text**):

   | Name | Mandatory | Example |
   |------|-----------|---------|
   | `TagName` | Yes | `"sgds-button"` |
   | `Attributes` | No | `"{""variant"":""outline"",""size"":""sm""}"` |
   | `Content` | No | `"Submit"` |
   | `ListenTo` | No | `"sgds-change,sgds-input"` |

   In OutSystems text expressions, a quote inside a string is written as two quotes (`""`).

5. Add an **event** named `OnEvent` with three Text inputs: `EventName`, `Value`, `Detail`.
6. Add a **client action** named `HandleEvent` with three Text inputs: `EventName`, `Value`,
   `Detail`. Inside it, add a **Trigger Event** node that triggers `OnEvent`, passing the three inputs.
7. Add the **OnReady** event handler (block properties → Events → OnReady → New Client Action):
   - Drag in a **JavaScript** node and paste `blocks/SGDS_Component.OnReady.js`.
   - Add JavaScript node inputs (all Text) and set them:
     `HostId` = `Host.Id`, `TagName` = `TagName`, `Attributes` = `Attributes`,
     `Content` = `Content`, `ListenTo` = `ListenTo`.
   - The script calls `$actions.HandleEvent(...)`, which is the client action from step 6.
8. Add the **OnParametersChanged** handler the same way:
   - JavaScript node with `blocks/SGDS_Component.OnParametersChanged.js`.
   - Inputs: `HostId` = `Host.Id`, `Attributes` = `Attributes`, `Content` = `Content`.

## Step 5: Add two helper actions

Create two **client actions** in the library, each with **Public** = **Yes**:

- **`SGDS_SetNightMode`**: input `Night` (Boolean). JavaScript node with
  `actions/SGDS_SetNightMode.js`, input `Night` = `Night`.
- **`SGDS_CallMethod`**: inputs `ElementId` and `Method` (Text). JavaScript node with
  `actions/SGDS_CallMethod.js`, inputs `ElementId` = `ElementId`, `Method` = `Method`.
  Use it to open and close modals, drawers and toasts.

## Step 6: Publish

Click **1-Click Publish**. Fix any errors it reports, then publish again.

## Step 7: Use it in an app

1. Open your app → **Manage Dependencies** (the plug icon) → choose `SGDS_Lib` → tick the
   `SGDS` theme, the `SGDS_Component` block and the two actions → **Apply**.
2. Set the app's theme to `SGDS`, or make `SGDS` the **base theme** of your own theme.
3. Drag `SGDS_Component` onto a screen and fill in its inputs. See the examples below.

---

## Examples

Write these values in the block's input properties.

**Masthead** (top of every Singapore Government site)

- TagName: `"sgds-masthead"`

**Button**

- TagName: `"sgds-button"`
- Attributes: `"{""variant"":""outline""}"`
- Content: `"Submit"`
- ListenTo: `"click"`, then handle **OnEvent** on the screen.

**Button that turns disabled from a screen variable**

- Attributes: `"{""disabled"":" + If(IsSaving, "true", "false") + "}"`

`true` adds the attribute and `false` removes it. When `IsSaving` changes, OnParametersChanged
updates the button.

**Text input that saves what the user types**

- TagName: `"sgds-input"`
- Attributes: `"{""label"":""Full name"",""hintText"":""As shown on NRIC""}"`
- ListenTo: `"sgds-input"`
- OnEvent → assign `Value` to a screen variable such as `FullName`.

**Select**

- TagName: `"sgds-select"`
- Attributes: `"{""label"":""Housing type"",""placeholder"":""Select""}"`
- Content: `"<sgds-select-option value=""hdb"">HDB flat</sgds-select-option><sgds-select-option value=""condo"">Condominium</sgds-select-option>"`
- ListenTo: `"sgds-change"`

**Accordion**

- TagName: `"sgds-accordion"`
- Content: `"<sgds-accordion-item open><div slot=""header"">Eligibility</div><div slot=""content"">Citizens aged 21 and above.</div></sgds-accordion-item>"`

**Modal opened by a button**

1. A `SGDS_Component` with TagName `"sgds-modal"`, Attributes `"{""id"":""confirm-modal""}"`,
   Content `"<h2 slot=""title"">Confirm</h2>Are you sure?"`.
2. On your button's click, call `SGDS_CallMethod` with ElementId `"confirm-modal"`, Method `"show"`.

**Night mode switch**

Call `SGDS_SetNightMode` with `Night` = `True` or `False`.

The markup for every component is in the showcase's **View code** panels
(`sgds-showcase/index.html` in this repo, or `sgds-showcase-cdn/index.html` once that rename is merged).

---

## Things to know

- **Content is inserted as HTML.** Only put fixed markup you wrote in `Content`. Never put text typed
  by users there directly, because it could inject scripts. Pass user data through `Attributes` instead.
- **Forms:** SGDS fields live in their own shadow DOM, so OutSystems built-in form validation doesn't
  see them. Read values through `OnEvent` and validate in your client action.
- **Events to listen for:** most inputs emit `sgds-input` (each keystroke) and `sgds-change`
  (committed). Modals and drawers emit `sgds-show`, `sgds-after-show`, `sgds-hide`, `sgds-after-hide`.
- **Upgrading SGDS:** replace `sgds` under Scripts and the theme style sheet with files from a newer
  release, then republish. Every app using the library gets the update.
- **Avatar** and **Status Dot** are not in SGDS v3.33.0, so those tags won't work yet.
