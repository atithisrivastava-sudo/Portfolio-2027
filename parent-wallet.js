// The Parent Wallet case study page. Edit the text here; content.js holds only its project card.
// Results marked `check: true` show a "To confirm" tag. Once a figure is verified, change it to false.
const WALLET_RESULTS = [
  { value: "68.2% to 27.3%", label: "Checkout drop-off fell", check: true },
  { value: "+11.54%", label: "Purchases per student rose", check: true },
  { value: "Up", label: "Revenue also increased", check: false },
];

const STORIES = {
  "parent-wallet": () => {
    const dir = "images/parent-wallet/";
    const img = (file, w, h, alt) => `<img src="${dir}${file}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy">`;
    const fig = (body, caption, color = "var(--purple)", cls = "") => `<figure class="fig"><div class="box card ${cls}" style="--c:${color}">${body}${handles}</div>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
    // Wide pictures and rows of phones scroll sideways inside their frame on a small screen, so they stay readable.
    const pan = (body, name) => `<div class="pan" tabindex="0" role="group" aria-label="${name}">${body}</div>`;
    const wide = (file, w, h, alt, caption, color) => fig(pan(img(file, w, h, alt), caption), caption, color);
    const phones = (list, name, color) => fig(pan(`<div class="phones n${list.length}">${list.map(([file, alt, caption, tag]) => `<figure>${tag ? `<b class="tag-${tag === "Chosen" ? "yes" : "no"}">${tag}</b>` : ""}${img(file, 580, 1188, alt)}<figcaption>${caption}</figcaption></figure>`).join("")}</div>`, name), "", color);
    const part = (id, title, body) => `<section id="${id}" data-part><h2>${title}</h2>${body}</section>`;
    const parts = [["leaving", "Leaving at payment"], ["cause", "Finding the cause"], ["goal", "A new goal"], ["wallet", "A wallet in advance"], ["family", "Three children"], ["split", "Dividing the money"], ["limits", "Limiting spending"], ["results", "After release"], ["next", "What comes next"]];

    return `<nav class="rail" aria-label="Sections">${parts.map(([id, t]) => `<button data-jump="${id}">${t}</button>`).join("")}</nav>
    <div class="body">
    <div class="opening">
      ${fig(img("cover", 2000, 1483, "Two phones. On the parent’s, wallet balances for Ravi, Shruti and Rahul with a form to add money. On the student’s, a wallet balance and recent purchases."), "The parent fills the wallet. The student sees a balance they can spend.")}
      <dl>
        <div><dt>My role</dt><dd>Senior UX Designer, from problem discovery to release</dd></div>
        <div><dt>Team</dt><dd>Pravesh Jangra (Product Manager), Charneeta Kaur (Senior Product VP), frontend, backend and QA engineers</dd></div>
      </dl>
    </div>

    ${part("leaving", "Students were choosing courses on Extramarks, then leaving at the payment step", `
      <div class="beside"><div>
        <p>Extramarks is a learning app for students from Kindergarten to Class 12, and for those preparing for the IIT-JEE and NEET entrance exams. Inside the app, students can buy subjects, revision batches and practice packages.</p>
        <p>Rahul is one of these students. He is in 7th grade and wants to join a revision batch that costs ₹500. He opens the course, checks the price, taps Buy Now and then Proceed to Pay. The app asks him how he wants to pay: UPI or card. He has neither, so he leaves.</p>
      </div><div class="offers">${img("practice", 640, 711, "In-app card for a practice package, with a Buy Practice button.")}${img("chapter", 640, 711, "In-app card for the chapter Relations and Functions, with a Buy Chapter button.")}</div></div>
      ${wide("journey", 2000, 1443, "Three phones: the revision batch with Buy Now, the checkout page with Proceed to Pay, and the payment method page, where students drop off.", "Rahul’s purchase, from choosing the batch to the payment page where it stops.", "var(--orange)")}
      <p>Rahul is an example, but our Mixpanel data showed the same pattern.</p>
      <p class="key">Of every 100 students who clicked Buy, 87 went on to pay and only 19 completed the purchase.</p>
      ${wide("funnel", 2000, 614, "Funnel: 100% clicked Buy, 87.43% proceeded to payment and 19.23% completed the purchase.", "Most students were lost between proceeding to payment and completing it.", "var(--orange)")}
      <p>For Extramarks, this was the most expensive place to lose someone. These students had already found a course, seen the price and decided to buy it.</p>`)}

    ${part("cause", "The business team asked us to fix the checkout page, but the page wasn’t the cause", `
      <p>The business team saw this drop in the analytics and directed us to the checkout page. Before redesigning it, I wanted to know which of two things was happening:</p>
      <ul><li>Did students change their mind after tapping Proceed to Pay?</li><li>Or did they still want the course, but couldn’t pay for it?</li></ul>
      <p>The page itself gave them little reason to leave. It had no long form to fill in, and the button said clearly what came next. So I mapped what happened after the tap.</p>
      ${wide("flow", 1700, 1603, "Flow after the payment gateway opens. A student with a linked bank account or UPI completes the payment. A student without one needs a parent to receive an OTP. If the parent is present, the purchase succeeds. If not, the student drops off.", "What happens after Proceed to Pay. The purchase breaks when the parent isn’t there.", "var(--blue)")}
      <p>A student with their own bank account or UPI could pay straight away. A student without one needed a parent, because the payment code went to the parent’s phone. If the parent was nearby, the purchase went through. If the parent was at work or in another room, it stopped there.</p>
      <p>Most successful purchases were, in fact, completed by parents.</p>
      <p class="key">Students wanted the course, but they couldn’t pay unless a parent was there at that moment.</p>`)}

    ${part("goal", "So we stopped fixing the page and started removing the wait for a parent", `
      <p>I took this back to the team with one question: who is buying, and who is paying? On Extramarks they were two different people, and the checkout treated them as one. No change to the page would fix that. This gave us a new goal:</p>
      <p class="key">Let students buy instantly without a parent at checkout, while parents stay in control of the money.</p>
      <p>I first looked at two ideas that kept the existing payment methods.</p>
      <h3>Ask the parent to approve each purchase</h3>
      <p>The request would go through WhatsApp, SMS or a push notification. Parents kept control, but Rahul would still be waiting for a reply.</p>
      ${wide("approve", 1800, 1147, "Three phones: a WhatsApp message asks the parent to pay for a package, the parent approves the payment, and a confirmation arrives.", "Every purchase needs the parent to read a message and pay.", "var(--blue)")}
      <h3>Charge the parent’s account automatically</h3>
      <p>This removed the approval step, but parents had too little control over what was spent.</p>
      ${wide("autopay", 1800, 1147, "Three phones: a message asks the parent to approve autopay, the parent approves up to ₹499, and autopay is switched on.", "One approval, then money leaves the parent’s account as and when required.", "var(--blue)")}
      <p>One kept the wait and the other took away control. Both problems came from asking for the parent’s money during the purchase. That led me to ask for it earlier.</p>`)}

    ${part("wallet", "I moved the parent’s part to before the purchase, with a wallet they fill in advance", `
      <p>Rahul’s parent adds money to his wallet when they have time. Later, when Rahul opens the revision batch, he sees his balance on the same screen and swipes to buy. There is no code to wait for and no one to call.</p>
      ${phones([["topup", "Parent’s wallet screen with Rahul’s balance of ₹1,025 and a form to add money.", "First, the parent adds money"], ["swipe", "Course page with a wallet balance of ₹600 and a Swipe to Buy control.", "Later, Rahul swipes to buy"]], "The parent’s and the student’s side of the wallet")}
      <p>I used a swipe instead of a tap because wallet money is spent immediately, and a tap is easy to make by mistake.</p>
      <p>The parent still has to do something, but they can now do it at a time that suits them.</p>`)}

    ${part("family", "Midway through delivery, we found that one parent could have three children", `
      <p>My first version assumed one parent, one child and one wallet. Then we discovered that a parent account could be linked to up to three students. Rahul’s parent might also be paying for Ravi and Shruti, and my design had no place for them.</p>
      <p>I hadn’t checked how accounts were linked before I started. I paused the work, explained to the Product Manager why the design was incomplete, and looked at how many parents had more than one child on the app.</p>
      ${fig(`${img("family", 1000, 680, "One parent linked to three students.")}${img("three-wallets", 1000, 1285, "Parent’s wallet with balances for Ravi, Shruti and Rahul, and a new field to choose which student to fund.")}`, "One parent linked to three students, and the first screen I changed to fit them.", "var(--purple)", "duo")}
      <p>I then designed one wallet screen that works the same way for one, two or three children. The change extended the timeline and left me less time to design, so one shared pattern was also more realistic than a separate flow for larger families.</p>`)}

    ${part("split", "Three children meant the money had to be divided, so parents now do that before they pay", `
      <p>If a parent adds ₹3,000, someone has to decide how much each child gets. The question was when.</p>
      <h3>Pay first, divide later</h3>
      <p>This looked faster. But after paying, the money would sit in no child’s wallet until the parent came back to divide it. It also needed a new parent wallet to hold the money.</p>
      ${phones([["paid-first", "Payment of ₹3,000 successful, with a Split Money button.", "Pays ₹3,000"], ["split-later", "Split Money screen giving ₹1,000 to each child.", "Divides it afterwards"], ["filled", "Wallet screen with all three balances increased.", "Wallets are filled"]], "Pay first, divide later")}
      <h3>Divide first, then pay</h3>
      <p>This added a choice before payment. But once the payment went through, every child’s wallet was filled.</p>
      ${phones([["split-first", "Split Money panel giving ₹1,000 to each child before payment.", "Divides ₹3,000"], ["paid-after", "Payment successful, listing ₹1,000 for each child.", "Pays once"], ["filled", "Wallet screen with all three balances increased.", "Wallets are filled"]], "Divide first, then pay")}
      <p>I argued for dividing first. The parent had come to fill their children’s wallets, and paying first would leave that job unfinished. We went with it.</p>
      <h3>Then I made it one step</h3>
      <div class="beside err"><div>
        <p>My first design for this used two screens, one for the amount and one for the split. Engineering pointed out that parents could assign more money than they had entered, which would need a lot of error handling. The product team felt the extra step slowed parents down.</p>
        <p>So I combined the two. The parent enters ₹3,000, ticks Ravi and Rahul, and each gets ₹1,500.</p>
      </div><figure>${img("split-error", 580, 1188, "Split Money panel set to manual, with red Amount exceeding errors under two children.")}<figcaption>The separate split step, with the errors engineering warned about.</figcaption></figure></div>
      ${wide("one-screen", 1800, 1199, "The Add Money and Split Money panels combine into one panel where the parent enters ₹3,000 and ticks Ravi and Rahul for ₹1,500 each.", "Two screens became one.")}
      <p>We then tested it with 18 people. They took 10.6 seconds on average to add money and split it.</p>
      <figure class="fig"><div class="photos">${img("test-1", 1024, 576, "Participants trying the wallet on their phones in a meeting room.")}${img("test-2", 954, 1024, "Participants and facilitators during a usability session.")}</div><figcaption>Usability sessions with 18 participants.</figcaption></figure>`)}

    ${part("limits", "With money already in the wallet, parents needed a way to limit spending", `
      <p>Students could now buy without asking, so parents needed to set the rules in advance. I compared three options:</p>
      ${phones([["limit-period", "Spending Limits screen with a weekly or monthly limit.", "<b>A weekly or monthly limit.</b> Simple, and works like pocket money.", "Chosen"], ["limit-purchase", "Spending Limits screen with a limit per purchase.", "<b>A limit on each purchase.</b> Stops large purchases, but expects parents to know what courses cost.", "Not chosen"], ["limit-both", "Spending Limits screen with both limits switched on.", "<b>Both together.</b> Gives the most control, but is a lot to set up.", "Not chosen"]], "Three spending limit options")}
      <p>I chose the weekly or monthly limit. Its weakness is that one large purchase can use up the whole amount. I accepted that, because parents could set it without knowing any course prices.</p>
      <p>The same balance and swipe were then added wherever students buy: subscriptions, practice modules and revision batches.</p>
      ${fig(img("everywhere", 1600, 1327, "Practice, revision batch and subscription screens, each with a wallet balance and Swipe to Buy."), "The same balance and swipe on practice modules, revision batches and subscriptions.", "var(--purple)", "mid")}`)}

    ${part("results", "After release, more students completed their purchase", `
      <p>In the first quarter after release:</p>
      <div class="three">${WALLET_RESULTS.map(r => `<div><p class="big">${r.value}</p><p>${r.label}</p>${r.check ? '<span class="check">To confirm</span>' : ""}</div>`).join("")}</div>
      <p>These figures compare the periods before and after release, so other changes may have contributed.</p>`)}

    ${part("next", "The next problem to solve is an empty wallet", `
      <p>The wallet works only while there is money in it. If Rahul’s balance runs out, he is waiting for a parent again. Next, I would remind parents to add money before that happens, and measure how many come back to top up a second time.</p>
      <p>The project also changed how I start. I would now check how accounts are connected in the first week, because finding out midway cost us time. And when people leave at checkout, I would first ask whether they are able to pay before asking what is wrong with the page.</p>`)}
    </div>`;
  },
};
