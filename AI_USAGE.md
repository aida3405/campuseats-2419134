# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Gemini
- What I asked for: Guidance on Vite setup, resolving Git push errors, step-by-step breakdown of commands, and component workflow.
- What I kept, changed or rejected, and why: Kept the step-by-step Git instructions and terminal commands for project initialization.
- One thing the AI got wrong and how I fixed it: AI initially suggested running a `git pull` when the remote repository had no branches yet; fixed it by skipping pull and running `git push -u origin main` directly.

## Week 2
- Tool(s): Gemini
- What I asked for: Where to put the additional code for App.jsx. How to add 'cart' state, write the 'handleAddtoCart' function.
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 3
- Tool(s): Gemini
- What I asked for: Where to put the additional code for App.jsx. How to add 'cart' state, write the 'handleAddtoCart' function.
- What I kept, changed or rejected, and why: I kept the state lifting logic for cart management, view switching (menu, cart, done) and checkout validation structure. I changed the filteredMenu logic to safely default missing spiceLevel properties to 0 using operator (item.spiceLevel !== undefined ? item.spiceLevel : 0) to ensure items from vendors without spice data, like drinks or pastries would not crash or disappear.
- One thing the AI got wrong and how I fixed it: - The error AI got wrong is placed filteredMenu above selectedVendor declaration, caused an [Uncaught ReferenceError: Cannot access 'selectedVendor' before initialization] runtime error on localhost. I fixed with reordered the variable declaration so that selectedVendor was defined using [vendors.find(...)] before filteredMenu tried to reference it.

## Week 4
- Tool(s): Gemini and DeepSeek
- What I asked for: How to migrate single page campuseats react to multipage using react router, context API and custom hooks. Also about debugging routing mismatches, component import paths and implement of personal feature which is max spice level filter
- What I kept, changed or rejected, and why: I kept the structural implementation of CartProvider using useLocalStorage to ensure cart and order states survive browser refreshes, with the nested item structure. I changed the component import paths between pages and components folder and updated order rendering to display a full breakdown of past purchases (quantity, each item totals and overall items). Last, I rejected the initial assumptions regarding flat cart array properties and keep the code strictly aligned with nested object structure required by existing data model.
- One thing the AI got wrong and how I fixed it: The thing AI got wrong is that it suggest to compare spice === setMaxSpice inside VendorPage menu filter. It makes the system compared the item's spice level against the state setter function, setMaxSpice, instead of the actual maxSpice state value. So I fixed it with the condition of spice <= maxSpice, so the range slider correctly filters items up to the selected spice level.

## Week 5
- Tool(s): Gemini
- What I asked for: I asked Gemini to help me for my personal feature, spice-level badge and filter following the requirement. only login user preference being constant while guest user preference will be reload back to the original state which is maxSpice=3. for this, need to use useLocalStorage logic to ensure correct fallback behaviors for guest users. Also, help to fix routing issues about the navigation of the page.
- What I kept, changed or rejected, and why: I kept the clauses of if (!key) return in useLocalStorage.js to prevent guests from writing preferences to localStorage. I changed the set of guest key to null so that non-authenticated sessions revert cleanly to default spice level which is 3 and operate strictly within temporary component memory. I rejected to write the code with 2 useEffect, forcing setMaxSpice(3) inside VendorPage.jsx because it caused logged in user settings to overwritten back to default level upon navigation. Also when i do write code with 2 useEffect, the navigation of the page being stuck to oldpage, need to reload before the page come to appear.
- One thing the AI got wrong and how I fixed it: Gemini initially suggested inline useEffect in VendorPage.jsx to reset state on route changed. It caused login user preference to be wiped out back to 3 whenever login user navigated between vendor menus. I fix the extra useEffect by removing it and attached key={id} to the outer wrapper container in VendorPage.jsx. this forced react to safely re-initialize the page instance upon parameter changes without destroying persistent localStorage entries for login users.

