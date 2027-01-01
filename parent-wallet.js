// The Parent Wallet case study page. Edit the text here; content.js holds only its project card.
// Results marked `check: true` show a "To confirm" tag. Once a figure is verified, change it to false.
const WALLET_RESULTS = [
  { value: "68.2% to 27.3%", label: "Checkout drop-off", check: true },
  { value: "+11.54%", label: "Purchases per student, through the wallet only", check: true },
  { value: "About 20 to 1", label: "Wallet transactions compared with PayU", check: true },
];

const STORIES = {
  "parent-wallet": () => {
    const dir = "images/parent-wallet/";
    const img = (file, w, h, alt) => `<img src="${dir}${file}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy">`;
    // Wide pictures scroll sideways inside their frame on a phone, so the screens stay readable.
    const wide = (file, w, h, alt, caption, color, cls = "") => `<figure class="fig ${cls}"><div class="box card" style="--c:${color}"><div class="pan" tabindex="0" role="group" aria-label="${caption}">${img(file, w, h, alt)}</div>${handles}</div><figcaption>${caption}</figcaption></figure>`;
    const phone = (file, w, h, alt, caption) => `<figure class="phone">${img(file, w, h, alt)}<figcaption>${caption}</figcaption></figure>`;
    const part = (id, tag, color, title, body) => `<section id="${id}" data-part>${label(tag, color)}<h2>${title}</h2>${body}</section>`;
    const table = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-l="${head[i]}">${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const yes = '<b class="yes">Yes</b>', no = '<span class="no">No</span>';
    const parts = [["glance", "At a glance"], ["problem", "The problem"], ["reframe", "The reframe"], ["learned", "What we learned"], ["d1", "Pay before, not during"], ["d2", "One wallet, one family"], ["d3", "Split, then pay"], ["d4", "Spending limits"], ["system", "Across the app"], ["results", "Results"], ["reflection", "Reflection"]];

    return `<nav class="rail" aria-label="Sections">${parts.map(([id, t]) => `<button data-jump="${id}">${t}</button>`).join("")}</nav>
    <div class="body">

    <section id="glance" data-part>
      <figure class="fig hero-shot"><div class="box card" style="--c:var(--purple)">${img("cover", 1600, 1158, "Two phones. On the parent’s, wallet balances for Ravi, Shruti and Rahul with a form to add money. On the student’s, a wallet balance and recent purchases.")}${handles}</div>
      <figcaption>The parent tops up and splits the money. The student sees a balance they can spend.</figcaption></figure>
      <div class="three">
        <div><h3>The problem</h3><p>Of every 100 who clicked Buy, 87 went on to pay and only 19 finished.</p></div>
        <div><h3>What I designed</h3><p>A wallet that parents top up, split between up to three children, and limit by week or month.</p></div>
        <div><h3>The result</h3><p>More students finished paying, and both revenue and purchases per student rose in the first quarter.</p></div>
      </div>
      <dl>
        <div><dt>Role</dt><dd>Senior UX Designer, leading the design from problem discovery to release</dd></div>
        <div><dt>Team</dt><dd>Pravesh Jangra (Product Manager), Charneeta Kaur (Senior Product VP), frontend, backend and QA engineers</dd></div>
      </dl>
    </section>

    ${part("problem", "The problem", "var(--orange)", "Rahul had chosen the course. The person who could pay wasn’t there.", `
      <p>Rahul is in 7th grade. He finds a ₹500 revision batch on Extramarks, checks the price and taps Proceed to Pay. He has no bank account or UPI, so the payment needs a code sent to his parent’s phone. His parent isn’t with him, and the purchase ends there.</p>
      ${wide("before", 1600, 1154, "The old journey on three phones: the course page, the checkout page, then the payment method page, where students drop off.", "The old journey. Students reached the payment page and stopped.", "var(--orange)")}
      <p>Rahul and his family are examples, but the pattern was in our Mixpanel data.</p>
      <figure class="fig"><div class="box card funnel" style="--c:var(--orange)">
        ${[["Clicked Buy", 100, "100%"], ["Went on to pay", 87.43, "87.43%"], ["Completed the purchase", 19.23, "19.23%"]].map(([t, n, s]) => `<div><span>${t}</span><i style="width:${n}%"></i><b>${s}</b></div>`).join("")}${handles}</div>
        <figcaption>The checkout funnel before the wallet.</figcaption></figure>
      <h3>Why it mattered to the business</h3>
      <p>These students had already found a course, seen the price and decided to buy. Extramarks had done the hard part of the sale and was losing it at the last step. More marketing would only have sent more students to the same dead end.</p>`)}

    ${part("reframe", "The reframe", "var(--blue)", "We were asked to fix the checkout page. The page wasn’t the problem.", `
      <p>The business team had spotted the drop-off in analytics and directed us to work on the checkout page. I looked at the steps behind it before redesigning anything.</p>
      <p>The usual suspects didn’t fit. The flow had no long form to fill in, and Proceed to Pay said clearly what came next. So I mapped what happened after the tap.</p>
      <figure class="fig"><div class="box card flow" style="--c:var(--blue)">
        <p class="node">Student taps Proceed to Pay</p>
        <div class="fork">
          <div><p class="node">Has their own bank account or UPI</p><p class="node good">Pays, and the purchase goes through</p></div>
          <div><p class="node">Has neither, so a code goes to the parent’s phone</p>
            <div class="fork"><div><p class="node">Parent is there</p><p class="node good">Purchase goes through</p></div><div><p class="node">Parent isn’t there</p><p class="node bad">Purchase ends here</p></div></div></div>
        </div>${handles}</div>
        <figcaption>The screen worked. It failed when the payer wasn’t in the room.</figcaption></figure>
      <p>Most successful purchases were completed by parents. I brought three questions back to the team:</p>
      <ul><li>Is this a checkout problem or a system problem?</li><li>Who is the buyer, and who is the payer?</li><li>Which decisions must happen during the purchase, and which can happen earlier?</li></ul>
      <p>That moved the work from improving a page to changing when a parent is involved.</p>
      <blockquote>How can students buy instantly without a parent at checkout, while parents stay in control?</blockquote>`)}

    ${part("learned", "What we learned", "var(--green)", "Four things we learned, and what each one required", `
      <ol class="pairs">${[
        ["The buyer and the payer are different people", "Take the parent’s decision out of the moment of purchase"],
        ["One parent can have up to three students", "Work the same way for one child or several"],
        ["A payment isn’t useful until it reaches a child’s wallet", "Complete the top-up and the split together"],
        ["Parents may not know course prices in advance", "Control spending without asking them to predict prices"],
      ].map(([a, b], i) => `<li><p>${a}</p><p><b>${i + 1}</b><span>${b}</span></p></li>`).join("")}</ol>
      <p>The first came from mapping the steps behind checkout. The second arrived midway through delivery and changed the project.</p>
      <h3>Two ideas I ruled out</h3>
      <div class="two">
        <div class="idea"><h4>Approval notifications</h4><p>A WhatsApp, SMS or push message would ask the parent to approve each purchase. Parents kept control, but the student still had to wait for a reply.</p><p class="why"><b>1</b> Goes against taking the parent out of the moment of purchase</p></div>
        <div class="idea"><h4>Auto-debit from the parent’s account</h4><p>A standing approval would let purchases go through without the parent. I judged that it gave parents too little control over what was spent.</p><p class="why"><b>4</b> Goes against giving parents control of spending</p></div>
      </div>`)}

    ${part("d1", "Decision 1", "var(--purple)", "Parents decide once, before the purchase", `
      <div class="side"><div>
        <p>Parents add money to a student wallet when it suits them. The student sees the balance on the course page and swipes to buy. No code is needed, and nobody has to be called to the phone.</p>
        <p>I chose a swipe over a tap because the money leaves the wallet immediately. A deliberate gesture helps prevent accidental purchases.</p>
        <div class="cost"><h3>The trade-off</h3><p>The wallet doesn’t remove the parent’s effort. It moves it to an earlier and calmer moment. If a parent never tops up, the student is still stuck.</p></div>
      </div>${phone("swipe", 650, 1340, "Course page with a wallet balance of ₹600 and a Swipe to Buy control at the bottom.", "The balance sits beside the swipe, so Rahul knows he can afford it.")}</div>`)}

    ${part("d2", "Decision 2", "var(--purple)", "One wallet had to work for the whole family", `
      <div class="pair box card" style="--c:var(--purple)">${phone("topup", 635, 1345, "First version of the parent’s wallet, showing only Rahul’s balance.", "First version: one parent, one student, one wallet.")}${phone("family", 815, 1045, "Parent’s wallet showing balances for Ravi, Shruti and Rahul, with a new Choose student field above the amount.", "Next: three balances, and a way to choose who to fund.")}${handles}</div>
      <div class="two steps">
        <div><h3>What we found</h3><p>Midway through delivery, we discovered that a parent account could be linked to up to three students. Rahul’s parent also pays for Ravi and Shruti.</p></div>
        <div><h3>What I missed</h3><p>I had designed around a one-to-one relationship without checking how accounts were linked.</p></div>
        <div><h3>What I changed</h3><p>I paused the work and took the change to the Product Manager, because the design was incomplete without it. After reviewing how many parents had more than one student, I designed one repeatable pattern for one, two or three children.</p></div>
        <div><h3>What it cost</h3><p>The change extended the delivery timeline and left me less time to design the solution. A single pattern was also the most realistic choice in the time I had.</p></div>
      </div>`)}

    ${part("d3", "Decision 3", "var(--purple)", "A top-up isn’t finished until the money reaches a child", `
      <p>With three children, when should the parent decide who gets what? We had two options.</p>
      ${table(["", "Pay first, split later", "Split first, then pay"], [
        ["Advantage", "The parent pays sooner", "Every rupee has an owner before it is paid"],
        ["Problem", "The money sits in no child’s wallet until the parent returns to split it", "The parent makes one more choice before paying"],
        ["Build", "Needs a new parent wallet", "Uses the student wallets we already had"],
      ])}
      <p>I argued that paying first only looked faster. The parent came to fund a child’s wallet, and after payment that job was still undone. We chose to split first and gave up the quicker payment.</p>
      ${wide("split-first", 1600, 965, "Three phones: a parent splits ₹3,000 equally between three children, the payment succeeds, and each balance goes up by ₹1,000.", "Split first. Once the payment clears, each child’s balance is already updated.", "var(--purple)")}
      <h3>Then the split itself became the friction</h3>
      <p>My first design asked for the amount on one screen and the split on the next. Engineering pointed out that parents could assign more than they had entered, which meant a lot of error handling. Product felt the extra step was unnecessary.</p>
      <p>Both were reacting to the same thing, so I removed the step. The parent now enters an amount and ticks the children on one screen. For a ₹3,000 top-up, ticking Ravi and Rahul gives each ₹1,500 and leaves Shruti out.</p>
      ${wide("one-screen", 1600, 1065, "Two separate panels, Add Money and Split Money, combine into one panel where the parent enters ₹3,000 and ticks Ravi and Rahul for ₹1,500 each.", "Two screens became one.", "var(--purple)")}
      <p>In usability sessions, 18 participants took an average of 10.6 seconds to add and split money. I had no earlier time to compare it with, so I treat it as a starting point and not an improvement.</p>`)}

    ${part("d4", "Decision 4", "var(--purple)", "Limits follow pocket money, not price tags", `
      <p>Parents needed control after the money was in the wallet. I compared three ways to give it to them.</p>
      ${wide("limits", 1600, 977, "Three spending limit screens side by side: a weekly or monthly limit, a per-purchase limit, and both combined.", "From left: weekly or monthly limit, limit per purchase, and both together.", "var(--purple)")}
      ${table(["Option", "Strength", "Weakness", "Decision"], [
        ["Weekly or monthly limit", "Simple and predictable", "One large purchase can use the whole limit", '<b class="yes">Shipped</b>'],
        ["Limit per purchase", "Stops large purchases", "Parents must know course prices", '<span class="no">Not shipped</span>'],
        ["Both together", "Most control", "Too much to set up and remember", '<span class="no">Not shipped</span>'],
      ])}
      <p>A weekly or monthly amount works like an allowance, which I expected parents to find familiar. I accepted that it can’t stop one large purchase. Asking parents to guess course prices seemed the worse failure.</p>`)}

    ${part("system", "Across the app", "var(--blue)", "The same pattern now works wherever students buy", `
      <p>Students buy subscriptions, practice modules and revision batches in different parts of the app. I used the same balance and swipe in all three, built with Extramarks’ Pixel Design System. Clear permissions kept the two roles apart.</p>
      ${table(["What they can do", "Student", "Parent"], [["See the balance", yes, yes], ["See purchases", yes, yes], ["Buy with the wallet", yes, no], ["Add money", no, yes], ["See top-up history", no, yes], ["Set limits", no, yes]])}`)}

    ${part("results", "Results", "var(--green)", "More students finished paying", `
      <p>These results cover the first quarter after release. Revenue also rose.</p>
      <div class="three results">${WALLET_RESULTS.map(r => `<div><p class="big">${r.value}</p><p>${r.label}</p>${r.check ? '<span class="check">To confirm</span>' : ""}</div>`).join("")}</div>
      <h3>What these numbers don’t show</h3>
      <p>They compare before and after release, so other changes may have played a part. They also don’t show how many parents topped up a second time, which is the real test of whether the wallet lasts.</p>`)}

    ${part("reflection", "Reflection", "var(--orange)", "Would Rahul’s parent top up again?", `
      <p>I measured what happened at checkout because that was where the problem appeared. But the wallet moved the parent’s decision to the top-up, and that is where I should have been looking too.</p>
      <div class="three">
        <div><h3>I would check the account model first</h3><p>The link between one parent and three students already existed. Asking engineering about it in the first week would have saved us a mid-project change.</p></div>
        <div><h3>I would measure the whole loop</h3><p>Top-up, purchase and second top-up belong in one funnel. A smooth checkout means little if the wallet stays empty.</p></div>
        <div><h3>I would design the empty wallet next</h3><p>When the balance runs low, Rahul needs a parent again. A simple request to top up, sent before he reaches checkout, would be my next priority.</p></div>
      </div>
      <h3>If I were solving this today</h3>
      <p>None of this was part of the original project. I would use AI to group failed payments and support tickets by cause, and to list every way parent and student accounts can be linked. I would still speak to parents, because a payment log can’t explain how they feel about a child spending money.</p>
      <p>In the product, I see one worthwhile use. The wallet could predict when a balance won’t cover a child’s upcoming course and suggest a top-up. The parent would always decide. I would not use AI to encourage children to spend.</p>`)}
    </div>`;
  },
};
