// The Parent Wallet case study page. Edit the text here; content.js holds only its project card.
// Results marked `check: true` show a "To confirm" tag. Once a figure is verified, change it to false.
const WALLET_RESULTS = [
  { who: "Student", value: "68.2% to 27.3%", label: "Payment drop-off fell", check: true },
  { who: "Student", value: "+11.54%", label: "Purchases per student rose", check: true },
  { who: "Parent", value: "10.6 seconds", label: "To add and split money, in testing", check: false },
  { who: "Business", value: "Up", label: "Revenue increased", check: false },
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
    // The timeline in the sidebar. The same number or letter and name label each section on the page.
    const steps = [["glance", "At a glance"], ["leaving", "The problem"], ["cause", "Research"], ["people", "Reframing the problem"],
      ["ideas", "Design decisions", [["ideas", "Comparing simpler ideas"], ["wallet", "Moving payment earlier"], ["family", "Designing for siblings"], ["split", "Dividing the money"], ["limits", "Setting spending limits"]]],
      ["results", "Results"], ["next", "Reflection"]];
    const mark = (n, name, cls = "") => `<p class="step ${cls}"><span>${n}</span>${name}</p>`;
    const labels = {};
    const rail = steps.map(([id, name, subs], i) => {
      const n = `0${i + 1}`;
      labels[id] = mark(n, name);
      if (!subs) return `<li><button data-jump="${id}"><span>${n}</span>${name}</button></li>`;
      subs.forEach(([sub, t], k) => labels[sub] = (k ? "" : mark(n, name, "group")) + mark("abcdefgh"[k], t, "sub"));
      return `<li class="group"><button data-jump="decisions"><span>${n}</span>${name}</button><ol>${subs.map(([sub, t], k) => `<li><button data-jump="${sub}"><span>${"abcdefgh"[k]}</span>${t}</button></li>`).join("")}</ol></li>`;
    }).join("");
    const part = (id, title, body) => `<section id="${id}" data-part>${labels[id]}<h2>${title}</h2>${body}</section>`;
    // A table whose cells carry their column name, so each row can become a small card on a phone.
    const grid = (cls, head, rows) => `<table class="${cls}"><thead><tr>${head.map(h => h ? `<th scope="col">${h}</th>` : "<td></td>").join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-label="${head[i]}">${c}</td>` : `<th scope="row"${head[0] ? ` data-label="${head[0]}"` : ""}>${c}</th>`).join("")}</tr>`).join("")}</tbody></table>`;
    const did = (...rows) => grid("did", ["What I did", "Why"], rows);

    const box = (x, y, text, cls = "", sub = "") => `<g class="${cls}"><rect x="${x - 92}" y="${y - 26}" width="184" height="52"/><text x="${x}" y="${sub ? y - 3 : y + 5}" text-anchor="middle">${text}${sub ? `<tspan x="${x}" dy="17">${sub}</tspan>` : ""}</text></g>`;
    const lanes = `<svg class="lanes" viewBox="0 0 752 430" role="img" aria-label="Before the wallet, the student taps Proceed to Pay and the parent must pay right then, or the purchase stops. With the wallet, the parent adds money and sets a limit first. Later, the student chooses a course and swipes to buy.">
      <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>
      <text class="name" x="8" y="22">Before: both are needed at the same moment</text><text class="who" x="8" y="71">Student</text><text class="who" x="8" y="155">Parent</text>
      <path class="line" d="M308 66H336"/><path class="line" d="M430 92V122"/><path class="line" d="M522 150H644V94"/>${box(216, 66, "Chooses a course")}${box(430, 66, "Taps Proceed to Pay")}${box(644, 66, "Gets the course")}${box(430, 150, "Must pay right now", "bad")}
      <text class="note" x="430" y="196" text-anchor="middle">If the parent is away, the purchase stops here</text>
      <path class="rule" d="M8 220H744"/>
      <text class="name" x="8" y="252">After: each acts when they can</text><text class="who" x="8" y="301">Student</text><text class="who" x="8" y="385">Parent</text>
      <path class="line" d="M308 380H430V324"/><path class="line" d="M522 296H550"/>${box(216, 380, "Adds money", "good", "and sets a limit")}${box(430, 296, "Chooses a course")}${box(644, 296, "Swipes to buy")}
      <text class="note" x="442" y="360">later, with no parent needed</text></svg>`;

    return `<nav class="rail" aria-label="Sections"><ol>${rail}</ol></nav>
    <div class="body">
    <div class="opening" id="glance" data-part>
      ${labels.glance}
      ${fig(img("cover", 2000, 1483, "Two phones. On the parent’s, wallet balances for Ravi, Shruti and Rahul with a form to add money. On the student’s, a wallet balance and recent purchases."))}
      <dl>
        <div><dt>Problem</dt><dd>Students chose courses, but a parent had to be there to pay.</dd></div>
        <div><dt>What I did</dt><dd>Designed a wallet that parents fill first and students spend from later.</dd></div>
        <div><dt>Result</dt><dd>${["Payment drop-off fell from 68.2% to 27.3%.", "Purchases per student rose 11.54%."].map((t, i) => `<span class="line">${t}${WALLET_RESULTS[i].check ? ' <span class="check">To confirm</span>' : ""}</span>`).join("")}</dd></div>
        <div><dt>Role</dt><dd>Senior UX Designer, from finding the problem to release, with product, engineering and QA</dd></div>
      </dl>
    </div>

    ${part("leaving", "Students could choose a course, but most never finished paying for it", `
      <p>Extramarks is a learning app for students from Kindergarten to Class 12. Rahul wants to join a ₹500 revision batch. He taps Proceed to Pay, and the app asks for a card or UPI. He has neither, so he leaves.</p>
      ${wide("journey", 2000, 1443, "Three phones: the revision batch with Buy Now, the checkout page with Proceed to Pay, and the payment method page, where students drop off.", "Rahul’s purchase, from choosing the batch to the payment page where it stops.", "var(--orange)")}
      <p class="key">Of every 100 students who tapped Buy, 87 went on to pay and only 19 completed the purchase.</p>
      ${wide("funnel", 2000, 614, "Funnel: 100% tapped Buy, 87.43% proceeded to payment and 19.23% completed the purchase.", "Most students were lost between proceeding to payment and completing it.", "var(--orange)")}`)}

    ${part("cause", "The checkout page looked like the cause, but it was working as designed", `
      <p>The business team saw this drop and directed us to the checkout page.</p>
      ${did(["<b>Mapped what happens after Proceed to Pay</b> before redesigning the page", "The page had no long form and a clear button, so it gave students little reason to leave."])}
      ${wide("flow", 1700, 1603, "Flow after the payment gateway opens. A student with a linked bank account or UPI completes the payment. A student without one needs a parent to receive an OTP. If the parent is present, the purchase succeeds. If not, the student drops off.", "What happens after Proceed to Pay.", "var(--blue)")}
      <p>For students without their own bank account or UPI, the payment code went to a parent’s phone. If the parent wasn’t there, the purchase ended. Most purchases that did succeed were completed by parents.</p>`)}

    ${part("people", "The purchase needed two people, and it only worked when they were together", `
      ${grid("facts", ["", "Rahul, the student", "His parent"], [["Has", "The decision", "The money"], ["Wants", "To start while he’s interested", "To pay for the right things"], ["Worries about", "Waiting, or asking each time", "Money being spent without them knowing"]])}
      <p>Each depended on the other. Making it faster for Rahul could take control from his parent, and giving his parent more control could make Rahul wait.</p>
      ${did(["<b>Changed the question</b> from how to fix checkout to when a parent should say yes", "Rahul decides at one moment and his parent can pay at another. A better page wouldn’t bring them together."])}
      <p class="key">How might we let parents say yes before the student needs to buy, without losing control over what is spent?</p>`)}

    <div id="decisions">
    ${part("ideas", "Two simpler ideas each worked for only one of them", `
      <p><b>Send the parent a payment request.</b> They can pay from anywhere, but Rahul still waits for them to see it.</p>
      ${wide("approve", 1800, 1147, "Three phones: a WhatsApp message asks the parent to pay for a package, the parent approves the payment, and a confirmation arrives.", "A payment request on WhatsApp.", "var(--blue)")}
      <p><b>Charge the parent automatically.</b> Rahul doesn’t wait, but the cap is per payment, so small purchases can add up.</p>
      ${wide("autopay", 1800, 1147, "Three phones: a message asks the parent to approve autopay, the parent approves up to ₹499, and autopay is switched on.", "One approval, then automatic payments of up to ₹499.", "var(--blue)")}
      ${grid("facts pick", ["", "Student can buy alone", "Parent keeps control", "Cost to build"], [["Payment request", "No", "Yes", "Lower"], ["Automatic payment", "Up to the cap", "Partly", "Medium"], ["Wallet", "Up to the balance", "Yes", "Highest"]])}
      ${did(["<b>Recommended the wallet</b>, even though it was the most work", "The cheaper ideas left one of the two people with the original problem."])}
      <p>If I started today, I’d also compare <a href="https://support.google.com/pay/india/answer/15128460?hl=en" target="_blank" rel="noopener">UPI Circle</a>, which <a href="https://businesstoday.in/personal-finance/news/story/upi-circle-launched-for-designated-secondary-users-know-features-monthly-cap-guidelines-for-usage-rbi-shaktikanta-das-443493-2024-08-29" target="_blank" rel="noopener">launched in August 2024</a>. It lets a student pay from a parent’s account, but they need their own payment app and can spend the money outside Extramarks.</p>`)}

    ${part("wallet", "The wallet let each of them act when they were ready", `
      ${fig(pan(lanes, "The purchase before and after the wallet"), "One purchase, two people, before and after the wallet.")}
      ${phones([["topup", "Parent’s wallet screen with Rahul’s balance of ₹1,025 and a form to add money.", "First, the parent adds money"], ["swipe", "Course page with a wallet balance of ₹600 and a Swipe to Buy control.", "Later, Rahul swipes to buy"]], "The parent’s and the student’s side of the wallet")}
      ${did(["<b>Moved the parent’s payment</b> to before the purchase", "It can still fail, but the parent can try again without Rahul losing his purchase."], ["<b>Gave each person their own part.</b> Parents add money and set limits, and students buy", "Neither has to wait for the other, and both can see what was bought."], ["<b>Used a swipe to buy</b>, not a tap", "Wallet money is spent immediately, and a tap is easy to make by mistake."])}`)}

    ${part("family", "The challenge: one parent could be paying for three children", `
      <p>A parent account could be linked to up to three students. Rahul’s parent might also be paying for Ravi and Shruti. Each child needed their own balance and limit, without the parent repeating the same steps three times.</p>
      ${fig(`${img("family", 1000, 680, "One parent linked to three students.")}${img("three-wallets", 1000, 1285, "Parent’s wallet with balances for Ravi, Shruti and Rahul, and a new field to choose which student to fund.")}`, "One parent linked to three students, and the first screen I changed to fit them.", "var(--purple)", "duo")}
      ${did(["<b>Paused the work</b> and agreed the new scope with product and engineering", "The wallet was already in delivery, and the answer had to fit what we were building."], ["<b>Designed one screen</b> for one, two or three children", "A separate flow for larger families would take longer and be harder to maintain."])}`)}

    ${part("split", "With three children, the parent also had to decide whose money it was", `
      <p><b>Pay first, divide later.</b> The ₹3,000 is in no child’s wallet until the parent comes back to divide it.</p>
      ${phones([["paid-first", "Payment of ₹3,000 successful, with a Split Money button.", "Pays ₹3,000"], ["split-later", "Split Money screen giving ₹1,000 to each child.", "Divides it afterwards"], ["filled", "Wallet screen with all three balances increased.", "Wallets are filled"]], "Pay first, divide later")}
      <p><b>Divide first, then pay.</b> There’s one more choice before paying, but every wallet is filled at once.</p>
      ${phones([["split-first", "Split Money panel giving ₹1,000 to each child before payment.", "Divides ₹3,000"], ["paid-after", "Payment successful, listing ₹1,000 for each child.", "Pays once"], ["filled", "Wallet screen with all three balances increased.", "Wallets are filled"]], "Divide first, then pay")}
      ${did(["<b>Advocated for splitting the money first, then paying</b>, and we went with it", "A parent who dropped off after paying would leave Rahul with an empty wallet."], ["<b>Combined two screens into one</b> for the amount and the split", "Engineering warned that parents could assign more than they entered. Product felt the extra step was slow."])}
      ${wide("one-screen", 1800, 1199, "The Add Money and Split Money panels combine into one panel where the parent enters ₹3,000 and ticks Ravi and Rahul for ₹1,500 each.", "Two screens became one.")}
      <p>In a test with 18 people, adding and splitting ₹5 took 10.6 seconds on average. It showed the screen was quick, not that parents would trust it with ₹3,000.</p>`)}

    ${part("limits", "Since no one approves each purchase, the limits had to be set in advance", `
      ${phones([["limit-period", "Spending Limits screen with a weekly or monthly limit.", "<b>Weekly or monthly limit</b>", "Chosen"], ["limit-purchase", "Spending Limits screen with a limit per purchase.", "<b>Limit per purchase</b>", "Not chosen"], ["limit-both", "Spending Limits screen with both limits switched on.", "<b>Both together</b>", "Not chosen"]], "Three spending limit options")}
      ${did(["<b>Chose a weekly or monthly limit</b> for each child", "It works like pocket money, and parents don’t need to know what courses cost."], ["<b>Accepted that one large purchase could use it all</b>", "A child still can’t spend more than the limit or the balance, and the parent chose both."], ["<b>Left out the limit per purchase</b>, alone or combined", "Alone, it expects parents to know prices. Combined, it’s a lot to set up."])}
      <p>The same balance and swipe then went everywhere students buy.</p>
      ${fig(img("everywhere", 1600, 1327, "Practice, revision batch and subscription screens, each with a wallet balance and Swipe to Buy."), "Practice modules, revision batches and subscriptions.", "var(--purple)", "mid")}`)}

    </div>

    ${part("results", "After release, more students finished what they started", `
      <p>In the first quarter after release:</p>
      <div class="wins">${WALLET_RESULTS.map(r => `<div><p class="who">${r.who}</p><p class="big">${r.value}</p><p>${r.label}</p>${r.check ? '<span class="check">To confirm</span>' : ""}</div>`).join("")}</div>`)}

    ${part("next", "What’s left to solve is mostly on the parent’s side", `
      ${grid("did later", ["What I’d do next", "Why"], [["<b>Measure top-ups:</b> who starts, finishes and returns", "Some of the drop-off may have moved there."], ["<b>Find out why 27.3% still leave</b>", "An empty wallet, a low balance and a reached limit each need a different fix."], ["<b>Let Rahul send a payment request</b> when his balance is short", "The idea I rejected as the main route works well as a backup."], ["<b>Track refunds and unused balances</b> beside purchases", "Selling more to children isn’t a success if families regret it."], ["<b>Ask parents what their child can spend</b>", "It would show whether they understand the control they have."]])}
      <p>Next time, I’d study both people from the first week, and test trust as well as speed. We were asked to fix a page that lost people, but they weren’t confused by it. They needed someone who wasn’t there.</p>`)}
    </div>`;
  },
};