## Week 6
- Tool(s): Gemini
- What I asked for: I asked Gemini to help me wiring Firestore services which are 'src/services/vendors.js' and 'src/services/orders.js', live hooks which are 'useVendor.js' and 'useMyOrders.js', order actions which is 'OrderActions.jsx', special feature which is spice-level badge and filter feature also with M2 reflection notes because its a bit confusing.
- What I kept, changed or rejected, and why: I kept Firestore service-layer pattern ('onSnapshot', 'writeBatch', 'updateDoc', 'deleteDoc') and 'where('spiceLevel', '<=', ...)'' query in 'subscribeToMenu'. I also simplified 'VendorPage.jsx' to rely on the live Firestore query rather than extra client-side filtering.
- One thing the AI got wrong and how I fixed it: Gemini suggest overcomplicated code for VendorPage.jsx. Also left mismatched argument counts/variables ('onData is not function', 'filteredMenu is not defined' and missing 'query' and 'where' imports in 'vendors.js'), which I caught and fixed by aligning 'subscribeToMenu' to (vendorId, maxSpice, onData, onError) and import 'query' and 'where'

## Week 7
- Tool(s): Gemini, ChatGPT
- What I asked for: I asked for help to setting up Firestore Security Rules ('firestore.rules') and guiding for Rules Playground simulations. Also asked to help with building vendor dashboard 'VendorOrders.jsx' and 'MenuManager.jsx' because I get error there. I also asked help for adding 'spiceLevel' ('0'-'3') selection to 'MenuManager.jsx' which is for personal feature digit 4. And lastly helping with Week 7 reflection because I dont really understand question number 3, why hiding vendor buttons in React not enough to stop student change menu price.
- What I kept, changed or rejected, and why: I kept 'spiceLevel' in dashboard form and 'useSpiceLevel'/'SpiceFilter' not in separate file because i choose Route A. I rejected the suggestion to switching to Week 5 starter.
- One thing the AI got wrong and how I fixed it: -

## Week 8
- Tool(s): Gemini
- What I asked for: I asked for debugging 'MenuItemCard.test.jsx' failures with Vitest which are 'useCart' mock and 'onAdd' reference error. I also asked AI to help me verify B2 intentional test-failure check on 'validateCheckout'. Also help me to implement 'filterByMaxSpice' in 'src/features.js' with unit tests for Feature 4. Lastly, help me to configure and deploy to Firebase Hosting.
- What I kept, changed or rejected, and why: I just kept 'useCart()' inside 'MenuItemCard.jsx' instead of refactoring back to 'onAdd' because I use 'useCart()' since week 2 I believe. If I want to change it, I required to modify parent components and prop drilling. I also kept mock '../hooks/useCart.js' in 'MenuItemCard.test.jsx' to assert on 'addToCart'. Lastly, I kept 'filterByMaxSpice' as pure helper in 'src/features.js' with tests for 'max 0', 'max 3' and items without 'spiceLevel' field
- One thing the AI got wrong and how I fixed it: Earlier test snippet still included a legacy 'expect(onAdd).toHaveBeenCalledWith(item)' assertion and omitted 'beforeEach' from 'vitest' import, causing 'ReferenceError'. I fixed it by importing 'beforeEach' from 'vitest' and updating assertion to 'expect(addToCart).toHaveBeenCalledWith(item)'

## Week 9
- Tool(s): Gemini
- What I asked for: I asked AI help to setup the CampusEats web app because it is a bit confusing. Also, I asked to debug why the installed mobile app showed Chrome's "You're offline" screen instead of CampusEats app shell. I also asked AI to help wire up "Mild food" manifest shortcut ('/vendor/2419134-MakanPagi?maxSpice=1') while keeping useLocalStorage and useAuth working. Lastly, asked how cache busting works ('campuseats-v1' > 'campuseats-v2') and to verify offline errors in DevTools.
- What I kept, changed or rejected, and why: I bumped the service worker cache name from 'campuseats-v1' to 'campuseats-v2' so that activate event stale cached builds. I then update VendorPage.jsx to parse '?maxSpice' with 'useSearchParams()' and prioritize it over 'localStorage' (while clear it on manual slider drag).
- One thing the AI got wrong and how I fixed it: -

## Week 10
- Tool(s): Gemini
- What I asked for: I asked Gemini to help me to check if there is any error with my code for the switch campuseats from hand-written service worker to vite-plugin-pwa. Also, I asked where I should put the wiring public/chilli.svg into spice-level badge and filter.
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 11
- Tool(s): Gemini
- What I asked for: I asked AI to check any mismatches code with labs files, how to test offline the code on a laptop and phone. I also asked to help with fixing offline menu loading and B6 spice-level filtering.
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -