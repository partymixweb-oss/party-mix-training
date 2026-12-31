/* =====================================================================
   PARTY MIX PERTH TRAINING ACADEMY - CONTENT
   Edit this file to change lessons, quizzes and skills.
   Each module: lessons (reading), videos (optional), skills (tick lists),
   quiz (multiple choice). Quiz item: {q, o:[options], a:correctIndex, w:"why"}
   To add a video, paste a YouTube / Google Drive / Connecteam link in `url`.
   ===================================================================== */
window.PM_CONTENT = {
  passMark: 0.8, // 4 out of 5
  modules: [

  /* ------------------------------------------------------------ 1 */
  {
    id: "service", icon: "🙋", title: "Customer Service",
    blurb: "How we greet, talk to and look after every customer.",
    lessons: [
      { title: "Say it the Party Mix way", body: `
        <p>The words we choose set the mood of the whole store. Great service isn't one-size-fits-all: <strong>read the customer's vibe and match it</strong>.</p>
        <h4>Swap these phrases</h4>
        <table>
          <tr><th>Instead of...</th><th>Say...</th></tr>
          <tr><td>"Yeah?" / "What do you want?"</td><td>"Hi there! How can I help you today?" or "What can I help you find?"</td></tr>
          <tr><td>"No worries" / "No problem"</td><td>"You're very welcome!" or "It's my pleasure!"</td></tr>
          <tr><td>"Hold on" / "Just wait"</td><td>"One moment please, let me check that for you." or "Thank you for your patience."</td></tr>
        </table>
        <h4>Match their vibe</h4>
        <ul>
          <li>🎉 <strong>The Party Planner (high energy):</strong> get excited about their theme and match their hype.</li>
          <li>👔 <strong>The Corporate / ABN client (professional):</strong> keep it polished, direct and professional.</li>
          <li>⏳ <strong>The Stressed Parent (quick and calm):</strong> short, clear and reassuring. Get them what they need fast.</li>
          <li>💬 <strong>The Casual Chitchatter:</strong> relaxed, friendly, have a laugh, but stay respectful.</li>
        </ul>
        <div class="warn"><strong>Avoid:</strong> casual slang like "bro", "dude" or "hey guys". Don't start a sentence with a blunt "No." Say "We're actually out of stock of that colour right now, but let me show you what we have!"</div>
        <div class="tip">Mirror, don't mimic. Match their pace and formality, not their exact slang.</div>` },
      { title: "Body language and floor vibe", body: `
        <p>Most of how we come across is body language, not words. Customers notice how you carry yourself the second they walk in.</p>
        <h4>Do</h4>
        <ul>
          <li>👀 Make eye contact and smile, even if you're busy with something else.</li>
          <li>🙌 Open posture: stand tall, hands out of pockets, no crossed arms.</li>
          <li>🧭 Face the customer with your shoulders and feet when you talk to them.</li>
          <li>👋 <strong>The busy acknowledgment:</strong> on the phone or counting stock? Give a nod, a smile and a raised finger for "I'll be right with you!"</li>
        </ul>
        <h4>Vibe killers</h4>
        <ul>
          <li>❌ Looking at your personal phone on the shop floor.</li>
          <li>❌ Slouching on the counters or register.</li>
          <li>❌ Eye-rolling or sighing, even on a frustrating day.</li>
          <li>❌ Huddling in a group of staff, which builds a wall customers are afraid to interrupt.</li>
        </ul>
        <div class="tip">The ideal Party Mix floor vibe: <strong>approachable, helpful and alert.</strong> Walk the floor with purpose and your head up.</div>
        <div class="warn">👀 Keep your eyes open for shoplifters: they often carry large bags or prams. Being visible and friendly with everyone is the best way to keep the shop safe. Never turn your back on a customer.</div>` },
      { title: "The 4-step service journey", body: `
        <ol>
          <li><strong>Serve and acknowledge.</strong> Give customers about <strong>10 seconds</strong> to settle in before you casually approach. Start with friendly chat in a slow, steady, warm tone.</li>
          <li><strong>Assist and ask questions.</strong> "Were you just having a browse today?" gives them space. "Is there a specific theme for the event?" lets you show matching products. If we don't have the exact item, suggest great alternatives.</li>
          <li><strong>Follow up and upsell.</strong> Check back in: "How did you go? Did you find everything you were after today?" If they couldn't find something we <em>do</em> stock, <strong>walk them to it</strong>. Ask "What's the occasion?" to find add-ons.</li>
          <li><strong>End the sale.</strong> Accuracy check: <strong>every item scanned</strong> before you quote the total. Offer a 30c paper bag, make sure they have all their items, and offer to help carry heavy items to the car. Finish warmly: <em>"Enjoy the party, see you next time!"</em> or <em>"Good luck with the cake, see you next time!"</em></li>
        </ol>` }
    ],
    skills: [
      "Waiting about 10 seconds, then greeting warmly",
      "Reading the customer's vibe and matching it",
      "Using the busy acknowledgment (nod, smile, finger up)",
      "Walking a customer to a product instead of pointing",
      "Finishing a sale: scan check, paper bag, warm goodbye"
    ],
    quiz: [
      { q: "How long should you wait before approaching a customer who has just walked in?", o: ["Straight away, before the door closes", "About 10 seconds", "About 2 minutes", "Until they speak to you"], a: 1, w: "The 10-second rule gives them time to settle in so you're noticed, not pounced on." },
      { q: "A parent rushes in, flustered. Their child's party starts in 30 minutes and they still need balloons and candles. How do you serve them?", o: ["Stay calm, keep it short and clear, and get them what they need quickly", "Match their energy, get excited and ask all about the party theme", "Show them the full balloon range so they can pick the perfect set", "Give them space to browse and check back once they've settled in"], a: 0, w: "A stressed parent needs quick, calm help. Read the customer and change how you serve them." },
      { q: "A customer is very formal and talking about a corporate event. What do you do?", o: ["Use lots of slang to relax them", "Keep your language polished, direct and professional", "Talk as fast as you can", "Leave them alone"], a: 1, w: "Match their formality. Corporate / ABN clients want professional and direct." },
      { q: "Which of these is a 'vibe killer'?", o: ["Making eye contact", "Facing the customer", "Looking at your personal phone on the floor", "Smiling while on a call"], a: 2, w: "The phone stare makes the customer feel like an interruption." },
      { q: "A customer can't find something we DO stock. What should you do?", o: ["Point to the aisle", "Tell them to check online", "Walk them to the item", "Say we're out of stock"], a: 2, w: "Physically walking them there means they know where it is for next time." },
      { q: "A customer puts 6 packets of cupcake cases on the counter, all the same price but in different colours. How do you ring them up?", o: ["Scan each packet one at a time, then count them against the screen", "Scan one packet and change the quantity to 6, since they're the same price", "Scan one packet six times so you don't have to find each barcode", "Count the packets and enter the total as one custom sale"], a: 0, w: "Same price doesn't mean same product. Scanning one colour six times puts our stock counts out." }
    ]
  },

  /* ------------------------------------------------------------ 2 */
  {
    id: "upsell", icon: "🛍️", title: "Upselling (Helpful, Not Pushy)",
    blurb: "Help customers leave with everything they need for a great party.",
    lessons: [
      { title: "The golden rules", body: `
        <p>Every customer has already decided to spend money with us. Upselling isn't pushing extra stuff: it's making sure they don't get home and realise they forgot a balloon weight, cake board or candle. Done right it feels like <strong>helpful advice</strong>.</p>
        <ol>
          <li><strong>Always ask, never assume.</strong> A quick question costs nothing and often adds $10 to $50 to the sale.</li>
          <li><strong>Suggest what actually fits.</strong> Offer a balloon to someone buying a cake box, not someone buying flour.</li>
          <li><strong>Give a reason, not just a product.</strong> Weak: "Would you like a cake board?" Strong: "Do you need a board to sit that under? Most people find it makes carrying and serving so much easier."</li>
        </ol>
        <div class="tip">🎈 <strong>The always rule:</strong> offer a balloon weight and transport bag ($1) with every balloon sale. Every time.</div>
        <div class="tip">🌟 <strong>The golden line:</strong> "Have you sorted <em>[the other obvious thing]</em> yet?" Ask a balloon buyer about cake, a cake buyer about balloons, and anyone carrying a cake about a board. Ask like you're saving them a second trip, because you are.</div>` },
      { title: "Mindset, timing and psychology", body: `
        <h4>1. Offer the next level up</h4>
        <ul>
          <li>Latex balloon ➜ upgrade to a <strong>confetti balloon</strong>.</li>
          <li>Latex bouquet ➜ add a <strong>foil heart or star</strong> to make it pop.</li>
          <li>Baking mix ➜ <strong>cake toppers</strong> or <strong>professional piping bags</strong>.</li>
        </ul>
        <h4>2. The delayed checkout</h4>
        <p><strong>Don't hit pay until the balloons are fully arranged and inflated.</strong> While waiting, customers browse, spot items they missed and prefer adding to one transaction rather than a second receipt.</p>
        <h4>3. Confidence</h4>
        <p>Stay calm, speak slowly and clearly, be the expert: "Adding two silver stars right here will really balance out the colours."</p>
        <h4>4. Gentle urgency</h4>
        <p>"We only have a few of these foil numbers left for this weekend, so let's secure them for your order now." Remind them of prep times (like vinyl orders) so they decide today.</p>
        <h4>5. Read the floor</h4>
        <p>If someone lingers over an item and starts to walk away, step in: "Those neon weights just came in and look amazing with the black latex balloons!"</p>` },
      { title: "Upselling scenes and cheat sheet", body: `
        <h4>🎂 The cake customer</h4>
        <p>"Great choice! Quick question, do you already have a board to sit the cake on? We've got round and square boards from <strong>$1.95</strong> in black, white, silver, or pastel pink and blue." Boxing it up? "Cake boxes from <strong>$3.50</strong> up to tiered sizes make carrying heaps easier without damaging the icing." Kid's birthday? Ask how old they're turning and suggest lolly bag fillers, photobooth props and bunting.</p>
        <h4>🎈 The balloon customer</h4>
        <p>"Who's the birthday balloon for, and what age are they turning?" Milestone birthday (18th, 21st, 30th): the <strong>Sparkling Fizz Birthday Bouquet at $41.40</strong> (age and 'Happy Birthday' foils plus metallic balloons). Size upgrade: <strong>3-balloon arrangement $13.50 ➜ 5-balloon arrangement $20.50</strong>. Practical: weight, and a $1 transport bag so it doesn't tangle in the car.</p>
        <h4>🥳 The kids' party customer</h4>
        <p>"Is this for a specific theme? We can usually put together a full matching set: bunting, napkins, party bags and favours." Cross-sell a number balloon bouquet (from <strong>$78.90</strong>) and cake supplies.</p>
        <h4>🛒 At the register</h4>
        <p>"Before I finish that up, did you want to add a balloon weight, transport bag, or a matching cake board? People almost always wish they'd grabbed one on the way out."</p>
        <table>
          <tr><th>Customer buying...</th><th>Suggest</th></tr>
          <tr><td>Cake mix / icing / Colour Mill</td><td>Cake board, cake box, toppers, piping bags, theme decor</td></tr>
          <tr><td>Balloon arrangement</td><td>Bigger size, foil heart/star, confetti balloon, weight, transport bag, cake box</td></tr>
          <tr><td>Kids theme party pack</td><td>Matching number balloon bouquet, cake supplies, extra lootbag fillers</td></tr>
          <tr><td>Cupcakes</td><td>Cupcake boxes (2 / 4 / 6 / 24 hole), single cupcake gift box</td></tr>
          <tr><td>Milestone birthday</td><td>'Happy Birthday' foil bouquet upgrade, number balloon package</td></tr>
          <tr><td>Pinata</td><td>A pinata stick</td></tr>
          <tr><td>Banner</td><td>Centrepieces</td></tr>
          <tr><td>Buttercream</td><td>Food colour</td></tr>
        </table>` }
    ],
    skills: [
      "Always offering a balloon weight and transport bag",
      "Using the golden line: 'Have you sorted ___ yet?'",
      "Suggesting a size or foil upgrade with a reason",
      "Holding the checkout until balloons are done",
      "Reading the customer so it's helpful, not pushy"
    ],
    quiz: [
      { q: "What do you ALWAYS offer with a balloon sale?", o: ["A cake box", "A balloon weight and transport bag", "A loyalty card", "A candle"], a: 1, w: "The always rule: weight and bag with every balloon sale." },
      { q: "Which is the 'strong' way to offer a cake board?", o: ["\"Want a board?\"", "\"Do you need a board to sit that under? It makes carrying and serving so much easier.\"", "\"You have to buy a board.\"", "\"Boards are on aisle 3.\""], a: 1, w: "Give a reason, not just a product." },
      { q: "Why do we hold the checkout until the balloons are arranged and inflated?", o: ["The till is slow", "Customers browse while waiting and add to one transaction", "It's company policy to annoy people", "So the receipt prints better"], a: 1, w: "The delayed checkout lets customers spot items they missed, and they prefer a single receipt." },
      { q: "A customer is buying a 3-balloon arrangement ($13.50). What's a good upgrade?", o: ["A 5-balloon arrangement for $20.50", "A cake mix", "Nothing, they're not interested", "A pinata"], a: 0, w: "A small price jump makes a much bigger impact on the table." },
      { q: "A customer buys a pinata. What do you offer?", o: ["Centrepieces", "Food colour", "A pinata stick", "A cake box"], a: 2, w: "Suggest what actually fits the purchase." },
      { q: "A balloon buyer is paying. What's the best 'golden line' cross-sell?", o: ["\"Have you sorted a cake yet? Cake boards and boxes are right there.\"", "\"Is that everything? Hurry up please.\"", "\"You should buy more.\"", "\"We have flour.\""], a: 0, w: "'Have you sorted [the other obvious thing] yet?' saves them a second trip." }
    ]
  },

  /* ------------------------------------------------------------ 3 */
  {
    id: "balloons", icon: "🎈", title: "Balloon Types and Pricing",
    blurb: "What we stock, what it costs, and the FAQs customers ask.",
    lessons: [
      { title: "Our balloon range and the core price rule", body: `
        <div class="tip">🎈 <strong>Core rule:</strong> unless a sticker explicitly says otherwise, every price on a price tag <strong>includes the balloon, helium, string and Hi-Float</strong> (for latex).</div>
        <h4>Latex balloons</h4>
        <ul>
          <li>Helium-inflated in 4 sizes: <strong>30cm, 45cm, 60cm and 90cm</strong>.</li>
          <li>Uninflated in 12cm (air-fill / decoration only). All the sizes above are also available uninflated.</li>
        </ul>
        <h4>Foil balloons</h4>
        <p>A wide range of shapes and sizes: standard 18" round foils, <strong>Orbz</strong> (spheres) and <strong>Supershapes</strong> (large characters and numbers).</p>
        <h4>Prices to know (check the price list before quoting)</h4>
        <table>
          <tr><th>Balloon</th><th>Price</th></tr>
          <tr><td>Latex 30cm</td><td>$3.50</td></tr>
          <tr><td>Printed latex 30cm</td><td>$4.50</td></tr>
          <tr><td>Confetti 30cm</td><td>$5.00</td></tr>
          <tr><td>Standard foil</td><td>$13.95</td></tr>
          <tr><td>Hearts and stars foil</td><td>$12.95</td></tr>
          <tr><td>Number foil</td><td>$20.95</td></tr>
          <tr><td>Supershape foil</td><td>$26.95</td></tr>
        </table>
        <p class="muted">Prices change. The full inflation price list is in the store folder and on the Shopify POS.</p>` },
      { title: "Balloon FAQs and customer care", body: `
        <h4>How long do balloons last?</h4>
        <ul>
          <li>30cm standard latex: <strong>2 to 3 days</strong> (thanks to Hi-Float)</li>
          <li>Foil balloons: <strong>4 to 6 days</strong></li>
          <li>Confetti balloons: <strong>12 hours</strong></li>
        </ul>
        <p>Lifespans change with temperature. Advise customers to keep balloons away from direct sunlight and extreme heat.</p>
        <h4>What does Hi-Float do?</h4>
        <p>It's a gel-like substance coated inside latex balloons. It seals the pores of the rubber, trapping the helium so the balloon floats much longer.</p>
        <h4>Do we sell balloons uninflated?</h4>
        <p>Yes, with a separate price list. <strong>Pro-tip:</strong> if a customer buys uninflated now and brings it back later for inflation, charge full price and print a receipt for them to bring back.</p>
        <h4>Do we inflate customer-owned balloons?</h4>
        <ul>
          <li><strong>Foils: yes. Latex: no.</strong></li>
          <li>We can't guarantee the quality of outside balloons. If one pops during inflation or deflates quickly, <strong>no refund or replacement</strong>.</li>
        </ul>
        <h4>Can we top up balloons?</h4>
        <p>Yes, but <strong>only foils</strong>. Once a balloon has been inflated, we can't guarantee the self-sealing valve isn't damaged.</p>
        <h4>Should balloons stay in the transport bag?</h4>
        <p>No. Customers should take them out of the bag (or let them float out of the top) as soon as they get home. Heat gets trapped in the bag and can ruin the balloons.</p>` }
    ],
    skills: [
      "Knowing the main balloon prices by heart",
      "Explaining the core price rule (balloon, helium, string, Hi-Float)",
      "Answering 'how long will they last?' for latex, foil and confetti",
      "Explaining Hi-Float to a customer",
      "Explaining our policy on customer-owned balloons"
    ],
    quiz: [
      { q: "Unless a sticker says otherwise, what does a balloon price tag include?", o: ["Balloon only", "Balloon and string only", "Balloon, helium, string and Hi-Float (for latex)", "Balloon and a weight"], a: 2, w: "The core rule: the tag price covers it all." },
      { q: "How long does a 30cm standard latex balloon last (with Hi-Float)?", o: ["12 hours", "2 to 3 days", "4 to 6 days", "2 weeks"], a: 1, w: "Standard latex 2 to 3 days, foil 4 to 6 days, confetti about 12 hours." },
      { q: "How long do confetti balloons last?", o: ["12 hours", "2 to 3 days", "4 to 6 days", "A week"], a: 0, w: "Confetti balloons are the shortest-lived at around 12 hours." },
      { q: "What does Hi-Float do?", o: ["Makes balloons shiny", "Seals the rubber's pores so helium stays in longer", "Adds colour", "Stops balloons popping"], a: 1, w: "It's a gel coating that traps the helium inside." },
      { q: "A customer brings their own balloons. What can we inflate?", o: ["Latex only", "Foils only", "Both", "Neither"], a: 1, w: "Foils yes, latex no, because we can't guarantee outside latex quality." },
      { q: "Which balloons can be topped up?", o: ["Any balloon", "Only latex", "Only foils", "None"], a: 2, w: "After one inflation the self-sealing valve may be damaged, so top-ups are foils only." },
      { q: "What should customers do with balloons once they get home?", o: ["Leave them in the bag", "Take them out of the bag, as heat gets trapped", "Put them in the sun", "Deflate them"], a: 1, w: "Heat trapped inside the bag can ruin the balloons." }
    ]
  },

  /* ------------------------------------------------------------ 4 */
  {
    id: "inflating", icon: "💨", title: "Inflating Balloons and the Helium Machine",
    blurb: "Calibrating the machine, nozzles, foil vs latex and bouquets.",
    videos: [
      { title: "How to set the machine", url: "" },
      { title: "Inflating: foils vs latex", url: "assets/videos/foils-vs-latex.mp4" },
      { title: "How to change the helium tank", url: "assets/videos/change-helium-tank.mp4" },
      { title: "Blowing up an Orbz", url: "assets/videos/orbz.mp4" },
      { title: "Arranging balloon bouquets", url: "assets/videos/arranging.mp4" }
    ],
    lessons: [
      { title: "Calibrating the helium machine", body: `
        <div class="tip">The amount of helium the machine releases depends on the <strong>set pressure</strong> and <strong>how much gas is left in the tank</strong>. You may need to adjust through the day, especially after changing balloon size (like a 60cm).</div>
        <ol>
          <li><strong>Start the test inflate.</strong> Set the machine to <strong>0.5</strong> and inflate the balloon until it's roughly <strong>70%</strong> of the size you need.</li>
          <li><strong>Finish the inflation.</strong> Using the <strong>sizing template</strong>, adjust the setting up or down to inflate the rest of the way to full size.</li>
          <li><strong>Calculate the total.</strong> Add up the settings you used (for example 0.5 + 0.5 + 0.4 = <strong>1.4</strong>).</li>
          <li><strong>Program the machine.</strong> Program <strong>1.4 once</strong>, or <strong>0.7 twice</strong>.</li>
        </ol>
        <p>Now the machine is calibrated and ready to go.</p>` },
      { title: "Foils vs latex: nozzles and rules", body: `
        <div class="warn">⚠️ Latex and foil balloons use <strong>completely different nozzles and methods</strong>.</div>
        <h4>Foil balloons</h4>
        <ul>
          <li>Use the <strong>upright nozzle</strong>.</li>
          <li>Line up the balloon's self-sealing valve with the nozzle and press down.</li>
          <li>Don't panic when it lifts off: the gas flow naturally slows as the foil fills, to prevent popping.</li>
        </ul>
        <h4>Latex balloons</h4>
        <ul>
          <li>Use the <strong>angled nozzle</strong>.</li>
          <li>Inflate and size using the calibration steps above.</li>
          <li><strong>Always add Hi-Float to latex</strong>, unless it's for a <strong>gender reveal</strong> (the wet gel can make the confetti stick to the inside).</li>
        </ul>
        <p>Watch the videos on this page for Orbz and for arranging balloon bouquets the Party Mix way. Your trainer will also show you our bouquet photos.</p>` },
      { title: "Helium safety and shutdown", body: `
        <ul>
          <li>At closing, turn the main valve on the helium tank <strong>completely off</strong>, then power down the balloon machine.</li>
          <li>⚠️ <strong>Crucial gas rule:</strong> once the tank is closed, <strong>do NOT purge</strong> or let the leftover gas out of the regulator or machine line. Leave the residual line pressure as it is.</li>
          <li>At close, wipe down and sanitise the balloon machine and clean and refill the Hi-Float bottle as needed.</li>
          <li>Put damaged balloons in the <strong>damaged box</strong> so they can go back to the supplier.</li>
          <li>On a busy day tomorrow, you may <strong>pre-inflate foils only</strong> the night before. They hold gas much longer than latex.</li>
        </ul>` }
    ],
    skills: [
      "Calibrating the machine with the 0.5 test and sizing template",
      "Using the right nozzle for foils and for latex",
      "Adding Hi-Float to latex (and knowing the gender reveal exception)",
      "Inflating an Orbz",
      "Changing the helium tank",
      "Arranging a balloon bouquet in the Party Mix style",
      "Closing the helium tank safely (no purging)"
    ],
    quiz: [
      { q: "What setting do you start the test inflate on?", o: ["0.1", "0.5", "1.0", "2.0"], a: 1, w: "Start at 0.5 and inflate to about 70% of the size you need." },
      { q: "Your test inflate settings add up to 1.4. What do you program into the machine?", o: ["1.4 once, or 0.7 twice", "1.4 twice, or 0.7 once", "2.8 once, or 1.4 twice", "0.5 once, the first test setting"], a: 0, w: "Either way it adds up to 1.4." },
      { q: "Which nozzle do foil balloons use?", o: ["The angled nozzle", "The upright nozzle", "Either", "Neither: use a hand pump"], a: 1, w: "Foils use the upright nozzle; latex uses the angled nozzle." },
      { q: "When should you NOT add Hi-Float to a latex balloon?", o: ["For a birthday", "For a gender reveal", "For 60cm balloons", "For red balloons"], a: 1, w: "The wet gel can make the confetti stick to the inside of a gender reveal balloon." },
      { q: "After closing the helium tank at night, what must you NOT do?", o: ["Turn the machine off", "Purge the gas from the regulator or line", "Close the valve", "Wipe the machine"], a: 1, w: "Leave residual line pressure as it is." },
      { q: "Which balloons can you pre-inflate the night before a busy day?", o: ["Latex only", "Foils only", "Confetti only", "All balloons"], a: 1, w: "Foils hold gas much longer than latex." }
    ]
  },

  /* ------------------------------------------------------------ 5 */
  {
    id: "orders", icon: "📝", title: "Balloon Orders and Order Forms",
    blurb: "Take a balloon order the same way, every time. Includes practice scenarios.",
    videos: [ { title: "How to fill out a balloon order form", url: "assets/videos/balloon-order-form.mp4" } ],
    lessons: [
      { title: "Five must-dos for every balloon order", body: `
        <p>A balloon order is a promise to someone's party, so we do it the same way every time using the Shopify POS:</p>
        <ol>
          <li>👤 <strong>Add the customer</strong> to the order.</li>
          <li>📅 <strong>Add pickup details</strong> in the order notes: the <strong>date, the day of the week and the time</strong>. Notes print on the receipt.</li>
          <li>🎈 <strong>Ask for a balloon weight and bag.</strong> Prompt every customer.</li>
          <li>📋 <strong>Complete the detailed order form</strong> clearly and accurately, every field filled in.</li>
          <li>🧾 <strong>Print 2 receipts:</strong> one for the customer, one stapled to the back of the order form.</li>
        </ol>
        <h4>Why the order note matters</h4>
        <ul>
          <li><strong>For the customer:</strong> they can double-check when to collect.</li>
          <li><strong>For the team:</strong> a reliable record if there are questions later.</li>
        </ul>
        <div class="warn"><strong>Cancelling a balloon order:</strong><br>• Already inflated: <strong>no refund</strong>.<br>• Not inflated, but vinyl is done or stock has been ordered in: <strong>part fee</strong>. The manager decides it, usually the cost so far or the value of the vinyl.<br>• Not inflated and nothing done for the order: <strong>full refund</strong>.<br>Double-check the details with the customer and let them know.</div>` },
      { title: "Pickup times, timing and phone orders", body: `
        <h4>Opening and pickup hours</h4>
        <table>
          <tr><th></th><th>Doors open</th><th>Pickup window</th></tr>
          <tr><td>Mon to Sat</td><td>9:00 am to 5:30 pm</td><td>9:15 am to 5:15 pm</td></tr>
          <tr><td>Sunday</td><td>11:00 am to 3:00 pm</td><td>11:15 am to 2:45 pm</td></tr>
        </table>
        <p>We're closed for most public holidays. The earliest pickups are <strong>9:15 am on weekdays</strong> and <strong>9:00 am on Saturdays</strong>.</p>
        <div class="tip">⏱️ <strong>The 90-minute rule:</strong> start inflating a balloon order <strong>1.5 hours before its pickup time</strong>. Knock out early orders while the shop is quiet so you aren't stuck inflating while a queue forms.</div>
        <h4>Phone orders</h4>
        <ul>
          <li><strong>Balloons:</strong> we require <strong>full payment before we inflate</strong>. Fill out the order form exactly like a normal one.</li>
          <li><strong>Other products:</strong> we can hold them for a maximum of <strong>24 hours</strong> without payment.</li>
          <li>Take payment over the phone using the POS steps your trainer shows you, then <strong>text or email the receipt</strong> to the customer.</li>
        </ul>` }
    ],
    practice: [
      { brief: "Sarah Nguyen rings the shop on 0412 345 678. She wants a 'Happy Birthday' foil and six pink latex 30cm balloons for her daughter's party. She'll pick them up on Saturday 28 November at 10:00 am. She's happy to pay now over the phone and says she's fine to have a weight and bag.",
        name: /sarah/i, phone: "0412345678", date: /28/, day: /sat/i, time: /(\b10(:?00)?\s*(am)?\b)/i,
        dateShow: "28 November", dayShow: "Saturday", timeShow: "10:00 am", payment: "full" },
      { brief: "Mark Taylor (0400 111 222) wants a number '3' foil and five confetti balloons. He'd like to collect on Thursday 3 December at 4:00 pm. He'll pay when he picks up, and wants a weight and bag too.",
        name: /mark/i, phone: "0400111222", date: /\b3\b/, day: /thu/i, time: /(4(:?00)?\s*pm|16:?00)/i,
        dateShow: "3 December", dayShow: "Thursday", timeShow: "4:00 pm", payment: "pickup" },
      { brief: "Priya Singh (0433 987 654) is in the shop and wants two latex balloon bouquets for a baby shower. Pickup is Sunday 6 December at 12:00 pm. She'll pay in store today. She doesn't need a weight and bag, but you should still offer.",
        name: /priya/i, phone: "0433987654", date: /\b6\b/, day: /sun/i, time: /(12(:?00)?\s*(pm)?)/i,
        dateShow: "6 December", dayShow: "Sunday", timeShow: "12:00 pm", payment: "instore" }
    ],
    skills: [
      "Adding the customer and the pickup date, day and time to the order note",
      "Offering a weight and bag on every balloon order",
      "Filling in the detailed order form completely",
      "Printing 2 receipts and attaching one to the form",
      "Taking a phone order, with payment before inflating",
      "Practice run with an employee playing the customer"
    ],
    quiz: [
      { q: "Which THREE pickup details go in the POS order note?", o: ["Date, day of the week and time", "Name, phone and email", "Date only", "Time only"], a: 0, w: "Date, day and time, so the receipt and our records are clear." },
      { q: "How many receipts are required for a balloon order, and where do they go?", o: ["Two: one for the customer, one for the back of the order form", "One, which is given to the customer to bring back on pickup", "One, which is stapled to the back of the order form", "None, unless the customer asks for one at the counter"], a: 0, w: "One for the customer and one stapled to the back of the order form." },
      { q: "When should you start inflating an order due at 11:00 am?", o: ["9:30 am", "10:45 am", "10:55 am", "8:00 am the day before"], a: 0, w: "The 90-minute rule: start 1.5 hours before pickup." },
      { q: "A customer phones to order balloons for this afternoon and asks to pay when they pick up. What do you tell them?", o: ["We require payment prior to inflation, so I can take payment over the phone now", "Pay half now over the phone and the other half when you collect", "We can hold the order for 24 hours without payment and start inflating", "That's fine, we'll inflate them now and you can pay at pickup"], a: 0, w: "Phone and later orders are paid in full before we inflate." },
      { q: "How long can we hold non-balloon items for a phone order without payment?", o: ["1 hour", "24 hours", "3 days", "A week"], a: 1, w: "A maximum of 24 hours." },
      { q: "What is the earliest weekday pickup time?", o: ["8:30 am", "9:00 am", "9:15 am", "10:00 am"], a: 2, w: "Weekdays 9:15 am; Saturdays 9:00 am; Sundays 11:15 am." },
      { q: "A customer wants to cancel a balloon order. When can we give a full refund?", o: ["Only if it isn't inflated, no vinyl is done and nothing has been ordered in", "Any time before the pickup time written on the order form", "Even after the balloons are inflated, if they ask nicely", "Never, because all balloon orders are non-refundable"], a: 0, w: "Inflated: no refund. Not inflated but vinyl done or stock ordered in: a part fee the manager decides. Otherwise: full refund." }
    ]
  },

  /* ------------------------------------------------------------ 6 */
  {
    id: "special", icon: "✨", title: "Special Orders: Vinyl, Garlands, Acrylic, Hire and Delivery",
    blurb: "The extra order types that need extra care.",
    videos: [
      { title: "Filling out a vinyl order form", url: "assets/videos/vinyl-order-form.mp4" },
      { title: "Applying vinyls", url: "" },
      { title: "Taking garland orders", url: "" },
      { title: "Refunding hire bonds", url: "assets/videos/refund-bond.mp4" }
    ],
    lessons: [
      { title: "Vinyl orders", body: `
        <p>Vinyl lettering personalises balloons. Because it's custom, follow these steps carefully.</p>
        <ul>
          <li>⏱️ <strong>24 hours' notice</strong> is usually needed. For a same-day request, check with the <strong>working manager</strong> first.</li>
          <li>❌ <strong>No vinyl on 30cm latex.</strong> ✅ Most foils and larger latex are fine.</li>
          <li>🎨 Always check which vinyl <strong>colours</strong> are in stock before finalising.</li>
          <li>💰 <strong>Name only: $15. Custom message: $20.</strong></li>
          <li>✍️ Show the <strong>font sheet</strong>. If they aren't picky, keep it simple and write a basic description (e.g. 'cursive').</li>
        </ul>
        <p>Fill out a <strong>Vinyl Order Form</strong> every time: customer's name, exact text, balloon type it's going on, quantity, vinyl colour and font style.</p>` },
      { title: "Garland orders", body: `
        <div class="warn">⏳ <strong>Always check the customer's required date with the manager before taking details</strong>, to make sure we have capacity.</div>
        <ol>
          <li><strong>Gather the details:</strong> length (<strong>2 metres is our standard</strong>), colours, style (<strong>blocked</strong> or <strong>mixed</strong>), and delivery or pickup. For delivery, check the diary that the <strong>van</strong> is free (we don't deliver Sundays). Extras: 12cm mini bunches, 46cm and 60cm individual balloons. Check stock for their colours.</li>
          <li><strong>The upsell:</strong> we <strong>hire arch and circle meshes</strong>, the ideal frames for tying garlands. Check the package sheet for combinations and pricing.</li>
          <li><strong>The order form:</strong> include length, add-ons, colours, style and delivery or pickup. Complete the rest like a normal balloon order, then pull a handful of each chosen colour and set them aside.</li>
        </ol>` },
      { title: "Acrylic orders", body: `
        <p>Take the customer to the display board near the acrylic machine to choose a colour and a font number.</p>
        <table>
          <tr><th>Product</th><th>Base price</th><th>What it is</th></tr>
          <tr><td>Cake topper</td><td>$19.95</td><td>Stands upright on the cake (includes a stick)</td></tr>
          <tr><td>Fropper</td><td>$15.95</td><td>Sticks to the front of the cake</td></tr>
          <tr><td>Charm</td><td>$15.95</td><td>Lies flat on top of the cake</td></tr>
        </table>
        <ul>
          <li><strong>Width:</strong> 4" or 5" standard; 6" standard; 7" +$2.00; 8" +$4.50.</li>
          <li><strong>Colour:</strong> standard solid colours; mirror colours (gold, rose gold, silver) +$5.00.</li>
          <li><strong>Words:</strong> 1 to 2 words included; 3 words +$5.00; 4 words +$10.00.</li>
          <li><strong>Stick length (toppers):</strong> 3" included; 4" +$2.00.</li>
          <li><strong>Add-ons:</strong> double layered (two colours) +$10.00; draft approval +$5.00; rush order +$5.00.</li>
          <li>Write the exact text, font number and notes. Add up the total and mark <strong>PAID or NOT PAID</strong> clearly. Anything custom: check with the supervisor.</li>
        </ul>` },
      { title: "Hire orders and bonds", body: `
        <ol>
          <li><strong>Check availability (the 5-day window).</strong> Open the hire diary and check the requested date, <strong>two days before and two days after</strong>.</li>
          <li><strong>Complete the order and payment.</strong> Fill out the form like a normal balloon order. The <strong>booking fee is paid upfront</strong> to secure the date. The <strong>$100 bond</strong> can be paid now or at pickup.</li>
          <li><strong>Hire agreement.</strong> Open the digital agreement on the store tablet. The customer reads and fills in their details, you fill in the admin spaces, then the customer <strong>signs</strong>.</li>
        </ol>
        <h4>Bonds</h4>
        <ul>
          <li>Every hire needs a <strong>$100 bond</strong> unless a manager explicitly exempts the customer.</li>
          <li>The bond can be paid by card or cash but must be <strong>refunded by the exact same method</strong>.</li>
          <li>On return: refund the bond, print <strong>two receipts</strong>, hand one to the customer, have them <strong>sign our copy</strong>, then staple it to the original hire form and file it in the binder.</li>
        </ul>` },
      { title: "Balloon delivery", body: `
        <ul>
          <li>We deliver <strong>balloon garlands</strong> and regular <strong>balloon orders over $40</strong>.</li>
          <li>Fees are based on the <strong>delivery postcode</strong> (check the postcode price list).</li>
          <li>📅 <strong>Monday to Friday:</strong> 1:00 pm to 5:30 pm. <strong>No exact time slots.</strong></li>
          <li>📅 <strong>Saturday:</strong> check availability with a manager first.</li>
          <li>❌ <strong>Sunday:</strong> no deliveries.</li>
          <li>📍 If the postcode isn't on the price list, <strong>we can't deliver</strong>.</li>
          <li>👤 Someone must be at the address to receive the balloons. If nobody's there, a re-delivery charge may apply.</li>
        </ul>` }
    ],
    skills: [
      "Taking a vinyl order (24 hours, no 30cm latex, form filled in)",
      "Taking a garland order (manager date check first)",
      "Offering hire meshes with a garland",
      "Taking an acrylic order and adding up the price",
      "Taking a hire order with the 5-day window check",
      "Using the digital hire agreement",
      "Refunding a hire bond and filing the paperwork",
      "Booking a delivery and checking the postcode"
    ],
    quiz: [
      { q: "What notice do vinyl orders usually need?", o: ["None", "2 hours", "24 hours", "1 week"], a: 2, w: "Usually 24 hours. For same-day, check with the working manager." },
      { q: "Which balloon CAN'T have vinyl applied?", o: ["Foil balloons", "Larger latex balloons", "Standard 30cm latex", "Supershape foils"], a: 2, w: "Vinyl can't go on standard 30cm latex." },
      { q: "A garland customer gives a date. What's the FIRST thing you do?", o: ["Take the deposit", "Check the date with the manager", "Start inflating", "Print receipts"], a: 1, w: "Always check the date with the manager before taking details, to confirm capacity." },
      { q: "What upsell goes perfectly with a garland order?", o: ["Pinata", "Hire arch or circle meshes", "Cake mix", "Candles"], a: 1, w: "Meshes are the ideal frames to tie garlands to." },
      { q: "How many days do you check in the hire diary?", o: ["Just the requested date", "The date plus 2 days before and 2 days after (5 days)", "A week before", "The month"], a: 1, w: "The 5-day window covers prep, pickup and returns for other customers." },
      { q: "A customer paid a $100 bond in cash. How is it refunded?", o: ["By card", "By cash, the same method", "By store credit", "By bank transfer"], a: 1, w: "Bonds are always refunded by the original payment method." },
      { q: "Which day do we NOT deliver?", o: ["Monday", "Friday", "Saturday", "Sunday"], a: 3, w: "No Sunday deliveries. Saturday needs a manager check." },
      { q: "A balloon order for delivery must be at least how much (apart from garlands)?", o: ["$10", "$20", "Over $40", "Over $100"], a: 2, w: "We deliver garlands and regular balloon orders over $40." }
    ]
  },

  /* ------------------------------------------------------------ 7 */
  {
    id: "pos", icon: "💻", title: "Shopify POS, Accounts and Payments",
    blurb: "Customer accounts, loyalty points, ABN customers, custom sales and payments.",
    videos: [
      { title: "Adding customer accounts to sales", url: "assets/videos/add-customer.mp4" },
      { title: "Checking / redeeming loyalty rewards", url: "assets/videos/loyalty-points.mp4" },
      { title: "Custom sales", url: "assets/videos/custom-sale.mp4" },
      { title: "Adding an order note (balloon pickup)", url: "assets/videos/order-note.mp4" },
      { title: "Card payments", url: "assets/videos/card-payment.mp4" },
      { title: "Cash payments", url: "assets/videos/cash-payment.mp4" },
      { title: "Split payments", url: "assets/videos/split-payment.mp4" },
      { title: "Taking payment over the phone (manual card entry)", url: "assets/videos/phone-card-payment.mp4" }
    ],
    lessons: [
      { title: "Customer accounts and loyalty", body: `
        <p>Always ask if the customer has an account <strong>before finalising a transaction</strong>. Look up an existing one or create one on the spot. Attaching accounts tracks reward points and makes sure ABN customers get the right discount.</p>
        <h4>New account details to collect</h4>
        <ul>
          <li>👤 Full name (first and last)</li>
          <li>📧 Email address</li>
          <li>📞 Phone number</li>
          <li>🎂 <strong>Birthday</strong> (crucial: customers get a <strong>$10 credit on their birthday</strong>)</li>
        </ul>
        <h4>How loyalty points work</h4>
        <ul>
          <li><strong>$1 spent = 1 point</strong></li>
          <li><strong>200 points = $10 discount</strong></li>
          <li><strong>500 points = $25 discount</strong></li>
        </ul>
        <h4>ABN customers</h4>
        <div class="warn">🛑 If a customer says they're an <strong>ABN customer</strong> (they own or operate a business), <strong>check with a manager</strong> before setting up or changing their account.</div>
        <ul>
          <li>❌ ABN accounts do <strong>not</strong> earn loyalty points.</li>
          <li>✅ Instead they get an upfront <strong>15% discount</strong>.</li>
        </ul>` },
      { title: "Order notes and custom sales", body: `
        <h4>Order notes</h4>
        <p>Anything you type in the Order Notes prints on the customer's receipt. For <strong>every balloon order</strong> type the pickup <strong>date, day of the week and time</strong>.</p>
        <h4>Items without a barcode</h4>
        <ol>
          <li><strong>Search the POS first</strong> by name or description. This keeps stock levels in sync.</li>
          <li>Only if it can't be found anywhere, use a <strong>Custom Sale</strong>.</li>
        </ol>
        <div class="warn">Always exhaust the POS search before using a custom sale. Too many custom sales throw off inventory tracking.</div>` },
      { title: "Payment types", body: `
        <h4>✅ We accept</h4>
        <ul>
          <li>💳 Visa and Mastercard</li>
          <li>💵 Cash</li>
          <li>🔄 Split payments (e.g. part cash, part card)</li>
          <li>📞 Payment over the phone</li>
        </ul>
        <h4>❌ We do NOT accept</h4>
        <ul><li>American Express (Amex)</li><li>Afterpay <strong>in store</strong> (it's only available on our website)</li><li>Zip Pay (not in store or online)</li></ul>` }
    ],
    skills: [
      "Asking every customer if they have an account",
      "Creating a new account with all four details",
      "Checking and redeeming loyalty rewards",
      "Handling an ABN customer (manager check, 15%)",
      "Adding order notes to a sale",
      "Searching the POS before using a custom sale",
      "Taking card, cash, split and phone payments"
    ],
    quiz: [
      { q: "Which detail gives the customer a $10 credit on the day?", o: ["Phone number", "Email", "Birthday", "Postcode"], a: 2, w: "We collect birthdays so customers get a $10 birthday credit." },
      { q: "How many points does a $200 spend earn, and what's 200 points worth?", o: ["200 points = $10", "200 points = $20", "20 points = $10", "200 points = $5"], a: 0, w: "$1 = 1 point; 200 points = $10; 500 points = $25." },
      { q: "A customer says they have an ABN. What do you do?", o: ["Give 20% off immediately", "Check with a manager before setting up or changing the account", "Tell them we don't do business accounts", "Give double points"], a: 1, w: "ABN accounts need a manager check. They get 15% off instead of points." },
      { q: "What do ABN accounts receive instead of loyalty points?", o: ["Free delivery", "An upfront 15% discount", "A $10 voucher", "Nothing"], a: 1, w: "ABN accounts don't earn points but get 15% off." },
      { q: "An item has no barcode. What's the FIRST thing to try?", o: ["Custom sale", "Search the POS by name or description", "Guess the price", "Skip it"], a: 1, w: "Custom sales hurt inventory accuracy, so search first." },
      { q: "Which payment type do we NOT accept in store?", o: ["Amex", "Cash", "Mastercard", "Split payments"], a: 0, w: "In store we don't take Amex, Afterpay or Zip Pay." }
    ]
  },

  /* ------------------------------------------------------------ 8 */
  {
    id: "refunds", icon: "🔄", title: "Refunds, Exchanges and Store Policies",
    blurb: "Process refunds and exchanges correctly and explain the rules clearly.",
    videos: [
      { title: "Refunding an online order in Shopify", url: "" },
      { title: "Exchanging an online order in Shopify", url: "" }
    ],
    lessons: [
      { title: "In-store refunds", body: `
        <div class="tip">📌 The customer must have their <strong>receipt</strong>. They do <strong>not</strong> need their payment card.</div>
        <ol>
          <li><strong>Verify the items.</strong> Check the receipt to confirm the product is listed. <strong>Edible products: pause and check with the manager first.</strong></li>
          <li><strong>Process the refund.</strong> Scan the barcode at the bottom of the receipt and refund <strong>only the items brought back</strong>. The refund goes back to the <strong>original payment method</strong> (cash to cash, card to card).</li>
          <li><strong>Paperwork.</strong> Print two receipts. The customer signs the <strong>store copy</strong> (we keep it). Hand the customer their copy (<strong>mandatory for card refunds</strong>).</li>
        </ol>
        <p>Let the customer know card refunds can take <strong>up to a week</strong> to clear, and to call the store if there are any issues.</p>
        <h4>Edible products</h4>
        <p>Generally, if the seal is broken we don't accept the return. But <strong>always check with the working manager first</strong>: they have the final say.</p>` },
      { title: "Exchanges and online refunds", body: `
        <h4>Exchanges on the POS</h4>
        <ol>
          <li>Scan the customer's receipt like a normal refund.</li>
          <li>Instead of finalising the return, choose the option to <strong>add items</strong>.</li>
          <li>Return the item they brought back and add the new item. Print two receipts and have the customer sign ours.</li>
        </ol>
        <h4>Online order refunds</h4>
        <div class="warn">💻 <strong>All online orders are refunded online through Shopify.</strong> Never refund an online order through the in-store register.</div>
        <p><strong>Try to save the sale first</strong> (unless the customer asks for a refund right away):</p>
        <ol>
          <li>Call or email the customer and recommend similar products.</li>
          <li>If they want the original item but it's out of stock, check with a manager whether it can be ordered.</li>
          <li>Ask if they're willing to wait for it.</li>
          <li>If not, tell them you'll process the refund.</li>
        </ol>` },
      { title: "Key policies to know", body: `
        <table>
          <tr><th>Topic</th><th>What to know</th></tr>
          <tr><td>Returns</td><td>7 days from purchase, unused, in original packaging, with receipt.</td></tr>
          <tr><td>Can't be returned</td><td>Perishables (cake mixes, icings, fondant, buttercream, frozen products), gift cards, sale items and <strong>inflated balloons</strong>.</td></tr>
          <tr><td>Cancelled balloon orders</td><td>Inflated: no refund. Not inflated but vinyl done or stock ordered in: part fee (manager decides). Nothing done yet: full refund.</td></tr>
          <tr><td>Edible images and other custom orders</td><td>Non-refundable once placed.</td></tr>
          <tr><td>Damaged, popped or punctured balloons</td><td>The customer brings the balloon back (with their receipt, or we find the transaction). We replace or refund it. The balloon goes in the <strong>damaged box</strong>.</td></tr>
          <tr><td>Shipping</td><td>Parcel Post or Express Post. Free over $100 in metro areas. Orders before 8am AWST dispatch the same day if in stock. Helium balloons aren't posted.</td></tr>
          <tr><td>Hours</td><td>Mon to Sat 9:00 am to 5:30 pm; Sunday 11:00 am to 3:00 pm; closed public holidays.</td></tr>
        </table>
        <p>Read the policy pages on the Party Mix website too. When unsure, say "Let me check that for you" and ask the working manager.</p>` }
    ],
    skills: [
      "Processing an in-store refund (scan receipt, original method, 2 receipts)",
      "Checking with the manager on edible refunds",
      "Processing an exchange on the POS",
      "Refunding an online order through Shopify",
      "Explaining the 7-day return policy and what can't be returned",
      "Explaining balloon replacements and cancellations"
    ],
    quiz: [
      { q: "What does a customer need for an in-store refund?", o: ["The payment card", "Their receipt", "ID", "A manager's note"], a: 1, w: "The receipt is required. The card isn't." },
      { q: "A customer paid by card. How is the refund paid?", o: ["Cash", "Store credit", "Back to the same card", "Bank transfer"], a: 2, w: "Refunds always go back to the original payment method." },
      { q: "An online order must be refunded...", o: ["At the in-store register", "Online through Shopify", "With cash", "By the owner only"], a: 1, w: "All online refunds go through Shopify, never the register." },
      { q: "A customer wants to return an opened tub of buttercream. What do you do?", o: ["Refuse straight away", "Refund immediately", "Check with the working manager first", "Offer store credit"], a: 2, w: "Broken seal generally means no return, but the manager has the final say." },
      { q: "How many days do customers have to return an unused item?", o: ["3", "7", "14", "30"], a: 1, w: "7 days from purchase, unused, in original packaging, with receipt." },
      { q: "Which of these can't be returned just because the customer changed their mind?", o: ["Inflated balloons", "Cake boards", "Candles", "Piping bags"], a: 0, w: "Inflated balloons can't be returned for a change of mind. Damaged ones are replaced or refunded." },
      { q: "A customer asks for a refund on an out-of-stock online item. What's the best FIRST move?", o: ["Refund immediately, always", "Recommend alternatives, or check if it can be ordered and if they'll wait", "Ignore them", "Tell them to call back"], a: 1, w: "Try to save the sale, unless the customer asks for a refund from the start." }
    ]
  },

  /* ------------------------------------------------------------ 9 */
  {
    id: "cakebasics", icon: "🎂", title: "Cake Section: Boards, Boxes, Mixes and Stock",
    blurb: "Cake boards and boxes, matching sizes, cake mixes and how to stock the shelves.",
    lessons: [
      { title: "Cake boxes and boards", body: `
        <h4>Boxes</h4>
        <ul>
          <li>Standard cake boxes from <strong>6" up to 16"</strong> wide or long. The tallest we stock is <strong>12" high</strong>.</li>
          <li>Rectangle boxes in 2 sizes. Treat boxes: cookie boxes, catering trays and cupcake boxes (with matching inserts).</li>
        </ul>
        <h4>Boards</h4>
        <ul>
          <li><strong>Standard round:</strong> 6" to 16". <strong>Square:</strong> 6" to 12".</li>
          <li><strong>Drum boards (round, 8" to 14"):</strong> much thicker and sturdier. Best for <strong>taller, heavier cakes</strong>.</li>
          <li><strong>Compressed boards</strong> (round 4" to 14", square 4" to 12"): thinner, for <strong>structural support</strong>. Used between layers in tiered cakes and as the base for lighter cakes like sponge.</li>
          <li><strong>Perforated round compressed boards</strong> have a pre-cut centre hole so a central dowel passes easily through multiple tiers.</li>
        </ul>
        <div class="tip">📏 <strong>Matching a board to a box:</strong> follow the board's diameter. A 12" board fits a 12" box. No exact match? Choose the <strong>closest larger</strong> box (a 9" board goes in a 10" box).</div>
        <div class="tip">💰 We offer <strong>bulk pricing</strong> on most boxes and boards. If someone is buying several, remind them to check the bulk rates.</div>` },
      { title: "Cake mixes: how much does 1kg make?", body: `
        <p>We stock commercial cake mixes in bulk <strong>15kg bags</strong> and <strong>1kg bags</strong>. Always help customers plan how much cake or how many cupcakes a 1kg mix will yield.</p>
        <table>
          <tr><th>Mix</th><th>Cake</th><th>Cupcakes</th></tr>
          <tr><td>Buttacake and Pettina Chocolate</td><td>One 8" x 3" round</td><td>About 24 to 30</td></tr>
          <tr><td>All other mixes (White Mudcake, Red Velvet etc.)</td><td>One 8" x 4" round (taller)</td><td>About 24 to 28</td></tr>
        </table>
        <div class="tip">Always tell customers to check the front label of their mix. Water and egg ratios vary slightly between flavours. Cake mixes are perishable and can't be returned.</div>` },
      { title: "Stocking the cake shelves", body: `
        <h4>Where extra stock lives</h4>
        <ul>
          <li>🔙 <strong>The back of the shop:</strong> balloons, cake ball kits and toppers, balloon weights.</li>
          <li>⬆️ <strong>Up high at the front, above the shelves:</strong> cake boxes, cake boards, cake ball toppers.</li>
        </ul>
        <div class="warn">🚨 <strong>Cake boxes and boards go out one at a time.</strong> They come in sleeve packs of 5 and 10. Take every box or board out of the sleeve and put them on the shelf as <strong>single items at the single price</strong>. Never put a full sleeve on the shelf. We don't want anyone scanning a pack of 10 for the price of one.</div>
        <h4>While you're refilling</h4>
        <ul>
          <li>Pull products forward so the shelves look full and neat.</li>
          <li>Labels face the front.</li>
          <li>Cake mixes: shortest best-before dates at the front, newer stock behind.</li>
        </ul>` }
    ],
    skills: [
      "Matching a board to a box (and choosing the closest larger box)",
      "Explaining drum boards vs standard vs compressed boards",
      "Telling a customer how much a 1kg mix makes",
      "Taking cake boxes and boards out of sleeve packs before shelving",
      "Rotating cake mixes by best-before date",
      "Knowing where back stock and overhead stock is kept"
    ],
    quiz: [
      { q: "You're matching a 9\" board and there's no 9\" box. What do you choose?", o: ["An 8\" box", "A 10\" box (closest larger)", "A 16\" box", "No box"], a: 1, w: "Pick the closest larger box." },
      { q: "Which board is best for taller, heavier cakes?", o: ["Standard round board", "Drum board", "Compressed board", "Square board"], a: 1, w: "Drum boards are much thicker and sturdier." },
      { q: "What is a perforated compressed board for?", o: ["Cutting cake", "Letting a central dowel pass through multiple tiers", "Serving drinks", "Weighing balloons"], a: 1, w: "The pre-cut centre hole lets a dowel pass through the tiers." },
      { q: "What does a 1kg Buttacake mix make?", o: ["One 8\" x 3\" round cake, about 24 to 30 cupcakes", "Four cakes", "One 12\" cake", "Ten cupcakes"], a: 0, w: "Buttacake and Pettina Chocolate: one 8\" x 3\" round. Other mixes make an 8\" x 4\" cake." },
      { q: "A delivery of cake boxes arrives in sleeves of 10. How do they go on the shelf, and why?", o: ["All out of the sleeve and sold one at a time, so nobody scans 10 for the price of one", "Left in the sleeve with the single price on the front, so they stay clean", "A few loose for singles and the rest sealed, so restocking is quicker", "Kept in sleeves and only sold as packs of 10, so they don't get damaged"], a: 0, w: "Every box and board goes out as a single item at the single price." },
      { q: "Where are extra cake boxes and boards kept?", o: ["Back of the shop", "Up high at the front, above the shelves", "In the freezer", "Under the till"], a: 1, w: "Boxes, boards and cake ball toppers are overhead at the front. Balloons and weights are at the back." }
    ]
  },

  /* ------------------------------------------------------------ 10 */
  {
    id: "cakedeco", icon: "🧁", title: "Cake Decorating Products",
    blurb: "Fondant, colours, paints, flavours, icing and edible images.",
    lessons: [
      { title: "Fondant vs modelling paste", body: `
        <div class="warn">They look and feel almost identical on the shelf, especially <strong>Fondtastic</strong> where the packaging is nearly the same. <strong>Always double-check the label.</strong></div>
        <table>
          <tr><th></th><th>🍬 Fondant</th><th>🗿 Modelling paste (gum paste)</th></tr>
          <tr><td>Texture</td><td>Softer, more pliable</td><td>Sets quickly, dries much harder</td></tr>
          <tr><td>Best for</td><td>Draping over cakes and cookies, flat decorations and lettering</td><td>Standing 3D sculptures and figures that hold their own weight</td></tr>
          <tr><td>Taste</td><td>Pleasant, stays soft</td><td>Technically edible but not meant to be eaten. Gets unpleasantly hard</td></tr>
        </table>
        <div class="tip">💡 <strong>Budget alternative:</strong> if a customer needs both, suggest <strong>fondant + Tylose powder</strong>. Knead <strong>1 to 2 teaspoons of Tylose into every 500g of fondant</strong> to make gum paste.</div>
        <p>Pettinice (750g) and Fondtastic are our main fondants. Not sure how much to sell? Use the <strong>Fondant Guide</strong> on the website: about 510g covers an 8" round cake 3" high, so a 1kg tub covers most cakes. Fondant and icings are perishable and can't be returned.</p>` },
      { title: "Gel vs oil food colouring", body: `
        <p>The general rule: <strong>water and oil don't mix.</strong> The wrong colour can ruin buttercream or make chocolate <strong>seize</strong> (clump and harden).</p>
        <h4>💧 Gel colouring (Chefmaster and Loyal)</h4>
        <ul>
          <li>Water-based, highly concentrated. Deep colour without adding excess liquid.</li>
          <li>Best for <strong>fondant, macarons, royal icing, meringue and standard cake batter</strong>.</li>
          <li>Completely flavourless.</li>
          <li>⚠️ <strong>Avoid in chocolate</strong> or anything with high fat or oil: the water makes chocolate seize.</li>
        </ul>
        <h4>🛢️ Oil-based colouring (Colour Mill)</h4>
        <ul>
          <li>Formulated to bond with fats and oils. Richer, brighter colour using fewer drops.</li>
          <li>Best for <strong>buttercream, chocolate, ganache, fondant and butter-rich batters</strong>.</li>
          <li>Can carry a slight taste in massive quantities. For ultra-deep shades, suggest taste-testing.</li>
        </ul>
        <div class="tip"><strong>Golden rule:</strong> if the recipe contains fats or oils, reach for <strong>Colour Mill</strong>. If a customer's buttercream looks speckled or won't hold colour, a water-based gel can sometimes be the cause. Suggest Colour Mill.</div>
        <div class="tip">🖤❤️ <strong>Deep red or black buttercream:</strong> blend it with a <strong>stick blender</strong>, then leave it in the <strong>fridge overnight</strong> so the colour deepens. <strong>Black cocoa</strong> is another way to make buttercream black.</div>
        <p>Colour Mill has no gums, so colours can settle: give the bottle a good shake. Colours deepen over time, so colour the mixture and leave it overnight for the richest result.</p>` },
      { title: "Edible paints, flavourings and icing", body: `
        <h4>🎨 Edible paint solutions</h4>
        <div class="tip">✨ To turn <strong>lustre dust</strong> into paint, mix it with <strong>Rose Spirit</strong>.</div>
        <p><strong>Bakers Bond</strong> is edible <em>glue</em> for sticking things together. The others are for <strong>painting</strong> dusts, glitters and powders.</p>
        <ul>
          <li><strong>Rose Spirit (SPRINKS)</strong> and <strong>Paint Solution (Over The Top)</strong>: high-proof alcohol that evaporates instantly. Dry, matte finish without making fondant sticky.</li>
          <li><strong>Colour Mill Bakers Booze:</strong> pure alcohol-style, quick-dry, smudge-free in minutes.</li>
          <li><strong>Colour Mill Bakers Base:</strong> a thicker paint activator with more working time.</li>
          <li><strong>Colour Mill Bakers Binder:</strong> locks pigment down so it doesn't rub or flake. For airbrushing, stencilling or heavy coverage.</li>
        </ul>
        <h4>🧪 Flavouring</h4>
        <ul>
          <li><strong>Roberts Essence</strong> and <strong>SPRINKS flavouring:</strong> standard strength, water or alcohol based. Great for cakes, icings, buttercream, macarons. ⚠️ Avoid in real chocolate.</li>
          <li><strong>LorAnn Oils:</strong> super strength, <strong>3 to 4 times stronger</strong>. Use <em>drops</em> not teaspoons. Great for chocolates, ganache, candy. Check the bottle for chocolate suitability.</li>
          <li><strong>LorAnn Emulsions:</strong> bakery strength, water-based, <strong>don't bake out</strong> in the oven. Best for cakes, cookies, sweet breads. ⚠️ Avoid in chocolate.</li>
        </ul>
        <h4>🧁 'Icing' vs buttercream</h4>
        <p>'Icing' can mean anything sweet that covers a cake. Clarify: <em>"Are you looking for a creamy icing to spread and pipe (buttercream), or the dough-like icing you roll out and drape (fondant)?"</em></p>
        <h4>🍪 Embossers vs debossers</h4>
        <ul>
          <li><strong>Embosser</strong> (e.g. text stamps): presses <em>in</em>, leaving a <strong>sunken</strong> design. Great because you can paint the indents.</li>
          <li><strong>Debosser</strong> (e.g. Cooki Co cuts): you press fondant onto the plate, giving a <strong>raised</strong> 3D design.</li>
        </ul>` },
      { title: "Custom edible images", body: `
        <p>If a customer wants a topper that's out of stock or doesn't exist, offer a <strong>custom edible image</strong>.</p>
        <ul>
          <li>We can print any photo or image onto an icing sheet, and pre-cut some cupcake sizes.</li>
          <li><strong>Same-day service</strong> is available. <strong>Pre-cut images need at least 24 hours' notice.</strong></li>
          <li>Customers can email the image, or you can help them find one online in store.</li>
          <li><strong>Standard cake size is 17.5cm diameter.</strong> If unsure, default to this. Use the in-store baking tins to show them the size.</li>
          <li><strong>Cupcake pricing:</strong> the same image repeated (e.g. 24 identical logos) is the standard price. <strong>Different images</strong> on one sheet cost more because of the extra setup.</li>
          <li>Edible images are non-refundable once placed. Give out the aftercare flyer.</li>
        </ul>` }
    ],
    skills: [
      "Telling fondant and modelling paste apart (and checking the label)",
      "Choosing gel vs oil colour for a customer's recipe",
      "Explaining the Tylose + fondant trick",
      "Recommending the right paint: Rose Spirit, Bakers Booze, Base or Binder",
      "Explaining oils vs emulsions vs essences",
      "Explaining embossers vs debossers",
      "Taking a custom edible image order"
    ],
    quiz: [
      { q: "Which is best for building 3D figures that must stand up on their own?", o: ["Fondant", "Modelling paste (gum paste)", "Buttercream", "Royal icing"], a: 1, w: "Modelling paste dries much harder than fondant." },
      { q: "How much Tylose powder per 500g of fondant makes gum paste?", o: ["1 to 2 teaspoons", "1 cup", "A tablespoon per 100g", "None"], a: 0, w: "Knead 1 to 2 teaspoons of Tylose into every 500g of fondant." },
      { q: "A customer is colouring chocolate. Which colour should you recommend?", o: ["Chefmaster gel", "Loyal gel", "Colour Mill (oil-based)", "Any water-based colour"], a: 2, w: "Water-based gel makes chocolate seize. Oil-based Colour Mill bonds with fats." },
      { q: "A customer wants a deep, even colour in their buttercream. What do you recommend?", o: ["Colour Mill, which is oil-based and blends with the butter", "Supermarket liquid colouring, and plenty of it", "Extra icing sugar, which makes the colour stronger", "A splash of water to help the colour spread evenly"], a: 0, w: "Oil-based colour bonds with butter. Water-based gels can sometimes speckle." },
      { q: "What do you mix with lustre dust to make a paint?", o: ["Rose Spirit", "Water", "Vegetable oil", "Milk"], a: 0, w: "Rose Spirit evaporates quickly and leaves a dry finish." },
      { q: "Which flavouring is 3 to 4 times stronger than a standard essence?", o: ["Roberts Essence", "SPRINKS flavouring", "LorAnn Oils", "Vanilla extract"], a: 2, w: "LorAnn Oils are super strength: use drops, not teaspoons." },
      { q: "Which flavouring does NOT bake out in the oven?", o: ["Roberts Essence", "LorAnn Emulsions", "Rose Spirit", "Food spray"], a: 1, w: "Emulsions are bakery strength and stay robust after baking." },
      { q: "A customer wants the letters sunken into fondant. What do you show them?", o: ["Debosser", "Embosser (text stamps)", "Cutter", "Fondant mat"], a: 1, w: "Embossers press in (sunken). Debossers make a raised design." },
      { q: "What is our standard edible image cake size?", o: ["15cm", "17.5cm", "20cm", "25cm"], a: 1, w: "17.5cm is the default if the customer is unsure." }
    ]
  },

  /* ------------------------------------------------------------ 11 */
  {
    id: "party", icon: "🥳", title: "Party Supplies and Themes",
    blurb: "Selling a whole matching party: themes, cross-selling and where things go.",
    lessons: [
      { title: "Sell the whole party", body: `
        <p>Theme shoppers are planning a whole event. When you help them put together <strong>matching</strong> items across categories, it sounds helpful, not pushy.</p>
        <ul>
          <li>Ask <strong>"Is this for a specific theme or birthday?"</strong> and show items that match.</li>
          <li>We can usually put together a full coordinated set: <strong>bunting, napkins, party bags and favours</strong>.</li>
          <li>Kids' party products also pair with: <strong>lolly bag fillers, photobooth props, sleepover sets, banners and centrepieces</strong>.</li>
          <li>Pair a theme with <strong>balloons</strong> (a number balloon bouquet is a popular centrepiece) and <strong>cake supplies</strong>.</li>
          <li>If we don't have the exact item, think outside the box and suggest alternatives that match.</li>
        </ul>
        <div class="tip">🧠 <strong>Know your products.</strong> The more you know, the more you can help. Spend quiet time walking the party aisles and learning what is where. When you don't know an answer, say so and check, or ask the working manager.</div>` },
      { title: "Matching add-ons quick reference", body: `
        <table>
          <tr><th>If they pick...</th><th>Ask about...</th></tr>
          <tr><td>A character theme (e.g. Spiderman balloons)</td><td>The matching party supplies <em>and</em> cake supplies</td></tr>
          <tr><td>Banner</td><td>Centrepieces</td></tr>
          <tr><td>Pinata</td><td>A pinata stick (and lolly fillers)</td></tr>
          <tr><td>Party bags</td><td>Lolly bag fillers and favours</td></tr>
          <tr><td>Cake</td><td>Candles, toppers, board and box</td></tr>
          <tr><td>Balloons</td><td>Weights, transport bag, cake supplies</td></tr>
        </table>
        <p class="muted">Your trainer will walk you through the party aisles and our current best-selling themes during your first shifts.</p>` }
    ],
    skills: [
      "Finding a theme's matching party, balloon and cake products",
      "Walking the party aisles and knowing where things are",
      "Suggesting alternatives when we don't have the exact item",
      "Cross-selling across party, balloon and cake categories"
    ],
    quiz: [
      { q: "A customer is buying Spiderman balloons. What's a smart question?", o: ["\"Anything else?\"", "\"We have Spiderman party and cake supplies too. Are you doing a matching party?\"", "\"Balloons are $5.\"", "\"Do you want a receipt?\""], a: 1, w: "Theme shoppers plan whole events, so matching suggestions feel helpful." },
      { q: "What do you offer someone buying a banner?", o: ["Centrepieces", "Flour", "Cake mix", "Nothing"], a: 0, w: "Banner ➜ centrepieces." },
      { q: "We've sold out of rose gold plates and a customer wants them. What do you do?", o: ["Suggest matching alternatives, like pink or gold plates with rose gold napkins", "Say \"Sorry, we're out of those\" and serve the next person", "Send them to another party shop nearby that might have them", "Promise they'll be back in stock tomorrow so they return"], a: 0, w: "Alternatives keep the sale and help the customer." },
      { q: "A customer asks you a product question you're not sure about. What do you do?", o: ["Check the label, then our website or Google, and ask a manager if still stuck", "Give your best guess and sound confident so they trust you", "Say \"Sorry, I'm new here, so I don't know\" and move on", "Ask them to look it up at home and come back another day"], a: 0, w: "Label first, then our website or Google, then a manager. For allergies, only the label." },
    ]
  },

  /* ------------------------------------------------------------ 12 */
  {
    id: "day", icon: "☀️", title: "A Day in the Shop",
    blurb: "Morning prep, quiet-time jobs, afternoon routines and closing.",
    lessons: [
      { title: "Morning set-up", body: `
        <h4>The morning floor walk</h4>
        <ul>
          <li>👀 Check shelves: stock tidy, front-faced and in the right place.</li>
          <li>📦 Review online orders: check the back shelf where store-pickup orders are kept.</li>
          <li>🪧 Put out the signs.</li>
          <li>🎈 Refresh balloon displays and redo any that look deflated or outdated.</li>
          <li>🎂 Cake mixes: pull forward and check best-before dates.</li>
        </ul>
        <h4>Master the morning balloon orders</h4>
        <ul>
          <li>Review the balloon order schedule first thing and note all pickup times.</li>
          <li>Inflate and prepare as many orders as you can while the shop is quiet.</li>
          <li>⏱️ <strong>90-minute rule:</strong> start inflating 1.5 hours before pickup.</li>
          <li>Earliest pickups: <strong>9:15 am weekdays, 9:00 am Saturdays.</strong></li>
        </ul>` },
      { title: "Online orders during quiet times", body: `
        <h4>Store pickup orders</h4>
        <ol>
          <li>Open Shopify when the store is quiet. <strong>Store Pickup orders come first.</strong></li>
          <li>Print the order sheet, gather the products and scan them using the packing app to check accuracy.</li>
          <li>Place packed items on the <strong>back shelf</strong>.</li>
        </ol>
        <div class="warn">Update the status carefully: <strong>Balloon orders</strong> ➜ <em>Mark as On Hold</em> and write <strong>"kept aside"</strong> in the order notes. <strong>Non-balloon orders</strong> ➜ <em>Mark as Ready to Pick Up</em>. When the customer collects, mark it as Picked Up / Fulfilled.</div>
        <h4>When there are no customers</h4>
        <ul>
          <li>👟 Walk around, pull forward and neaten the shop.</li>
          <li>🖥️ Update Shopify: check stock levels and inventory.</li>
          <li>🎈 Put damaged balloons in the <strong>damaged box</strong>.</li>
          <li>🏷️ Scan and price new stock, label and prepare it for shelving.</li>
        </ul>` },
      { title: "Afternoon and closing routine", body: `
        <h4>Afternoon</h4>
        <ul>
          <li>Finish today's orders; line up and prep tomorrow's.</li>
          <li>Refill cake boards and boxes (individually, out of the sleeve) and fix gaps on shelves.</li>
          <li>🎀 Tidy the ribbon drawer, 🍬 reorganise the sprinkles area, ❄️ reorganise the whip-and-ice fridge, 🏷️ labels face the front.</li>
        </ul>
        <h4>Next-day orders</h4>
        <ul>
          <li>Pull and <strong>clip tomorrow's order sheets onto the staging hooks in pickup-time order</strong> (earliest at the front) with the uninflated balloons.</li>
          <li>On busy days you can <strong>pre-inflate foils only</strong>.</li>
          <li>Set aside hire items in the back staff area, clearly marked with their order form.</li>
        </ul>
        <h4>Cleaning</h4>
        <ul>
          <li>Sweep the front party section, the cake section and the back staff area. Spot-clean spills with spray and mop; full mop with hot water and floor solution when needed.</li>
          <li>Spray and wipe the main POS counter, balloon counter and cake counter. Wipe iPad screens with the glass cleaner.</li>
        </ul>
        <h4>Closing sequence</h4>
        <ul>
          <li>⚠️ Close the helium tank valve completely and turn off the machine. <strong>Don't purge the line.</strong></li>
          <li>Take out bins and flatten and cut down cardboard boxes.</li>
          <li>Bring in the sign. Turn off the air conditioners, main lights, freezer light and neon 'Open' sign.</li>
          <li>The shift supervisor counts and closes the till. Escalate any till difference to the manager or owner.</li>
          <li>Plug in both iPads and both barcode scanners to charge. Turn off the cake section desktop and the card reader screens. Close all open app tabs on the iPads.</li>
        </ul>` }
    ],
    skills: [
      "Morning floor walk and refreshing balloon displays",
      "Reviewing and starting balloon orders using the 90-minute rule",
      "Picking and packing a store-pickup online order",
      "Quiet-time jobs: neaten, Shopify stock check, damaged balloons, scan and price",
      "Staging next-day balloon and hire orders in pickup-time order",
      "Cleaning and closing the shop (helium, bins, lights, devices)"
    ],
    quiz: [
      { q: "A balloon order is due at 12:00 pm. When should you start inflating?", o: ["10:30 am", "11:30 am", "11:55 am", "9:00 am"], a: 0, w: "Start 90 minutes before pickup." },
      { q: "A customer's online balloon order is for store pickup. How do you process it in Shopify?", o: ["Mark it as On Hold and write \"kept aside\" in the order notes", "Mark it as Picked Up / Fulfilled as soon as you've seen it", "Mark it as Ready to Pick Up so the customer is emailed", "Leave the order as it is until the customer arrives"], a: 0, w: "Balloon pickups: On Hold plus \"kept aside\". Mark Picked Up / Fulfilled when they collect." },
      { q: "In what order do you arrange next-day balloon orders on the staging hooks?", o: ["Alphabetical", "By price", "Earliest pickup time at the front", "Latest pickup at the front"], a: 2, w: "Check the pickup time on each form and put the earliest at the front." },
      { q: "What must you NOT do after closing the helium tank?", o: ["Turn off the machine", "Purge the remaining gas", "Close the valve", "Sweep"], a: 1, w: "Leave the residual line pressure as it is." },
      { q: "Which balloons can be pre-inflated the night before a busy day?", o: ["Latex", "Confetti", "Foils only", "All"], a: 2, w: "Foils hold gas much longer than latex." }
    ]
  },

  /* ------------------------------------------------------------ 13 */
  {
    id: "difficult", icon: "💬", title: "Difficult Customers and Tricky Situations",
    blurb: "Stay calm, stay positive, know when to get the manager.",
    lessons: [
      { title: "Your toolkit", body: `
        <p>Almost every tricky situation gets easier if you use the Party Mix service basics.</p>
        <ol>
          <li><strong>Stay calm and slow down.</strong> Speak slowly and clearly. Keep open body language: no sighing, no eye-rolling, no crossed arms.</li>
          <li><strong>Listen first.</strong> Let them finish. Say "Thanks for letting me know" or "I'm sorry that's happened, let me see what I can do."</li>
          <li><strong>Lead with what you CAN do.</strong> Avoid a blunt "No." Instead of "No, we don't have that" say "We're actually out of that colour right now, but I can show you what we have."</li>
          <li><strong>Use the policy, not an opinion.</strong> "Our policy is returns within 7 days with a receipt." Be kind, be clear, don't argue.</li>
          <li><strong>Get the working manager</strong> when it involves exceptions, money or something you aren't sure about.</li>
        </ol>
        <div class="tip">Remember: it's never personal. Most upset customers are stressed about an event that matters to them.</div>` },
      { title: "Common situations", body: `
        <h4>"I want a refund on my inflated balloons."</h4>
        <p>Be empathetic. We don't refund inflated balloons for a change of mind. If a balloon is <em>damaged, popped or punctured</em>, ask them to <strong>bring it in with their receipt</strong> and we'll replace or refund it. No receipt? We can find the transaction. We <strong>must get the balloon back</strong> so it can go to the supplier, so put it in the <strong>damaged box</strong>. If they push back, bring in the working manager.</p>
        <h4>"I've opened this icing/cake mix and want to return it."</h4>
        <p>Generally, broken seal = no return. But <strong>always check with the working manager first</strong>, because they have the final say.</p>
        <h4>"I'm out of time, I need it now!" (stressed parent)</h4>
        <p>Stay calm and quick. Get their order started, tell them honestly how long it'll take (using the 90-minute rule), and confirm the pickup time.</p>
        <h4>"Why can't I pay with Afterpay?"</h4>
        <p>"I'm sorry, Afterpay is only available on our website, not in store. We take Visa, Mastercard, cash and split payments." Zip Pay isn't accepted in store or online.</p>
        <h4>"The balloons I picked up yesterday have gone down."</h4>
        <p>Ask when they bought them and how they were stored (sun, heat, kept in the bag). Lifespans vary: standard latex 2 to 3 days, foil 4 to 6, confetti about 12 hours. Ask them to bring the balloons in with the receipt (or we find the transaction), and ask the manager about a replacement or refund.</p>
        <h4>Someone is rude or you feel unsafe</h4>
        <p>Stay calm, stay polite, get the working manager. You never have to put up with abuse, and you never have to handle it alone.</p>` }
    ],
    skills: [
      "Staying calm and using open body language with an upset customer",
      "Replacing a blunt 'No' with what we CAN do",
      "Explaining a policy kindly (returns, balloons, payments)",
      "Knowing when to get the working manager"
    ],
    quiz: [
      { q: "A customer is upset. What's your first move?", o: ["Explain the policy immediately", "Listen first, then say sorry it happened and see what you can do", "Walk away", "Ask them to leave"], a: 1, w: "Listening first calms the situation." },
      { q: "Which is better than \"No, we don't have that\"?", o: ["\"Nope.\"", "\"We're out of that right now, but I can show you what we have.\"", "\"Not my problem.\"", "\"Check online.\""], a: 1, w: "Lead with what you CAN do." },
      { q: "A customer in the shop asks to pay with Zip Pay. What do you say?", o: ["Sorry, we don't take Zip, but we have Visa, Mastercard, cash or split payments", "Sorry, Zip is only on our website, so please order it online", "Sure, open the app and I'll scan the code from your phone", "Sorry, we only take cash for anything bought in the store"], a: 0, w: "Zip Pay isn't accepted in store or online." },
      { q: "When should you bring in the working manager?", o: ["Never", "For exceptions, money matters, unsure situations or if a customer is abusive", "Only at close", "Only for refunds over $1000"], a: 1, w: "You're never on an island. Escalate when needed." }
    ]
  }

  ]
};

/* ---------------------------------------------------------------
   ADDITIONS FROM THE TRAINING VIDEOS (Nov 2026)
   --------------------------------------------------------------- */
(function () {
  function M(id) { return window.PM_CONTENT.modules.filter(function (m) { return m.id === id; })[0]; }

  var inf = M("inflating");
  inf.lessons.push({ title: "Video recap: tying, orbs, arranging and changing the tank", body: `
    <h4>Foils vs latex (video)</h4>
    <ul>
      <li>Foil: use the foil nozzle. If the helium doesn't want to go in, press on the valve and pull it up.</li>
      <li><strong>Tie a foil balloon three times.</strong></li>
      <li>Latex: <strong>Hi-Float</strong> them. Pull the balloon all the way over the nozzle, down to the line.</li>
    </ul>
    <h4>Blowing up an Orbz</h4>
    <ul>
      <li>Start it on the machine, then once it reaches the point shown in the video, <strong>finish it with a hand pump</strong>.</li>
      <li>Stop when it gets to the size shown in the video.</li>
    </ul>
    <h4>Arranging a bouquet</h4>
    <ul>
      <li>Start with your first balloon. Under a <strong>foil</strong> balloon leave <strong>4 to 5 hand spaces</strong>, depending on how big the next balloon is.</li>
      <li>Between <strong>latex</strong> balloons leave about <strong>3 hand spaces</strong>.</li>
      <li>For a latex bouquet of <strong>3, 4 or 5</strong>, use <strong>3 hand spaces</strong>.</li>
      <li>You <strong>have to</strong> use hand spaces when making <strong>2 or more of the same bouquet</strong>, so they all look the same.</li>
      <li>⭐ <strong>Golden rule: no gaps.</strong></li>
      <li>More than 5 balloons and it looks too scattered with hand spaces? <strong>Arrange by eye</strong>: move the balloons closer together with no gaps and no overlapping.</li>
    </ul>
    <h4>Changing the helium tank</h4>
    <ol>
      <li><strong>Close the valve</strong> on the empty tank.</li>
      <li>Let the remaining gas out of the regulator <strong>before</strong> unscrewing it.</li>
      <li>Unscrew the pressure regulator.</li>
      <li>Check the new tank for <strong>moisture</strong>. If it's wet, dry it with paper.</li>
      <li>Screw the regulator onto the new tank. It should go on without force. <strong>Never force it.</strong></li>
    </ol>
    <div class="tip">Letting the gas out is only for a tank change. At closing time, leave the line pressurised as in the shutdown lesson.</div>` });
  inf.skills.push("Tie a foil balloon (three ties)", "Inflate an Orbz with the hand pump", "Arrange a bouquet with correct hand spaces", "Change a helium tank safely");
  inf.quiz.push(
    { q: "How many times do you tie a foil balloon?", o: ["Once", "Twice", "Three times", "Four times"], a: 2, w: "Foils are tied three times so they stay sealed." },
    { q: "You're building a balloon bouquet. How much space do you leave under a foil balloon?", o: ["4 to 5 hand spaces, depending on the size of the next balloon", "1 to 2 hand spaces, so the bouquet stays compact", "3 hand spaces, the same as between latex balloons", "8 hand spaces, so the foil stands well above the rest"], a: 0, w: "Leave 4 to 5 under a foil. Latex gets about 3." },
    { q: "When changing a helium tank, what do you do before unscrewing the regulator?", o: ["Nothing", "Close the valve and let the remaining gas out", "Turn the machine to 2.0", "Open the new tank"], a: 1, w: "Close the valve, then release the remaining gas before unscrewing the regulator." },
    { q: "You're screwing the regulator onto the new tank and it won't go on easily. What do you do?", o: ["Force it", "Use a wrench", "Stop. It shouldn't need force, check it and ask a manager", "Skip the regulator"], a: 2, w: "A regulator should screw on without force. Forcing it can damage the thread." }
  );

  var ord = M("orders");
  ord.lessons.push({ title: "Writing the paper order form (video walkthrough)", body: `
    <ol>
      <li><strong>Draw the balloons.</strong> Draw the number first, then a line for its string, then a circle for each balloon (for example three circles for three balloons). If they want a weight, draw a triangle at the bottom.</li>
      <li><strong>Write the colours</strong> they want next to each balloon.</li>
      <li>Ask for their <strong>preferred pickup date and time</strong> and write it in the boxes.</li>
      <li>Get their <strong>name and phone number</strong>.</li>
      <li><strong>Always ask if they want a bag.</strong> If yes, put a 1.</li>
      <li>If they're collecting other items as well, tick that box. If it's balloons only, tick <strong>Balloons only</strong>.</li>
      <li>Ask <strong>how tall</strong> they want the balloons, and whether it's for the <strong>floor or the table</strong>.</li>
      <li>Once everything is put through the POS, <strong>tick the box</strong> on the form.</li>
      <li>Print <strong>two receipts</strong>. Give one to the customer and <strong>staple the other to the back of the form</strong>.</li>
    </ol>` });
  ord.quiz.push(
    { q: "On the paper order form, what do you draw for a weight on the bottom?", o: ["A square", "A triangle", "A star", "Nothing"], a: 1, w: "A triangle at the bottom means a weight." },
  );

  var sp = M("special");
  sp.lessons.push({ title: "Video recap: vinyl form and refunding a bond", body: `
    <h4>Vinyl order form</h4>
    <ul>
      <li>Vinyls usually need <strong>24 hours' notice</strong>. If it's needed the same day, <strong>check with the manager</strong> first.</li>
      <li>Fill out a normal balloon order form first, then the vinyl order form.</li>
      <li>Write the <strong>name</strong> and the <strong>date they want it for</strong>.</li>
      <li>Ask what the vinyl should <strong>say</strong>.</li>
      <li>Get the customer to pick a <strong>font from the sheet</strong>.</li>
      <li>Ask the <strong>vinyl colour</strong> and check we have it in the drawer.</li>
      <li>Ask what <strong>type of balloon</strong> it will go on.</li>
      <li>Keep the form aside <strong>next to the cake computer</strong>.</li>
    </ul>
    <h4>Refunding a bond</h4>
    <ol>
      <li><strong>Scan the receipt.</strong></li>
      <li>Press <strong>Return or exchange</strong> and select the bond.</li>
      <li>Refund via the <strong>original payment type</strong> (cash back for cash, card for card).</li>
      <li><strong>Print a receipt</strong> and have the customer <strong>sign it</strong>.</li>
      <li><strong>Staple this receipt with the order form</strong> (if there is one) and file it in the binder.</li>
    </ol>` });
  sp.quiz.push(
    { q: "How much notice do vinyls usually need?", o: ["None", "2 hours", "24 hours", "One week"], a: 2, w: "Vinyls usually need 24 hours' notice. For same-day, check with the manager." },
    { q: "Where does the completed vinyl order form go?", o: ["In the bin", "Next to the cake computer", "In the front window", "In the customer's bag"], a: 1, w: "Keep it aside next to the cake computer." }
  );

  var pos = M("pos");
  pos.lessons.push({ title: "POS how-to: step by step from the videos", body: `
    <h4>Add a customer to a sale</h4>
    <ol>
      <li>Tap <strong>Add customer</strong>. There are 2 ways to get there.</li>
      <li>Search by name or number and tap the customer. They show on the cart.</li>
      <li><strong>New customer?</strong> Tap Add customer, then <strong>Add new customer</strong>, enter their details and press Add customer.</li>
      <li>You can add their <strong>birth date</strong> (we give birthday credit).</li>
      <li>If they are an <strong>ABN customer</strong>, we collect more details. Then <strong>get a supervisor or manager</strong> to add the tags for the ABN discount.</li>
    </ol>
    <h4>Loyalty points</h4>
    <ol>
      <li>First add the customer account to the sale.</li>
      <li>Tap <strong>Loyalty POS</strong> and choose the reward to redeem.</li>
      <li>Points are deducted straight away and a loyalty discount goes on the cart. <strong>A redeemed reward can't be cancelled</strong>, so only redeem it when the customer is sure.</li>
    </ol>
    <h4>Custom sales</h4>
    <ul>
      <li>We have <strong>preset custom sale prices</strong>. Use those first.</li>
      <li>If there isn't a preset, tap <strong>Add custom sale</strong>, enter the price and title, and press Save.</li>
      <li>This needs <strong>manager approval</strong>: a manager enters their PIN.</li>
    </ul>
    <h4>Order note for balloon pickups</h4>
    <ul><li>Tap <strong>Add note</strong> and type the <strong>pickup date, pickup day and pickup time</strong>. It prints on the customer's receipt.</li></ul>
    <h4>Taking payment</h4>
    <ul>
      <li><strong>Card:</strong> just press Checkout. It starts the eftpos machine automatically. Tap, insert or swipe.</li>
      <li><strong>Cash:</strong> enter the amount the customer hands you (or press a preset), give change, then print or send the receipt.</li>
      <li><strong>Split payment:</strong> enter the amount they want to pay first, take it, give any change, then repeat for the second payment type.</li>
      <li><strong>Over the phone:</strong> choose <strong>Manual card entry</strong> and type the card number, expiry and CVV. A <strong>card fee</strong> is added for these.</li>
    </ul>` });
  pos.skills.push("Add a new customer with details", "Redeem loyalty points", "Add a custom sale (with manager PIN)", "Take a split payment", "Take a phone payment with manual card entry");
  pos.quiz.push(
    { q: "What does a custom sale need that normal items don't?", o: ["A receipt", "Manager approval (PIN)", "A birthday", "A loyalty card"], a: 1, w: "Custom sales require manager approval." },
    { q: "How do you take a split payment?", o: ["Take it all on card", "Enter the first amount, take it, then repeat for the second payment type", "Ask a manager to do it", "Not possible"], a: 1, w: "Enter the amount for the first payment type, complete it, then do the second." },
    { q: "A customer wants to pay by card over the phone. Which option do you use?", o: ["Cash", "Gift card", "Manual card entry", "Split payment"], a: 2, w: "Use manual card entry and enter the card details. A card fee applies." },
    { q: "Who adds the ABN discount tags to an ABN customer?", o: ["The customer", "Any casual", "A supervisor or manager", "Nobody"], a: 2, w: "Get a supervisor or manager to add the ABN tags." }
  );
})();

/* ---- Role-play scenes (animated, shown in the module's Learn tab) ---- */
(function () {
  var mod = window.PM_CONTENT.modules.filter(function (m) { return m.id === "service"; })[0];
  if (!mod) return;
  mod.scenes = [{
    title: "Greeting a customer: wrong way vs Party Mix way",
    blurb: "A busy mum, a Saturday morning, and two very different welcomes.",
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "Saturday morning. A stressed mum rushes in. Her daughter's party is this afternoon!" },
        { who: "cust", face: "stressed", fx: "😰", say: "Hi! I need balloons for my daughter's party today!" },
        { who: "staff", face: "bored", other: "stressed", say: "Yeah? What do you want?" },
        { who: "cust", face: "surprised", say: "Umm… a helium bunch? Do you have any left?" },
        { who: "staff", face: "bored", other: "upset", say: "Hold on." },
        { who: "cust", face: "upset", fx: "😞", say: "Okay… thanks." },
        { who: "staff", face: "bored", say: "No worries." },
        { note: "😕 She feels unwelcome. She leaves unsure, and she might not come back." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same mum. Same busy morning. Let's try that again." },
        { who: "staff", face: "smile", fx: "✨", say: "Hi there! How can I help you today?" },
        { who: "cust", face: "stressed", other: "smile", say: "I need balloons for my daughter's party this afternoon!" },
        { who: "staff", face: "bigsmile", fx: "🎉", other: "stressed", say: "Ooh, how exciting! What's the theme? I'll get you sorted nice and quick." },
        { who: "cust", face: "relieved", say: "Unicorns! And pickup at 2pm." },
        { who: "staff", face: "smile", say: "One moment please, let me check that for you. Thank you for your patience!" },
        { who: "cust", face: "bigsmile", fx: "💖", say: "Thank you so much, you're a lifesaver!" },
        { who: "staff", face: "bigsmile", say: "You're very welcome! It's my pleasure!" },
        { note: "😍 She feels looked after, and she'll be back. That's the Party Mix way." }
      ] }
    ],
    tips: [
      "Greet warmly: \"Hi there! How can I help you today?\"",
      "Match their vibe. A stressed parent wants quick, calm and clear.",
      "Swap \"No worries\" for \"You're very welcome!\" and \"Hold on\" for \"One moment please.\""
    ]
  }];
})();

/* ---- Role-play scenes for every other module ---- */
(function () {
  function M(id) { return window.PM_CONTENT.modules.filter(function (m) { return m.id === id; })[0]; }
  function add(id, sc) { var m = M(id); if (!m) return; (m.scenes = m.scenes || []).push(sc); }
  var MGR = { name: "Manager", skin: "#d9a577", hair: "#2b2b2b", shirt: "#0f766e" };
  var BIZ = { name: "Corporate client", skin: "#d9a577", hair: "#1c1c1c", shirt: "#475569" };
  var DAD = { name: "Birthday dad", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#10b981" };
  var BAKER = { name: "Home baker", skin: "#c68642", hair: "#1a1109", shirt: "#8b5cf6" };
  var ANGRY = { name: "Upset customer", skin: "#e9b68c", hair: "#2d1b12", shirt: "#c23b3b" };

  add("upsell", { title: "Helpful, not pushy: the balloon sale", blurb: "Weight, bag, cake board and an upgrade, the Party Mix way.", cust: DAD,
    parts: [
      { label: "The missed opportunity", mood: "bad", beats: [
        { note: "A dad is buying balloons for his son's party." },
        { who: "cust", face: "smile", say: "Just these 3 balloons thanks!" },
        { who: "staff", face: "bored", say: "$13.50." },
        { who: "cust", face: "neutral", say: "Here you go." },
        { note: "😕 No weight, no transport bag, no cake board. The balloons float off at the car and he has to come back." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same dad. Same 3 balloons. Helpful, not pushy." },
        { who: "staff", face: "smile", say: "Lovely! I'll grab you a balloon weight and a transport bag so they get home safely." },
        { who: "cust", face: "relieved", say: "Oh, good thinking!" },
        { who: "staff", face: "smile", fx: "💡", say: "Most people go for the 5-balloon arrangement at $20.50. It makes a much bigger impact on the table." },
        { who: "cust", face: "bigsmile", say: "Go on then, let's do that!" },
        { who: "staff", face: "bigsmile", say: "Have you sorted a cake yet? Cake boards and boxes are right there." },
        { who: "cust", face: "bigsmile", fx: "🎂", say: "Ha! I do need a board. Thanks!" },
        { note: "😍 A bigger sale, a happy dad, and no second trip. That's helpful, not pushy." }
      ] }
    ],
    tips: ["ALWAYS offer a balloon weight and transport bag with a balloon sale.", "Give a reason: “It makes carrying and serving so much easier.”", "Use the golden line: “Have you sorted [the other obvious thing] yet?”"] });

  add("balloons", { title: "Customer brings their own balloons", blurb: "What we can inflate, what's included, and how long balloons last.", cust: { name: "Customer", skin: "#f3d2b3", hair: "#d8d8d8", shirt: "#f59e0b" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer arrives with a bag of her own latex balloons." },
        { who: "cust", face: "smile", say: "Can you blow these up for me? I bought them online." },
        { who: "staff", face: "bored", say: "Sure, no worries." },
        { who: "cust", face: "surprised", say: "Oh! One just burst. And the others look floppy already." },
        { note: "😬 We can't guarantee outside latex. Now she's blaming the shop." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same customer, same bag of balloons." },
        { who: "staff", face: "smile", say: "Thanks for bringing them in! We can only inflate foils, as we can't guarantee the quality of outside latex." },
        { who: "cust", face: "neutral", say: "Oh, okay. What if I buy yours?" },
        { who: "staff", face: "bigsmile", say: "The price on the tag includes the balloon, helium, string and Hi-Float." },
        { who: "cust", face: "smile", say: "How long will they last?" },
        { who: "staff", face: "smile", say: "Standard latex lasts 2 to 3 days, foils 4 to 6, and confetti balloons about 12 hours. Take them out of the bag at home, as heat gets trapped." },
        { who: "cust", face: "bigsmile", fx: "🎈", say: "That's so helpful, thank you!" },
        { note: "😍 Clear, friendly and confident. She bought ours." }
      ] }
    ],
    tips: ["Foils only for outside balloons. We can't guarantee outside latex.", "The tag price includes the balloon, helium, string and Hi-Float (latex).", "Balloons come out of the bag at home. Heat gets trapped."] });

  add("inflating", { title: "Changing the helium tank", blurb: "Safe steps, and when to stop and ask your manager.", cust: MGR,
    parts: [
      { label: "The unsafe way", mood: "bad", beats: [
        { note: "The helium tank is empty. A manager is watching." },
        { who: "cust", face: "neutral", say: "Time to change the tank. Remember the steps?" },
        { who: "staff", face: "bigsmile", say: "Yep! I'll just unscrew the regulator." },
        { who: "cust", face: "surprised", fx: "⚠️", say: "Hang on! Valve first, then let the gas out!" },
        { who: "staff", face: "bored", say: "Now it won't screw onto the new tank. I'll just push harder." },
        { who: "cust", face: "angry", fx: "💢", say: "Never force it! You'll damage the thread." },
        { note: "⚠️ Skipped steps and forced threads are how tanks and regulators get damaged." }
      ] },
      { label: "The safe way", mood: "good", beats: [
        { note: "Same tank change, done properly." },
        { who: "staff", face: "smile", say: "First I close the valve on the empty tank, then let the remaining gas out of the regulator." },
        { who: "cust", face: "smile", say: "Good. And then?" },
        { who: "staff", face: "smile", say: "I unscrew the regulator and check the new tank for moisture. If it's wet, I dry it with paper." },
        { who: "staff", face: "neutral", other: "smile", say: "It won't go on easily, so I'm stopping. It shouldn't need force. Can you check it with me?" },
        { who: "cust", face: "bigsmile", fx: "👍", say: "Perfect call. That's exactly what to do." },
        { note: "✅ Letting gas out is only for a tank change. At closing, leave the line pressurised." }
      ] }
    ],
    tips: ["Close the valve, then let the remaining gas out before unscrewing the regulator.", "The regulator should screw on WITHOUT force. Stop and ask a manager.", "Letting gas out is only for a tank change, never at closing time."] });

  add("orders", { title: "Taking a phone order for balloons", blurb: "Payment, POS note, receipts and the 90-minute rule.", cust: { name: "Phone customer", skin: "#e9b68c", hair: "#2d1b12", shirt: "#ff6f91" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer rings to order balloons for Wednesday." },
        { who: "cust", face: "smile", say: "I'd like 10 balloons picked up Wednesday at 11am, please." },
        { who: "staff", face: "bored", say: "Sure. You can pay when you pick up." },
        { note: "😬 No full payment, no date, day and time in the POS note, one receipt only. On Wednesday nobody knows when to start inflating." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same call, done properly." },
        { who: "cust", face: "smile", say: "I'd like 10 balloons picked up Wednesday at 11am, please." },
        { who: "staff", face: "smile", say: "Lovely! Balloons need full payment before we inflate. Can I take your card details?" },
        { who: "cust", face: "neutral", say: "Of course." },
        { who: "staff", face: "smile", fx: "📝", say: "I'll put the date, day and time in the POS note, and print 2 receipts: one for you, one stapled to the back of the order form." },
        { who: "staff", face: "bigsmile", say: "We'll start inflating at 9:30 for your 11:00 pickup." },
        { who: "cust", face: "bigsmile", say: "Brilliant, thank you!" },
        { note: "✅ Paid in full, clearly noted, and ready on time." }
      ] }
    ],
    tips: ["Phone and pre-orders are paid in FULL before we inflate.", "POS note: date, day of the week AND time. Print 2 receipts.", "Start inflating 90 minutes before pickup (11:00 pickup = 9:30 start)."] });

  add("special", { title: "Returning a hire bond", blurb: "Refund the bond the same way it was paid.", cust: BIZ,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer returns the arch hire. She paid the $100 bond in cash." },
        { who: "cust", face: "smile", say: "All returned and in good condition!" },
        { who: "staff", face: "bored", say: "Great, I'll refund your bond to a card." },
        { who: "cust", face: "surprised", say: "But I paid cash? I don't have the card here." },
        { note: "😕 Bonds must go back the same way they were paid. Now it's messy." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same return." },
        { who: "staff", face: "smile", say: "Thanks for bringing it back! Let me check it over." },
        { who: "staff", face: "smile", say: "All good! You paid your $100 bond in cash, so I'll refund it in cash, the same method." },
        { who: "cust", face: "bigsmile", fx: "💵", say: "Perfect, thank you!" },
        { note: "✅ Bonds are ALWAYS refunded by the original payment method." }
      ] }
    ],
    tips: ["Refund the bond by the SAME method it was paid.", "Check the item over before refunding.", "Hire diary: check the date plus 2 days before and 2 days after."] });
  add("special", { title: "Garland order: check the date first", blurb: "The first thing to do with any garland request.", cust: { name: "Party planner", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#ff6f91" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "bigsmile", say: "I'd love a garland for 20 December!" },
        { who: "staff", face: "bigsmile", say: "Yes! Let me take all your details." },
        { who: "staff", face: "stressed", other: "smile", say: "Oh no... the manager says we're already full that day." },
        { who: "cust", face: "upset", say: "But you said yes!" },
        { note: "😞 Details were taken before the date was checked, and now we have to cancel." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "bigsmile", say: "I'd love a garland for 20 December!" },
        { who: "staff", face: "smile", fx: "📅", say: "Love it! Let me just check the date with the manager first to confirm we have capacity." },
        { who: "staff", face: "bigsmile", say: "Great news, we can do it! Would you like a hire arch or circle mesh to go with it?" },
        { who: "cust", face: "bigsmile", say: "Ooh yes please!" },
        { note: "✅ Date checked first, then a helpful upsell: meshes are the ideal frames to tie garlands to." }
      ] }
    ],
    tips: ["FIRST check the date with the manager, before taking any details.", "Suggest hire arch or circle meshes with garlands.", "No Sunday delivery. Saturday needs a manager check."] });

  add("pos", { title: "A customer with an ABN", blurb: "Check with a manager first. ABN means 15% off, not points.", cust: BIZ,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "neutral", say: "I have an ABN. Can I get a business discount?" },
        { who: "staff", face: "bigsmile", say: "Sure! I'll set up your account right now." },
        { note: "😬 Setting up or changing an ABN account without a manager check, with no tags added. The discount won't apply properly." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "neutral", say: "I have an ABN. Can I get a business discount?" },
        { who: "staff", face: "smile", fx: "🧾", say: "Absolutely! I'll check with a manager first to set up your ABN account." },
        { who: "cust", face: "neutral", say: "Do I earn loyalty points too?" },
        { who: "staff", face: "smile", say: "ABN accounts get an upfront 15% off instead of points. A supervisor or manager adds the ABN tags." },
        { who: "cust", face: "smile", say: "Great, thanks." },
        { note: "✅ Manager check first, and the customer knows exactly what they get." }
      ] }
    ],
    tips: ["Check with a manager BEFORE setting up or changing an ABN account.", "ABN = 15% off upfront. No loyalty points.", "A supervisor or manager adds the ABN tags."] });

  add("refunds", { title: "The opened tub of buttercream", blurb: "Edible refunds always go to the working manager.", cust: ANGRY,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "neutral", say: "I opened this buttercream but I don't want it. Refund please." },
        { who: "staff", face: "bored", say: "Yep, sure." },
        { who: "staff", face: "stressed", say: "Oh... a broken seal usually means no return. I should have asked." },
        { note: "😬 Edible items with a broken seal need the working manager's decision. You gave away a yes you couldn't give." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "neutral", say: "I opened this buttercream but I don't want it. Refund please." },
        { who: "staff", face: "smile", say: "Thanks for coming in. A broken seal can be tricky, so let me check with the working manager for you." },
        { who: "cust", face: "relieved", say: "Okay, thank you." },
        { who: "staff", face: "smile", fx: "🙋", say: "The manager has the final say. If they approve it, the refund goes back to the same card you paid with." },
        { note: "✅ Calm, honest and no promises you can't keep." }
      ] }
    ],
    tips: ["Opened edibles: check with the working manager. They have the final say.", "Refunds go back to the ORIGINAL payment method.", "Never returnable: inflated balloons, perishables, gift cards and sale items."] });

  add("cakebasics", { title: "Picking the right board and box", blurb: "Drum boards, dowels and the closest larger box.", cust: BAKER,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "stressed", say: "I'm making a tall, heavy 3-tier cake. I've got a 9\" board." },
        { who: "staff", face: "bored", say: "Any thin cake card will do." },
        { who: "cust", face: "surprised", say: "And a box? You don't have a 9\"." },
        { who: "staff", face: "bored", say: "Just grab a small one." },
        { note: "😬 A thin card will bend under a heavy cake, and a small box won't fit." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "stressed", say: "I'm making a tall, heavy 3-tier cake. I've got a 9\" board." },
        { who: "staff", face: "smile", say: "For a tall, heavy cake use a drum board. They're much thicker and sturdier." },
        { who: "staff", face: "smile", fx: "💡", say: "For the tiers, a perforated compressed board lets a central dowel pass through." },
        { who: "cust", face: "neutral", say: "And a box? You don't have a 9\"." },
        { who: "staff", face: "bigsmile", say: "No problem. Take the closest larger one, a 10\" box." },
        { who: "cust", face: "bigsmile", say: "Brilliant, you've saved my cake!" },
        { note: "✅ Right board, right box, happy baker." }
      ] }
    ],
    tips: ["Tall or heavy cake? Drum board.", "Perforated compressed board: a central dowel passes through multiple tiers.", "No matching box? Choose the closest LARGER size."] });

  add("cakedeco", { title: "The speckled buttercream", blurb: "Gel vs oil colouring, and what to recommend.", cust: BAKER,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "upset", say: "My buttercream looks speckled and won't hold the colour!" },
        { who: "staff", face: "bored", say: "Just add more colour." },
        { who: "cust", face: "angry", say: "I added loads. It's worse!" },
        { note: "😞 A water-based gel can sometimes speckle in butter. More colour won't fix it." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "upset", say: "My buttercream looks speckled and won't hold the colour!" },
        { who: "staff", face: "smile", fx: "🔍", say: "Are you using a water-based gel? That can sometimes speckle in butter." },
        { who: "cust", face: "surprised", say: "I think I am!" },
        { who: "staff", face: "bigsmile", say: "Try Colour Mill. It's oil-based, so it bonds with fats. It's great for chocolate too." },
        { who: "cust", face: "bigsmile", fx: "🎨", say: "That makes sense. I'll take it!" },
        { note: "✅ Diagnosed the cause and recommended the right product." }
      ] }
    ],
    tips: ["Buttercream or chocolate: oil-based Colour Mill. Water-based gel makes chocolate seize.", "3D figures: modelling paste (gum paste), not fondant.", "Letters pressed IN = embosser. Raised = debosser."] });

  add("party", { title: "Sell the whole party", blurb: "Matching add-ons, centrepieces and what to do when you're out.", cust: DAD,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { who: "cust", face: "bigsmile", say: "I'm getting these Spiderman balloons for my son!" },
        { who: "staff", face: "bored", say: "That's $12." },
        { who: "cust", face: "neutral", say: "Do you have the matching plates?" },
        { who: "staff", face: "bored", say: "No." },
        { note: "😕 A theme shopper walks out with only balloons, and goes elsewhere for the rest." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "bigsmile", say: "I'm getting these Spiderman balloons for my son!" },
        { who: "staff", face: "bigsmile", fx: "🕷️", say: "How fun! We have Spiderman party and cake supplies too. Are you doing a matching party?" },
        { who: "cust", face: "smile", say: "Yes! Do you have a banner?" },
        { who: "staff", face: "smile", say: "Yes! And centrepieces go perfectly with a banner. A number balloon bouquet is a popular one." },
        { who: "cust", face: "neutral", say: "Do you have these exact plates?" },
        { who: "staff", face: "smile", say: "Not that exact one, but let me show you some matching alternatives." },
        { note: "✅ Whole party sold, and an alternative offered instead of a flat “no”." }
      ] }
    ],
    tips: ["Theme shoppers plan whole events. Ask about a matching party.", "Banner ➜ centrepieces. Number balloon bouquets are popular.", "Not sure? Check the label, then our website or Google, then ask a manager."] });

  add("day", { title: "Closing the shop safely", blurb: "The helium tank, the machine and the next-day plan.", cust: MGR,
    parts: [
      { label: "The unsafe way", mood: "bad", beats: [
        { note: "Closing time. The manager is checking in." },
        { who: "cust", face: "neutral", say: "Tank off? What about the gas in the line?" },
        { who: "staff", face: "bigsmile", say: "Yep, and I let the leftover gas out of the line to be safe." },
        { who: "cust", face: "angry", fx: "💢", say: "No! Once the tank is closed, never purge the line!" },
        { note: "⚠️ Letting gas out is only for a tank change. At close, leave the residual line pressure as it is." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { who: "cust", face: "neutral", say: "Walk me through closing." },
        { who: "staff", face: "smile", say: "Main valve on the helium tank completely off, then power down the balloon machine. I leave the line pressure alone." },
        { who: "staff", face: "smile", say: "Then I wipe down and sanitise the machine, and clean and refill the Hi-Float bottle." },
        { who: "cust", face: "smile", say: "Busy day tomorrow?" },
        { who: "staff", face: "bigsmile", fx: "✨", say: "Yes! I'll pre-inflate foils only tonight, since they hold gas much longer than latex." },
        { who: "cust", face: "bigsmile", say: "Spot on. All set for tomorrow." },
        { note: "✅ Safe, clean and ready for tomorrow." }
      ] }
    ],
    tips: ["Close the tank, power down the machine, and NEVER purge the line at closing.", "Pre-inflate FOILS only the night before.", "Balloon order due at 12:00? Start inflating at 10:30 (90 minutes before)."] });

  add("difficult", { title: "The upset customer", blurb: "Listen, say sorry it happened, and lead with what you CAN do.", cust: ANGRY,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer storms in. The Frozen plates she wanted are sold out." },
        { who: "cust", face: "angry", fx: "💢", say: "This is ridiculous! You told me you'd have the Frozen plates!" },
        { who: "staff", face: "bored", say: "No, we don't have that." },
        { who: "cust", face: "angry", say: "That's it?! Useless!" },
        { who: "staff", face: "angry", say: "It's not my fault." },
        { note: "😡 It escalates. She leaves furious and tells her friends." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same customer. Same out-of-stock plates." },
        { who: "cust", face: "angry", fx: "💢", say: "This is ridiculous! You told me you'd have the Frozen plates!" },
        { who: "staff", face: "smile", fx: "👂", say: "I'm really sorry about that. Let me hear what happened." },
        { who: "cust", face: "upset", say: "I came all this way for them!" },
        { who: "staff", face: "smile", say: "We're out of those right now, but I can show you what we have. There are some great matching options." },
        { who: "cust", face: "relieved", say: "Okay... show me." },
        { who: "staff", face: "bigsmile", say: "And if you'd like, I can check whether we can order them in." },
        { note: "✅ Listen, apologise, lead with what you CAN do. And if she became abusive, you'd bring in the working manager." }
      ] }
    ],
    tips: ["Listen first. Then say sorry it happened and see what you can do.", "Replace “No, we don't have that” with “We're out of that right now, but I can show you what we have.”", "Bring in the working manager for exceptions, money matters, unsure situations or abuse."] });
})();

/* =====================================================================
   TIERED TRAINING (Dec 2026): levels + Onboarding modules
   Levels: Onboarding -> Retail Assistant -> Shift Supervisor.
   Anything shown as [FILL IN: ...] is a placeholder for the manager to
   complete in Manager > Edit training.
   ===================================================================== */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function add(id, sc) { var m = M(id); if (!m) return; (m.scenes = m.scenes || []).push(sc); }

  C.levels = [
    { id: "onboarding", icon: "🌱", name: "Onboarding", blurb: "Start here: how we work, what we expect and the standard of service we give.",
      ids: ["ob_welcome", "ob_rules", "ob_pay", "ob_cover", "ob_service", "ob_safety", "ob_firstaid", "ob_respect"] },
    { id: "retail", icon: "🎈", name: "Retail Assistant", blurb: "Serve customers, keep the floor ready, look after stock and prepare balloon orders.",
      ids: ["floor", "service", "balloons", "inflating", "orders", "phone", "upsell", "pos", "scams", "cakebasics", "food", "cakedeco", "party", "receiving", "eod", "day"] },
    { id: "supervisor", icon: "⭐", name: "Shift Supervisor", blurb: "Open and close the shop, run the floor, approve sales and lead the team.",
      ids: ["sup_openclose", "sup_cashup", "refunds", "special", "difficult", "sup_online", "sup_email", "sup_lineup", "sup_lead", "sup_escalate"] }
  ];

  var NEWHIRE = { name: "New team member", skin: "#e0b48a", hair: "#3a2a1f", shirt: "#1e6fd9" };
  var SUPV = { name: "Shift Supervisor", skin: "#d9a577", hair: "#2b2b2b", shirt: "#0f766e" };
  var RA = { name: "Teammate", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#8b5cf6" };

  C.modules.push(
  /* ------------------------------------------------------------ welcome */
  {
    id: "ob_welcome", icon: "👋", title: "Welcome to Party Mix",
    blurb: "Who we are, what we stand for and how your training works.",
    lessons: [
      { title: "Welcome to the team", body: `
        <h4>Who we are</h4>
        <p>Party Mix Perth is the home of <strong>balloons, party supplies and cake decorating</strong>, in store and online. People come to us for the biggest moments in their lives: birthdays, weddings, baby showers and celebrations at work.</p>
        <h4>Our story</h4>
        <p>Hursh and his brother started Party Mix in <strong>2017</strong>. Hursh wasn't enjoying uni, so he dropped out to get into business. The deal: they had <strong>12 months to make it work</strong>, or Hursh had to go back to uni. So Party Mix was the only option, and they made it happen.</p>
        <h4>What we want to be known for</h4>
        <ul>
          <li>🎉 Customers leave with <strong>everything they need</strong> for a great party, not just the one thing they came in for.</li>
          <li>😊 Every customer is greeted, helped and thanked.</li>
          <li>🎈 Balloon orders are right and ready on time.</li>
        </ul>
        <h4>Your path at Party Mix</h4>
        <p>Your training has three levels. You finish the modules in a level, then your manager moves you up.</p>
        <ol>
          <li>🌱 <strong>Onboarding:</strong> how we work (you are here).</li>
          <li>🎈 <strong>Retail Assistant:</strong> serving customers, the shop floor, stock and balloon orders.</li>
          <li>⭐ <strong>Shift Supervisor:</strong> opening and closing, approvals and leading a shift.</li>
        </ol>
        <div class="tip">Everyone starts at the beginning. Take your time, ask questions, and be proud of each level you finish.</div>` },
      { title: "Our values", body: `
        <h4>🎯 Customers first</h4>
        <p>A customer always comes before a task. Stop what you're doing, look up, smile and greet them.</p>
        <h4>🔍 Get the details right</h4>
        <p>Order forms, prices, dates and pickup times. A small mistake can ruin someone's party, so we double check.</p>
        <h4>🤝 Team over self</h4>
        <p>We help each other, share the jobs fairly, and pass on what we know. If a teammate is flat out, jump in.</p>
        <h4>✅ Reliable and honest</h4>
        <p>We turn up, we do what we said we'd do, and we're upfront when something goes wrong so it can be fixed fast.</p>
        <h4>✨ Bring the good energy</h4>
        <p>We're selling celebrations. Warm, upbeat and positive, even on a busy or tricky day.</p>` },
      { title: "How your training works", body: `
        <h4>Every module has the same parts</h4>
        <ul>
          <li>📖 <strong>Lessons:</strong> short cards. Swipe or tap through them.</li>
          <li>🎭 <strong>Role-play:</strong> a quick animated scene showing the wrong way and the Party Mix way.</li>
          <li>🧠 <strong>Quiz:</strong> pass mark is 80% (4 out of 5). You can retry as many times as you like and you'll always see why the right answer is right.</li>
        </ul>
        <h4>Moving up a level</h4>
        <ul>
          <li>A module is complete when you've read every lesson <strong>and</strong> passed its quiz.</li>
          <li>When every module in your level is complete, your manager is told you're ready and moves you up.</li>
          <li>Finished levels stay open, so you can go back and revise any time.</li>
        </ul>
        <div class="tip">Stuck on something? Ask your Shift Supervisor on shift. Asking is always better than guessing.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "What are the three training levels, in order?", o: ["Onboarding, Retail Assistant, Shift Supervisor", "Retail Assistant, Onboarding, Shift Supervisor", "Onboarding, Shift Supervisor, Manager", "Shift Supervisor, Retail Assistant, Onboarding"], a: 0, w: "You start with Onboarding, move up to Retail Assistant, then Shift Supervisor." },
      { q: "How do you move up to the next level?", o: ["Finish every module in your level, then your manager moves you up", "It happens automatically after 4 weeks", "You choose it yourself", "By passing just one quiz"], a: 0, w: "Complete all the modules in your level (lessons read and quizzes passed) and your manager promotes you." },
      { q: "You fail a quiz. What happens?", o: ["Nothing bad. You can retry as many times as you like", "You're removed from the training", "You have to wait a week", "Your manager is automatically called"], a: 0, w: "Quizzes have unlimited retries and always show you why the right answer is right." },
      { q: "A customer walks in while you're restocking a shelf. Which value does that bring into play?", o: ["Customers first", "Team over self", "Get the details right", "Bring the good energy only"], a: 0, w: "Customers come before tasks. Stop, look up, smile and greet them." },
      { q: "A module counts as complete when…", o: ["You've read every lesson and passed the quiz", "You've opened it", "You've watched the role-play", "You've passed the quiz only"], a: 0, w: "Both parts are needed: all lessons read and the quiz passed." }
    ]
  },

  /* ------------------------------------------------------------ rules */
  {
    id: "ob_rules", icon: "📋", title: "Our Rules and Expectations",
    blurb: "Turning up ready, how we behave on the floor and how we work as a team.",
    lessons: [
      { title: "Show up ready", body: `
        <h4>⏰ Be on time</h4>
        <p>Arrive a few minutes early so you're on the floor and ready at your start time, not just walking through the door. Clock on and off in the <a href="https://partymixweb-oss.github.io/Roster/" target="_blank" rel="noopener">roster app</a>.</p>
        <h4>👕 Look the part</h4>
        <p><strong>Party Mix top</strong> with pants, shorts or leggings (<strong>no trackies</strong>) and <strong>enclosed shoes</strong>. Hair neat and presentable.</p>
        <h4>📵 Phones in your bag</h4>
        <p>Keep your phone <strong>in your bag</strong>. You can use it if you need to, but <strong>never out in the open or on the sales counters</strong>. Customers notice it straight away.</p>
        <div class="tip">Ready means ready: on time, in uniform, phone in your bag, and with a smile.</div>` },
      { title: "On the shop floor", body: `
        <h4>😊 Customers always come first</h4>
        <ul>
          <li>Greet everyone who walks in. Make eye contact and smile.</li>
          <li>Don't huddle in a group. It builds a wall customers are scared to cross.</li>
          <li>No slouching on counters, no eye-rolling, no sighing, even on a frustrating day.</li>
        </ul>
        <h4>💬 Watch your language</h4>
        <ul>
          <li>No casual slang such as "bro", "dude" or "hey guys".</li>
          <li>Say <strong>"You're very welcome!"</strong> instead of "No worries", and <strong>"One moment please"</strong> instead of "Hold on".</li>
          <li>Never start a sentence to a customer with a blunt "No." Offer what we <em>can</em> do.</li>
        </ul>
        <h4>💳 Money and stock</h4>
        <ul>
          <li>Every sale goes through the POS. Nothing leaves the shop unscanned.</li>
          <li>Staff get <strong>15% off</strong>. It is added as a manual discount and must be approved by a <strong>Shift Supervisor or manager</strong>. Never discount your own purchase.</li>
        </ul>` },
      { title: "Safety and teamwork", body: `
        <h4>🦺 Stay safe</h4>
        <ul>
          <li>Clean up spills straight away and keep walkways clear of boxes.</li>
          <li>Lift boxes with your legs, not your back, and ask for help with anything heavy.</li>
          <li>Helium tank: it's closed fully and the machine powered down at the end of the day. <strong>Never purge the line.</strong></li>
          <li>Anyone rude or making you feel unsafe: stay calm and get your Shift Supervisor straight away.</li>
        </ul>
        <h4>🤝 Be a good teammate</h4>
        <ul>
          <li>The team group chat is for shifts and shop updates. Keep it friendly and work-related.</li>
          <li>Not sure? Say <strong>"Let me check that for you"</strong> and ask your Shift Supervisor.</li>
          <li>Tell your Shift Supervisor early when something goes wrong. Early problems are easy to fix.</li>
        </ul>
        <h4>🔒 Keep it private</h4>
        <p>Don't share photos of the shop or any customer information without consent. Don't post shop information or data on social media.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "Where does your personal phone go during a shift?", o: ["In your bag, never out on the sales counters", "In your hand in case a friend messages", "On the counter next to the till", "Propped up on a shelf"], a: 0, w: "Phones live in your bag and are never out in the open or on the sales counters." },
      { q: "A customer asks something you don't know. What do you say?", o: ["\"Let me check that for you,\" then ask your Shift Supervisor", "\"I don't know.\"", "Make up the most likely answer", "\"Ask someone else.\""], a: 0, w: "Never guess. Check with your Shift Supervisor and come back with the right answer." },
      { q: "You spill something on the floor. What do you do?", o: ["Clean it up straight away", "Leave it until closing", "Put a box over it", "Tell the next customer to watch their step"], a: 0, w: "Spills are cleaned straight away to keep everyone safe." },
      { q: "When should you arrive for your shift?", o: ["A few minutes early so you're ready at start time", "Exactly at your start time", "Any time within the first half hour", "Whenever the shop is quiet"], a: 0, w: "Ready means on the floor at your start time, not just walking in." }
    ]
  },

  /* ------------------------------------------------------------ pay */
  {
    id: "ob_pay", icon: "🧭", title: "Pay, Rosters and Who to Report To",
    blurb: "Your shifts, when you're paid and who to go to for what.",
    lessons: [
      { title: "Rosters and shifts", body: `
        <h4>Casual hours</h4>
        <p>Our team is casual, so hours change from week to week depending on how busy the shop is and what you're available for.</p>
        <h4>Where to find your roster</h4>
        <p>Your roster is in the <a href="https://partymixweb-oss.github.io/Roster/" target="_blank" rel="noopener">roster app</a> and is updated <strong>weekly</strong>.</p>
        <h4>Keep your availability up to date</h4>
        <ul>
          <li>Tell your manager as early as you can when your availability changes (study, other work, holidays).</li>
          <li>Planned leave? Ask well ahead so the roster can be fixed before it's released.</li>
        </ul>
        <div class="tip">Can't work a shift you've been given? See the module <strong>Can't Make Your Shift?</strong></div>` },
      { title: "Getting paid", body: `
        <h4>When you're paid</h4>
        <p>You are paid <strong>weekly, usually on a Saturday</strong>.</p>
        <h4>Your payslip</h4>
        <ul>
          <li>Your payslip is <strong>emailed to you</strong>.</li>
          <li>Check the hours match the shifts you worked.</li>
        </ul>
        <h4>Something look wrong?</h4>
        <p>Speak up quickly and have the details ready: <strong>the date, your start and finish times and what you expected</strong>. It's easy to fix when it's recent.</p>
        <h4>Starting paperwork</h4>
        <p><strong>Hursh</strong> will give you the new starter forms to fill in.</p>
        <h4>Public holidays</h4>
        <p>The shop is <strong>closed on public holidays</strong>.</p>` },
      { title: "Who to report to", body: `
        <h4>Your chain of contact</h4>
        <ol>
          <li><strong>Shift Supervisor:</strong> your first point of contact on every shift.</li>
          <li><strong>Store Manager (Mya):</strong> for anything your Shift Supervisor can't resolve.</li>
          <li><strong>Hursh (owner):</strong> message or call Hursh whenever you have any concerns or questions.</li>
        </ol>
        <h4>Who do I go to?</h4>
        <table>
          <tr><th>Situation</th><th>Go to</th></tr>
          <tr><td>Product, POS or "how do I…?" question</td><td>Your Shift Supervisor</td></tr>
          <tr><td>Refund, exchange, bond or custom sale</td><td>Your Shift Supervisor (they approve)</td></tr>
          <tr><td>Rude or unsafe customer, accident or incident</td><td>Your Shift Supervisor straight away</td></tr>
          <tr><td>You can't make a shift</td><td>Your Shift Supervisor and manager, plus the team chat</td></tr>
          <tr><td>Pay, hours or roster questions</td><td>Your manager Mya: message the team group chat, or message Hursh</td></tr>
        </table>
        <div class="tip">Contact numbers: message the team group chat. To reach Hursh directly, message him (his number is in the group chat).</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "Who is your first point of contact during a shift?", o: ["Your Shift Supervisor", "The owner", "Another customer", "Nobody. Work it out yourself"], a: 0, w: "Your Shift Supervisor is your first port of call on every shift." },
      { q: "A customer wants a refund. Who approves it?", o: ["Your Shift Supervisor", "You, if the customer is polite", "A teammate on the floor", "The customer decides"], a: 0, w: "Retail Assistants never approve refunds on their own. Your Shift Supervisor approves." },
      { q: "Your payslip hours look wrong. What's the best move?", o: ["Raise it quickly with the date, times and what you expected", "Say nothing and hope it balances out next time", "Complain in the team chat", "Wait for a few months to see if it happens again"], a: 0, w: "Speak up early with the details. It's easy to fix when it's recent." },
      { q: "Your Shift Supervisor can't resolve something. Who's next?", o: ["The Store Manager", "A customer", "The newest team member", "Nobody"], a: 0, w: "Anything your Shift Supervisor can't resolve goes up to the Store Manager." },
      { q: "Your hours are casual. What does that mean in practice?", o: ["They can change week to week, so keep your availability up to date", "They are fixed forever", "You choose your own shifts each week", "You never need to tell anyone when your availability changes"], a: 0, w: "Casual hours vary with the shop's needs, so tell your manager early when your availability changes." }
    ]
  },

  /* ------------------------------------------------------------ cover */
  {
    id: "ob_cover", icon: "🔄", title: "Can't Make Your Shift? Finding Cover",
    blurb: "What to do, and who to tell, when you can't work a shift you've been given.",
    lessons: [
      { title: "Why cover matters", body: `
        <h4>One missing person is felt by everyone</h4>
        <p>When we're short, customers wait longer, balloon orders can run late and your teammates carry the load. That's why <strong>a rostered shift is yours until someone else has properly taken it</strong>.</p>
        <h4>The golden rules</h4>
        <ul>
          <li>⏱️ <strong>Tell us early.</strong> The sooner we know, the easier it is to find cover.</li>
          <li>🙋 <strong>Don't just not turn up.</strong> A no-show is the one thing we can't fix in time.</li>
          <li>✅ <strong>Confirm it's sorted.</strong> It isn't covered until your Shift Supervisor or manager agrees.</li>
        </ul>` },
      { title: "Finding cover: step by step", body: `
        <h4>The moment you know you can't work</h4>
        <ol>
          <li><strong>Tell your Shift Supervisor or manager straight away</strong> message the <strong>team group chat</strong>.</li>
          <li><strong>Release the shift in the roster app.</strong></li>
          <li><strong>Post in the team chat:</strong> the day, the start and finish time, and what the shift involves. Ask who can take it.</li>
          <li><strong>When someone says yes,</strong> tell your Shift Supervisor or manager who it is and wait for their OK.</li>
          <li><strong>Say thank you</strong> to whoever helped.</li>
        </ol>
        <h4>No one can cover?</h4>
        <p>Talk to your manager. Do not leave it and hope. They can try other options, but only if they know in time.</p>
        <div class="tip">Example message: "Hi team, I can't work Saturday 9am to 3pm. Can anyone cover? Thank you!"</div>` },
      { title: "Sick or short notice", body: `
        <h4>Only call in sick if you genuinely can't work</h4>
        <p>The team relies on you for deliveries, orders and the shop floor. If you're unwell but still able to work, talk to a manager: you may be able to come in and help if it's really busy.</p>
        <div class="warn"><strong>Never come in with vomiting, diarrhoea, fever or anything contagious.</strong> We handle food and serve customers.</div>
        <h4>Unwell on the day?</h4>
        <ul>
          <li><strong>Contact your Shift Supervisor or manager as early as possible, and by phone if the shift is about to start.</strong> A message that isn't seen won't help.</li>
          <li>Be honest and brief. Say when you'd normally start and whether you can help find cover.</li>
          <li>Give <strong>as much notice as possible, and at least 6 hours</strong>.</li>
        </ul>
        <h4>Afterwards</h4>
        <p>Let your manager know when you're well and ready to be rostered again.</p>
        <div class="warn">Never rely on a text sent at the last minute. If it's close to start time, call.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "What is the minimum notice if you are too sick to work?", o: ["At least 6 hours, and earlier if you can", "Ten minutes", "None, just don't turn up", "One week"], a: 0, w: "Give as much notice as possible and at least 6 hours." },
      { q: "You find out on Wednesday you can't work Saturday. What do you do first?", o: ["Tell your Shift Supervisor or manager and ask the team chat for cover", "Wait and see if you feel like going", "Just don't turn up", "Ask a customer to cover"], a: 0, w: "Tell us early and ask in the team chat. The sooner we know, the easier it is to sort." },
      { q: "A teammate replies \"I'll take it\" in the chat. What's next?", o: ["Tell your Shift Supervisor or manager and wait for their OK", "Consider it done and stop thinking about it", "Delete the message", "Take a second teammate off the roster"], a: 0, w: "A shift is only covered once your Shift Supervisor or manager has agreed." },
      { q: "Nobody can cover your shift. What should you do?", o: ["Talk to your manager so they can find another option", "Quietly not show up", "Ask someone to cover without telling anyone", "Hope the shop is quiet"], a: 0, w: "Never leave the shop short with no warning. Your manager can only help if they know in time." },
      { q: "You wake up sick an hour before your shift. Best move?", o: ["Contact your Shift Supervisor or manager straight away, by phone", "Send a message at lunch time", "Turn up and go home at lunch", "Ask your friend to text them tomorrow"], a: 0, w: "Close to start time, call. A message might not be seen in time." },
      { q: "Until cover is agreed, whose shift is it?", o: ["Yours", "The manager's", "Whoever turns up first", "Nobody's"], a: 0, w: "The shift stays yours until someone else has properly taken it." }
    ]
  },

  /* ------------------------------------------------------------ service standard */
  {
    id: "ob_service", icon: "⭐", title: "The Party Mix Service Standard",
    blurb: "The level of service every customer gets, every time.",
    lessons: [
      { title: "The standard, every time", body: `
        <h4>Every customer, every visit</h4>
        <ol>
          <li>👀 <strong>Look up, smile, make eye contact</strong> as soon as they come in.</li>
          <li>🗣️ <strong>Greet them:</strong> "Hi there! How can I help you today?"</li>
          <li>👂 <strong>Listen and match their vibe:</strong> energetic for a party planner, quick and calm for a stressed parent, polished for a business client.</li>
          <li>🛍️ <strong>Help them find everything they need,</strong> including the extras (weights, bags, cake boards).</li>
          <li>🙏 <strong>Thank them</strong> and make them feel welcome to come back.</li>
        </ol>
        <div class="tip">The test: would you want to be served the way you just served that customer?</div>` },
      { title: "When it's busy or tricky", body: `
        <h4>👋 The busy acknowledgment</h4>
        <p>On the phone or serving someone? Give every new customer a <strong>nod, a smile and a raised finger</strong> that says "I'll be right with you!" Nobody should feel invisible.</p>
        <h4>🚫 Never a blunt "No"</h4>
        <p>Instead of "No, we don't have it", say: "We're actually out of that colour right now, but let me show you what we have!"</p>
        <h4>🤔 Don't know the answer?</h4>
        <p>Say "Let me check that for you" and ask your Shift Supervisor. Never guess.</p>
        <h4>😤 Customer upset?</h4>
        <p>Stay calm and positive, listen without interrupting, and get your Shift Supervisor early.</p>` },
      { title: "Good vs not good enough", body: `
        <table>
          <tr><th>Not good enough</th><th>The Party Mix standard</th></tr>
          <tr><td>Staring at a phone or the stockroom door</td><td>Eyes up, smiling and ready</td></tr>
          <tr><td>"Yeah?" or "What do you want?"</td><td>"Hi there! How can I help you today?"</td></tr>
          <tr><td>"No worries" and "Hold on"</td><td>"You're very welcome!" and "One moment please"</td></tr>
          <tr><td>Letting customers wait, unseen</td><td>A nod, a smile and "I'll be right with you"</td></tr>
          <tr><td>Selling only what was asked</td><td>Offering what they'll need next</td></tr>
        </table>
        <div class="tip">You'll learn the full detail in <strong>Customer Service</strong> and <strong>Upselling</strong> when you reach Retail Assistant.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "You're serving someone and another customer walks in. What do you do?", o: ["Give a nod, a smile and a raised finger for \"I'll be right with you\"", "Carry on and ignore them", "Tell them to wait outside", "Walk off and leave the first customer"], a: 0, w: "The busy acknowledgment makes sure nobody feels invisible." },
      { q: "A customer asks for a colour that's out of stock. Best reply?", o: ["\"We're actually out of that colour right now, but let me show you what we have!\"", "\"No, we don't have it.\"", "\"Nope, sold out.\"", "\"Try another shop.\""], a: 0, w: "Avoid a blunt no. Offer what we can do." },
      { q: "How should you greet a customer?", o: ["\"Hi there! How can I help you today?\"", "\"Yeah?\"", "\"What do you want?\"", "\"Hey guys.\""], a: 0, w: "A warm, open greeting sets the tone for the visit." },
      { q: "A stressed parent rushes in needing balloons for this afternoon. What's the right style?", o: ["Quick, calm and clear", "Slow and chatty", "Casual with slang", "Wait until they calm down"], a: 0, w: "Match their vibe: a stressed parent wants quick, calm and clear help." },
      { q: "A customer says thank you. Which reply meets our standard?", o: ["\"You're very welcome!\"", "\"No worries.\"", "\"No problem mate.\"", "Say nothing"], a: 0, w: "\"You're very welcome\" is warmer and more professional than \"No worries\"." }
    ]
  }
  );

  /* ---- scenes ---- */
  add("ob_welcome", { title: "Your first five minutes", blurb: "Two very different first impressions.", cust: SUPV,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A new team member arrives for their first shift." },
        { who: "cust", face: "neutral", say: "Hi, you must be new. Welcome to Party Mix!" },
        { who: "staff", face: "bored", say: "Yeah. Where do I put my stuff?" },
        { who: "cust", face: "surprised", say: "Um, out the back. I'm Sam, your Shift Supervisor." },
        { who: "staff", face: "bored", say: "Cool." },
        { note: "😕 No name, no smile and no questions. It's a flat start to the day." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same first shift. Ready to go." },
        { who: "staff", face: "bigsmile", say: "Hi, I'm Alex. Really excited to be here!" },
        { who: "cust", face: "bigsmile", other: "smile", say: "Welcome to Party Mix, Alex! I'm Sam, your Shift Supervisor." },
        { who: "staff", face: "smile", say: "Great to meet you. What should I focus on first, and who do I ask if I'm unsure?" },
        { who: "cust", face: "relieved", fx: "🌟", say: "Perfect questions. Ask me anything, any time. Let's start with a shop walk." },
        { note: "😍 Friendly, curious and ready to learn. That's the Party Mix way." }
      ] }
    ],
    tips: ["Introduce yourself with a smile.", "Ask who to go to when you're unsure.", "Asking questions is a strength."] });

  add("ob_rules", { title: "Phone on the shop floor", blurb: "A customer waits while a phone gets all the attention.", cust: { name: "Customer", skin: "#f3d2b3", hair: "#c9a063", shirt: "#f59e0b" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A team member is scrolling on their personal phone at the counter." },
        { who: "cust", face: "smile", say: "Excuse me? Do you have helium balloons?" },
        { who: "staff", face: "bored", say: "Mm, yeah… hang on." },
        { who: "cust", face: "upset", fx: "😒", say: "Never mind. I'll try somewhere else." },
        { note: "😕 A customer walked out because of a phone." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Phone stays in the bag. Eyes up." },
        { who: "staff", face: "bigsmile", say: "Hi there! How can I help you today?" },
        { who: "cust", face: "smile", say: "Do you have helium balloons?" },
        { who: "staff", face: "smile", fx: "🎈", say: "We do! What's the occasion? I'll show you our range." },
        { who: "cust", face: "bigsmile", say: "A birthday, thank you!" },
        { note: "😍 Phone away, a sale made and a happy customer." }
      ] }
    ],
    tips: ["Your phone lives in your bag, never on the counter.", "Eyes up and greet every customer.", "If you need it, use it out of sight."] });

  add("ob_pay", { title: "Who do I ask?", blurb: "A refund request, and who is allowed to say yes.", cust: { name: "Customer", skin: "#f3d2b3", hair: "#4a3a2a", shirt: "#c23b3b" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer wants to return something. The Shift Supervisor is out the back." },
        { who: "cust", face: "stressed", say: "I'd like a refund on this please." },
        { who: "staff", face: "smile", say: "Sure, I'll just do it for you." },
        { note: "😬 You're not allowed to approve refunds. Now the till and the policy are both out of line." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same customer, same request." },
        { who: "cust", face: "stressed", say: "I'd like a refund on this please." },
        { who: "staff", face: "smile", say: "Of course. Let me get my Shift Supervisor to help with that. One moment please." },
        { who: "staff", face: "smile", fx: "📞", say: "Sam, can you approve a return at the front, please?" },
        { who: "cust", face: "relieved", say: "Thank you!" },
        { note: "😊 The right person approved it, and the customer felt looked after." }
      ] }
    ],
    tips: ["Your Shift Supervisor approves refunds, bonds and custom sales.", "Never guess. Ask.", "Say \"One moment please\" and fetch them."] });

  add("ob_cover", { title: "Can't make Saturday's shift", blurb: "Last-minute vs early notice.", cust: SUPV,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "Saturday, 8:50 am. The shift starts at 9." },
        { who: "staff", face: "stressed", fx: "📱", say: "(sends a text) Can't make it today, sorry." },
        { who: "cust", face: "stressed", say: "It's 8:50! Who's opening the balloon counter now?" },
        { note: "😬 The shop is short, a balloon order is due at 10 and the team has no time to react." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Wednesday. As soon as Alex knows." },
        { who: "staff", face: "smile", fx: "📞", say: "Hi Sam, I can't work Saturday 9 to 3. I'm posting in the team chat to find cover." },
        { who: "cust", face: "relieved", say: "Thanks for the heads up! Let me know who takes it." },
        { who: "staff", face: "bigsmile", say: "Jess says she can. Is that OK with you?" },
        { who: "cust", face: "bigsmile", say: "Perfect. All sorted!" },
        { note: "😊 Early notice, cover found, supervisor confirmed." }
      ] }
    ],
    tips: ["Tell your Shift Supervisor early.", "Ask in the team chat for cover.", "It's only covered once your supervisor says so."] });

  add("ob_service", { title: "The busy acknowledgment", blurb: "Every customer feels seen, even when you're flat out.", cust: { name: "Customer", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#10b981" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "You're serving one customer when another walks in." },
        { who: "cust", face: "neutral", say: "(waits at the counter for a while)" },
        { who: "staff", face: "bored", say: "(keeps looking at the screen)" },
        { who: "cust", face: "upset", fx: "😒", say: "I'll come back another time." },
        { note: "😕 Nobody acknowledged her. She walked out." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same moment. Same busy counter." },
        { who: "staff", face: "bigsmile", fx: "👋", say: "(nod, smile, raised finger) I'll be right with you!" },
        { who: "cust", face: "smile", say: "No rush, thank you." },
        { who: "staff", face: "smile", say: "Thank you for waiting. How can I help?" },
        { note: "😍 She felt seen and she stayed." }
      ] }
    ],
    tips: ["Nod, smile and raise a finger.", "Nobody should feel invisible.", "Thank them for waiting."] });
})();

/* ---------------- RETAIL ASSISTANT level: new modules + changes ---------------- */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function add(id, sc) { var m = M(id); if (!m) return; (m.scenes = m.scenes || []).push(sc); }
  var SUPV = { name: "Shift Supervisor", skin: "#d9a577", hair: "#2b2b2b", shirt: "#0f766e" };

  /* tidy existing text that mentioned practice */
  var ord = M("orders"); if (ord) ord.blurb = "Take a balloon order the same way, every time.";

  /* ---- POS: returns need Shift Supervisor approval ---- */
  var pos = M("pos");
  if (pos) {
    pos.lessons.push({ title: "Returns: you start, your Shift Supervisor approves", body: `
      <h4>Who does what</h4>
      <p>As a Retail Assistant you can <strong>start a return or exchange</strong>, but you never approve it yourself. Your Shift Supervisor approves every return and refund.</p>
      <h4>The steps</h4>
      <ol>
        <li>Greet the customer and ask for their <strong>receipt</strong>.</li>
        <li>Check it's eligible: within <strong>7 days</strong>, unused and in the original packaging.</li>
        <li>Check the item isn't one we can't take back: perishables, gift cards, sale items or inflated balloons.</li>
        <li><strong>Call your Shift Supervisor before you touch the register.</strong> Say "One moment please" and fetch them.</li>
        <li>Once they approve, process it. Print two receipts and have the customer sign ours.</li>
      </ol>
      <div class="warn">Unsure whether something qualifies? Don't promise anything. Say "Let me check that for you" and ask your Shift Supervisor.</div>` });
    pos.quiz.push(
      { q: "A customer wants to return something. What must happen before you process it?", o: ["Your Shift Supervisor approves it", "Nothing. Process it straight away", "The customer signs a form first", "You phone the supplier"], a: 0, w: "Retail Assistants start the return, but the Shift Supervisor approves it." },
      { q: "Which of these can't be returned?", o: ["Sale items", "An unopened, unused item with receipt from 3 days ago", "A faulty item with receipt", "An exchange for the same item in a different colour"], a: 0, w: "Perishables, gift cards, sale items and inflated balloons can't be returned (damaged balloons are replaced or refunded)." }
    );
  }

  C.modules.push(
  /* ------------------------------------------------------------ floor */
  {
    id: "floor", icon: "🧹", title: "Shop Floor Standards",
    blurb: "What a ready shop floor looks like and how to keep it that way.",
    lessons: [
      { title: "What a ready floor looks like", body: `
        <h4>Pull forward and neaten</h4>
        <ul>
          <li>👟 Walk the floor. <strong>Pull products to the front</strong> of the shelf and line them up neatly.</li>
          <li>🏷️ Labels and price tags <strong>face the front</strong> so customers can read them.</li>
          <li>🕳️ Fix any gaps on shelves by refilling from stock.</li>
        </ul>
        <h4>Displays</h4>
        <ul>
          <li>🎈 Refresh balloon displays, and redo any that look deflated or outdated.</li>
          <li>🪧 Signs are out and straight.</li>
        </ul>
        <h4>Clear walkways</h4>
        <p>No boxes, trolleys or rubbish left in the aisles. Customers (and you) should be able to move freely.</p>
        <div class="tip">The test: if a customer walked in right now, would they say "wow, this looks great"?</div>` },
      { title: "Keeping stock topped up", body: `
        <h4>Know where the extras live</h4>
        <ul>
          <li><strong>Out the back:</strong> extra balloons, cake ball kits and toppers, balloon weights.</li>
          <li><strong>Overhead at the front:</strong> cake boxes, cake boards and cake ball toppers.</li>
        </ul>
        <h4>Cake boards and boxes</h4>
        <p>Take them <strong>out of their sleeves of 5 or 10</strong> and stock them individually, so customers can pick the one they need.</p>
        <h4>The small areas</h4>
        <ul>
          <li>🎀 Tidy the ribbon drawer.</li>
          <li>🍬 Keep the sprinkles area organised.</li>
          <li>❄️ Reorganise the whip-and-ice fridge.</li>
        </ul>
        <div class="tip">Rule of thumb: if you see a gap on a shelf, fill it. Don't wait to be asked.</div>` },
      { title: "Quiet-time jobs (and when to stop)", body: `
        <h4>When there are no customers</h4>
        <ul>
          <li>👟 Walk around, pull forward and neaten.</li>
          <li>🖥️ Check stock levels and inventory in Shopify.</li>
          <li>🎈 Put damaged balloons in the <strong>damaged box</strong>.</li>
          <li>🏷️ Scan and price new stock, and get it ready for the shelf.</li>
        </ul>
        <h4>When a customer walks in</h4>
        <p>Every job <strong>stops</strong>. Look up, smile, greet them. Go back to the job once they're looked after.</p>
        <div class="warn">Never let a job stop you noticing a customer. Customers always come first.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "What does \"pull forward\" mean?", o: ["Move products to the front of the shelf and line them up neatly", "Pull the product off the shelf", "Take stock to the back room", "Reprice the products"], a: 0, w: "Pulling forward keeps shelves full-looking and easy to shop." },
      { q: "Where do the extra cake boxes and boards live?", o: ["Overhead at the front", "In the helium machine area", "Under the till", "On the balloon counter"], a: 0, w: "Cake boxes, boards and cake ball toppers are stored overhead at the front." },
      { q: "You're restocking and a customer walks in. What do you do?", o: ["Stop, look up, smile and greet them", "Finish the shelf first", "Hope a teammate sees them", "Say \"hang on\" and carry on"], a: 0, w: "Customers always come before tasks." },
      { q: "A customer says their balloon is damaged and wants a new one. What do you tell them?", o: ["Please bring the balloon in with your receipt, and we'll replace or refund it", "No need to bring it in, we can refund you over the phone right now", "Sorry, we can't help once a balloon has left the shop", "Throw it out at home and we'll give you a new one next visit"], a: 0, w: "We must get the balloon back so it can return to the supplier. It goes in the damaged box. No receipt? We can find the transaction." },
      { q: "Which way should price labels face?", o: ["The front, so customers can read them", "The back of the shelf", "Sideways", "It doesn't matter"], a: 0, w: "Labels face the front." }
    ]
  },

  /* ------------------------------------------------------------ receiving */
  {
    id: "receiving", icon: "📦", title: "Receiving Deliveries and Stock",
    blurb: "Check it in, scan and price it, update inventory and get it on the shelf.",
    lessons: [
      { title: "When a delivery arrives", body: `
        <h4>Before you open</h4>
        <ul>
          <li>Let your Shift Supervisor know a delivery has arrived.</li>
          <li>Check the delivery is for us and the number of boxes matches the delivery docket.</li>
          <li>Note any box that's crushed, wet or opened.</li>
        </ul>
        <h4>Check it in</h4>
        <ul>
          <li>Open the boxes and <strong>compare what's inside to the packing slip or invoice</strong>. Count it. Don't assume.</li>
          <li>Check items aren't damaged.</li>
          <li>On cake mixes and other edibles, check the <strong>best-before dates</strong>.</li>
        </ul>
        <h4>Short, wrong or damaged?</h4>
        <p>Set it aside and <strong>tell your Shift Supervisor straight away</strong>. Don't just shelve it. They'll contact the supplier.</p>` },
      { title: "Get it onto the floor", body: `
        <h4>1. Scan and price</h4>
        <p>Scan the items, make sure the price is right and label them, with <strong>labels facing the front</strong>.</p>
        <h4>2. Update inventory</h4>
        <p>Update the stock in Shopify so the website and the shop show the same numbers. Customers shop online based on these.</p>
        <h4>3. Put it away</h4>
        <ul>
          <li><strong>Floor first:</strong> fill the gaps on the shelf.</li>
          <li><strong>Extras to the back</strong> (or overhead for cake boxes and boards).</li>
          <li><strong>Older stock goes to the front,</strong> new stock behind it, especially for anything with a best-before date.</li>
        </ul>
        <h4>4. Clean up</h4>
        <p>Flatten and cut down the empty cardboard boxes and put them in the bin or recycling.</p>
        <div class="tip">The job isn't done until the stock is on the shelf and the count in Shopify is right.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "A delivery arrives. What do you do first?", o: ["Tell your Shift Supervisor, then check the boxes against the docket", "Put the boxes straight in the back room", "Open everything and start pricing it", "Ignore it until closing"], a: 0, w: "Let your Shift Supervisor know and check what's arrived before anything else." },
      { q: "You find an item is missing from a box compared to the packing slip. What do you do?", o: ["Set it aside and tell your Shift Supervisor", "Shelve everything and say nothing", "Change the packing slip", "Throw the box out"], a: 0, w: "Short, wrong or damaged items go to your Shift Supervisor so they can contact the supplier." },
      { q: "New cake mixes arrive, and older ones are already on the shelf. Where do the new ones go?", o: ["Behind the older stock, with older stock pulled to the front", "In front of the older stock", "Anywhere there's space", "In the back room only"], a: 0, w: "Older stock goes to the front so it's sold first." },
      { q: "Why do we update inventory in Shopify when stock arrives?", o: ["So the website and the shop show the same stock", "To make the shelf look full", "Because the supplier asks us to", "It isn't needed"], a: 0, w: "Customers shop online based on these numbers." },
      { q: "What happens to the empty cardboard boxes?", o: ["Flattened, cut down and put in the bin or recycling", "Stacked in the aisle", "Kept in the back room forever", "Left in the delivery area"], a: 0, w: "Keep the shop and back area clear. Flatten and dispose of cardboard." }
    ]
  },

  /* ------------------------------------------------------------ end of day */
  {
    id: "eod", icon: "🧽", title: "End of Day Cleaning",
    blurb: "Sweep, spray, wipe and bins out so the shop is ready for tomorrow.",
    lessons: [
      { title: "Sweep, spray, wipe", body: `
        <h4>🧹 Sweep</h4>
        <p>Sweep the <strong>front party section</strong>, the <strong>cake section</strong> and the <strong>back staff area</strong>.</p>
        <h4>💧 Spills</h4>
        <p>Spot-clean spills with the spray and mop. When the floor needs it, do a full mop with <strong>hot water and floor solution</strong>.</p>
        <h4>🧴 Counters and screens</h4>
        <ul>
          <li>Spray and wipe the <strong>main POS counter</strong>, the <strong>balloon counter</strong> and the <strong>cake counter</strong>.</li>
          <li>Wipe the iPad screens with the <strong>glass cleaner</strong>, not the general spray.</li>
        </ul>` },
      { title: "Bins and the last look", body: `
        <h4>🗑️ Bins out</h4>
        <ul>
          <li>Take out the bins. <strong>Flatten and cut down</strong> cardboard boxes.</li>
        </ul>
        <h4>👀 The last look</h4>
        <ul>
          <li>Displays tidy and shelves topped up.</li>
          <li>Tomorrow's balloon orders staged (your Shift Supervisor will check).</li>
          <li>Nothing left in the aisles.</li>
        </ul>
        <h4>Hand over</h4>
        <p>Every night, <strong>turn off the helium gas tank and switch off the helium machine</strong>. Anyone closing can do this, but never let the leftover gas out. <strong>Only your Shift Supervisor sets the alarm.</strong> They also handle the till and locking up. Tell them when you're done.</p>
        <div class="tip">A clean shop tonight means a great first impression tomorrow morning.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "How should you clean the iPad screens?", o: ["With the glass cleaner", "With the floor solution", "With a wet mop", "They don't need cleaning"], a: 0, w: "iPad screens are wiped with the glass cleaner." },
      { q: "What do you do with empty cardboard boxes?", o: ["Flatten and cut them down", "Leave them folded in the aisle", "Stack them on the counter", "Put them back on the shelf"], a: 0, w: "Flatten and cut down cardboard before it goes out." },
      { q: "There's a small spill on the floor. What's the right fix?", o: ["Spot-clean it with the spray and mop", "Leave it until the morning", "Cover it with a box", "Tell the customer to avoid it"], a: 0, w: "Spot-clean spills straight away." },
      { q: "What must be done every night at closing?", o: ["Turn off the helium gas tank and switch off the helium machine", "Let all the leftover helium out into the shop so it can't sleep", "Leave the gas tank on so it's ready to go in the morning", "Switch off the helium machine but leave the gas tank open"], a: 0, w: "Tank off, machine off, every night. Anyone closing can do it, and never let the line out." }
    ]
  }
  );

  /* ---- scenes ---- */
  add("floor", { title: "Quiet time, customer walks in", blurb: "A job is never more important than a customer.", cust: { name: "Customer", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#10b981" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A team member is restocking the cake boards." },
        { who: "cust", face: "smile", say: "Hi there! Have you got any 10-inch cake boards?" },
        { who: "staff", face: "bored", say: "(keeps stacking) Over there somewhere." },
        { who: "cust", face: "upset", fx: "😕", say: "Right… thanks." },
        { note: "😕 The customer felt like an interruption." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same job, same customer." },
        { who: "staff", face: "bigsmile", fx: "✋", say: "(stops, looks up, smiles) Hi there! How can I help you today?" },
        { who: "cust", face: "smile", say: "Have you got any 10-inch cake boards?" },
        { who: "staff", face: "smile", say: "We do! I'll show you. Have you got a cake box to match yet?" },
        { who: "cust", face: "bigsmile", fx: "🎂", say: "Good idea, I need one of those too." },
        { note: "😍 A bigger sale and a happier customer. The shelf can wait." }
      ] }
    ],
    tips: ["A customer always beats a task.", "Stop, look up and smile.", "Offer the matching items."] });

  add("receiving", { title: "The delivery that didn't match", blurb: "Check it in before it goes on the shelf.", cust: SUPV,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A delivery arrives mid-afternoon." },
        { who: "staff", face: "stressed", say: "(carries the boxes straight to the back room)" },
        { who: "cust", face: "stressed", say: "Two days later: where are the 10 cake boxes on the order?" },
        { who: "staff", face: "surprised", say: "Um… I didn't check." },
        { note: "😬 The supplier is much harder to chase after two days." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same delivery. This time with checks." },
        { who: "staff", face: "smile", say: "Sam, a delivery's arrived. I'll check it against the packing slip." },
        { who: "staff", face: "surprised", fx: "🔍", say: "The slip says 10 cake boxes but I can only count 8." },
        { who: "cust", face: "smile", say: "Great catch. Set them aside and I'll contact the supplier today." },
        { who: "staff", face: "bigsmile", say: "Done. I'll scan and price the rest." },
        { note: "😍 A small shortage found on day one and fixed quickly." }
      ] }
    ],
    tips: ["Tell your supervisor, then check against the slip.", "Short or damaged? Set it aside and report it.", "Older stock to the front."] });

  add("eod", { title: "\"All done!\" (or is it?)", blurb: "Run the checklist before you say you're finished.", cust: SUPV,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "It's nearly closing." },
        { who: "staff", face: "bored", say: "All done, Sam!" },
        { who: "cust", face: "surprised", say: "The counters are sticky and the cardboard's still on the floor…" },
        { who: "staff", face: "stressed", say: "Oh. I thought it was OK." },
        { note: "😕 Saying \"done\" without checking means Sam does the work again." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same close. This time with the checklist." },
        { who: "staff", face: "smile", fx: "✅", say: "Swept three areas, counters wiped, iPad screens done, cardboard flattened and bins out." },
        { who: "cust", face: "bigsmile", say: "That looks fantastic. Thank you!" },
        { who: "staff", face: "bigsmile", say: "All yours for the closing jobs, Sam." },
        { note: "😍 Everything checked, nothing missed." }
      ] }
    ],
    tips: ["Sweep, spray, wipe, bins.", "Glass cleaner for iPads.", "Flatten and cut down cardboard before it goes out."] });
})();

/* ---------------- SHIFT SUPERVISOR level: new modules + changes ---------------- */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function add(id, sc) { var m = M(id); if (!m) return; (m.scenes = m.scenes || []).push(sc); }
  var MGR = { name: "Manager", skin: "#d9a577", hair: "#2b2b2b", shirt: "#0f766e" };
  var RAP = { name: "Retail Assistant", skin: "#e0b48a", hair: "#3a2a1f", shirt: "#1e6fd9" };
  var CUST = { name: "Customer", skin: "#f1c8a0", hair: "#7a4a21", shirt: "#10b981" };

  /* ---- Refunds becomes "Approving Refunds, Bonds and Custom Sales" ---- */
  var rf = M("refunds");
  if (rf) {
    rf.title = "Approving Refunds, Bonds and Custom Sales";
    rf.blurb = "Your job as approver: when to say yes, when to check, and how to process it correctly.";
    rf.lessons.push({ title: "Your job as the approver", body: `
      <h4>What you approve</h4>
      <p>As a Shift Supervisor you are the person who says yes (or "let me check") to <strong>refunds, exchanges, bonds and custom sales</strong>. Retail Assistants start these but never approve them.</p>
      <h4>Before you say yes</h4>
      <ul>
        <li>Is there a <strong>receipt</strong>? Is it within <strong>7 days</strong>, unused and in the original packaging?</li>
        <li>Is it a product we can't take back? Perishables, gift cards, sale items and inflated balloons are not returnable.</li>
        <li>Edible with a broken seal? <strong>Check with the manager first.</strong> They have the final say.</li>
        <li>Online order? It's refunded <strong>online through Shopify</strong>, never on the in-store register.</li>
      </ul>
      <h4>Bonds and custom sales</h4>
      <ul>
        <li>🎪 Hire items need a <strong>$100 bond</strong>. Refund it only once the items are returned and checked.</li>
        <li>🏷️ Custom sales (items without a barcode) need your approval and the correct price. Check the price, and add the note.</li>
      </ul>
      <h4>If it's outside policy</h4>
      <p>Be kind and clear about what you <em>can</em> do, offer an alternative where you can, and <strong>escalate to the manager</strong>. Never make up an exception to keep a customer happy.</p>
      <div class="tip">Always print two receipts for a refund and have the customer sign the store copy.</div>` });
    rf.quiz.push(
      { q: "A Retail Assistant brings you a return on an opened icing with a broken seal. What do you do?", o: ["Check with the manager first. They have the final say", "Approve it. The customer is polite", "Refuse without discussion", "Put it back on the shelf"], a: 0, w: "Edible products with a broken seal are the manager's call." },
      { q: "A customer returns a non-sale item after 10 days. The policy says 7 days. What's your move?", o: ["Explain the policy kindly and check with the manager if you think there's a reason to bend it", "Approve it to avoid a fuss", "Say no and walk away", "Ask a teammate to approve it"], a: 0, w: "Stay kind, stay within policy, and escalate any exception to the manager." },
      { q: "Where do you refund an online order?", o: ["Online through Shopify", "On the in-store register", "In cash from the till", "It can't be refunded"], a: 0, w: "Online orders are refunded online, never through the in-store register." }
    );
  }

  /* ---- Special orders: keep vinyl and special orders on time ---- */
  var sp = M("special");
  if (sp) {
    sp.title = "Special Orders: Vinyl, Garlands, Acrylic, Hire and Delivery";
    sp.blurb = "The extra order types that need extra care, and keeping them on time.";
    sp.lessons.push({ title: "Running special orders on time", body: `
      <h4>Check the orders every shift</h4>
      <p>At the start of the shift look at <strong>today's and this week's</strong> vinyl, garland, acrylic, hire and delivery orders. Note what's due and when.</p>
      <h4>Work back from the due time</h4>
      <ul>
        <li>Vinyl usually needs <strong>24 hours' notice</strong>. Check the vinyl colour is in stock.</li>
        <li>Decide who is doing each order and by when. Tell them.</li>
      </ul>
      <h4>Check the order form</h4>
      <p>Vinyl forms need: <strong>customer's name, exact text, balloon type, quantity, vinyl colour and font</strong>. A missing detail means a remake, so check before the job starts.</p>
      <h4>Flag problems early</h4>
      <ul>
        <li>Colour out of stock, or you can't make the time? Tell the <strong>manager and the customer early</strong>, with an option.</li>
        <li>No vinyl on 30cm latex. Say so at the order, not at pickup.</li>
      </ul>
      <h4>Finish and set aside</h4>
      <p>Ready orders are set aside in the back staff area, <strong>clearly marked and with the order form</strong>.</p>` });
    sp.quiz.push(
      { q: "A vinyl order is due tomorrow at 10am. When do you check it?", o: ["At the start of today's shift, so there's time to fix any problem", "Tomorrow at 9:45", "When the customer rings", "After the customer arrives"], a: 0, w: "Check ahead and work back from the due time." },
      { q: "The vinyl colour a customer ordered is out of stock. What do you do?", o: ["Tell the manager and the customer early and offer an option", "Use any colour and hope", "Say nothing until pickup", "Cancel the order"], a: 0, w: "Flag problems early, with a solution." },
      { q: "Which of these must be on a vinyl order form?", o: ["Name, exact text, balloon type, quantity, colour and font", "Only the customer's name", "Just the price", "Only the text"], a: 0, w: "A complete form avoids remakes." }
    );
  }

  C.modules.push(
  /* ------------------------------------------------------------ open & close */
  {
    id: "sup_openclose", icon: "🔑", title: "Opening and Closing the Store",
    blurb: "Everything you do before the doors open and after the last customer leaves.",
    lessons: [
      { title: "Opening the store", body: `
        <h4>Before the doors open</h4>
        <ol>
          <li>🔓 <strong>Disable the alarm.</strong></li>
          <li>🖥️ <strong>Turn on the POS tills.</strong></li>
          <li>💡 Turn on the lights and the <strong>fridge light</strong>.</li>
          <li>🎵 Put the music on.</li>
          <li>🪧 Put the signs out.</li>
        </ol>
        <h4>Check what's on today</h4>
        <ul>
          <li>Check <strong>orders for today and the coming week</strong>: balloon orders, store pickups and special orders.</li>
          <li>Note all pickup times. Start inflating <strong>90 minutes</strong> before each one.</li>
        </ul>
        <h4>Brief the team</h4>
        <p>Tell them what's on, who's doing what and the first job. See the <strong>Leading a Shift</strong> module for the huddle.</p>` },
      { title: "Closing: helium and the shop", body: `
        <h4>⚠️ The helium machine</h4>
        <ol>
          <li>Close the <strong>tank's main valve completely</strong>.</li>
          <li>Then power down the machine.</li>
          <li><strong>Never purge the line.</strong></li>
          <li>Wipe and sanitise the machine.</li>
          <li>Refill the Hi-Float.</li>
        </ol>
        <h4>The shop</h4>
        <ul>
          <li>Bins out. Flatten and cut down cardboard.</li>
          <li>Bring in the sign.</li>
          <li>Turn off the air conditioners, main lights, freezer light and the <strong>neon "Open" sign</strong>.</li>
        </ul>` },
      { title: "Closing: tills, devices and lock-up", body: `
        <h4>Tills and tech</h4>
        <ul>
          <li>Count and close the till. See <strong>Cashing Up</strong>.</li>
          <li>Plug in <strong>both iPads and both barcode scanners</strong> to charge.</li>
          <li>Turn off the <strong>cake section desktop</strong> and the <strong>card reader screens</strong>.</li>
          <li>Close all open app tabs on the iPads.</li>
        </ul>
        <h4>Lock up</h4>
        <ol>
          <li>Walk the whole shop one last time: lights, helium, back door, nothing left plugged in that shouldn't be.</li>
          <li>Make sure the team's done and everyone's out.</li>
          <li><strong>Lock up and set the alarm.</strong></li>
        </ol>
        <div class="warn">Anything unusual (a broken window, something missing, an injury)? Don't leave it. Contact the manager first.</div>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "What's the first thing you do when opening?", o: ["Disable the alarm", "Turn on the neon sign", "Start inflating", "Open the doors"], a: 0, w: "You start by disabling the alarm, then tills, lights, music and signs." },
      { q: "What's the right order for shutting down the helium?", o: ["Close the tank's main valve, then power down the machine", "Power down the machine, then close the valve", "Purge the line, then power down", "Leave it on"], a: 0, w: "Close the tank's main valve completely first. And never purge the line." },
      { q: "Should you purge the helium line at closing?", o: ["Never", "Always", "Only on weekends", "Only if the machine is warm"], a: 0, w: "Never purge the line." },
      { q: "A balloon order is due at 11:00. When do you start inflating?", o: ["9:30", "10:45", "10:55", "11:00"], a: 0, w: "Start 90 minutes before pickup." },
      { q: "What gets plugged in to charge at closing?", o: ["Both iPads and both barcode scanners", "Only the iPads", "Only the scanners", "The card readers"], a: 0, w: "Plug in both iPads and both barcode scanners." }
    ]
  },

  /* ------------------------------------------------------------ cashing up */
  {
    id: "sup_cashup", icon: "💵", title: "Cashing Up",
    blurb: "Count and close the till, and what to do when it doesn't add up.",
    lessons: [
      { title: "Counting and closing the till", body: `
        <h4>Why we cash up</h4>
        <p>Every sale goes through the POS, so the cash in the drawer should match what the POS says it should be. Cashing up proves it.</p>
        <h4>Steps</h4>
        <ol>
          <li>Finish serving customers and make sure nothing's mid-sale.</li>
          <li>Close the till shift in the POS and note the <strong>expected cash</strong>.</li>
          <li>Count the cash in the drawer, by note and coin type.</li>
          <li>Compare your count to the expected cash.</li>
          <li>Set aside the float. Your manager will show you the float amount and where the float and takings are kept. These are deliberately not written here.</li>
        </ol>
        <div class="tip">Count slowly and once through without distractions. A rushed count is the usual cause of an "error".</div>` },
      { title: "When it doesn't add up", body: `
        <h4>1. Recount first</h4>
        <p>Most differences are a counting slip. Recount carefully.</p>
        <h4>2. Look for the usual suspects</h4>
        <ul>
          <li>A refund or exchange today.</li>
          <li>A split payment or a custom sale.</li>
          <li>Paid on the wrong payment type (card vs cash).</li>
        </ul>
        <h4>3. Never "fix" it yourself</h4>
        <ul>
          <li>Don't top up from your own money or take extra out.</li>
          <li>Don't change the POS numbers to make them match.</li>
        </ul>
        <h4>4. Report it</h4>
        <p>Tell the manager or owner: <strong>how much, over or short, which shift, and what you checked.</strong> Be upfront and quick. It's about fixing it, not blame. You don't do the banking. Your manager will show you where takings are left.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "The till is $20 short after a recount. What do you do?", o: ["Report it to the manager or owner with the details", "Put $20 in from your wallet", "Change the POS numbers to match", "Say nothing"], a: 0, w: "Never fix a difference yourself. Report it." },
      { q: "What should the cash in the drawer match?", o: ["The expected cash from the POS", "Yesterday's total", "What the customer says they paid", "Whatever's easiest"], a: 0, w: "The count should match the POS expected cash." },
      { q: "What's the first thing to do when the till doesn't add up?", o: ["Recount carefully", "Report a theft", "Close up anyway", "Ask the customers"], a: 0, w: "Most differences are a counting slip. Recount first." },
      { q: "Which of these might explain a difference?", o: ["A refund or split payment earlier in the day", "The weather", "The time on the clock", "The music playlist"], a: 0, w: "Check refunds, split payments, custom sales and wrong payment types." },
      { q: "What should you tell the manager about a till difference?", o: ["How much, over or short, which shift and what you checked", "Only that something is wrong", "Nothing until the next day", "Who you think took it"], a: 0, w: "Give the facts, not guesses." }
    ]
  },

  /* ------------------------------------------------------------ online orders */
  {
    id: "sup_online", icon: "💻", title: "Online and Click & Collect Orders",
    blurb: "Keep aside shipping orders, prepare store pickups and update Shopify correctly.",
    lessons: [
      { title: "Click & Collect (store pickup)", body: `
        <h4>Preparing the order</h4>
        <ol>
          <li>Open Shopify when the shop is quiet. <strong>Store Pickup orders come first.</strong></li>
          <li>Print the order sheet, gather the products and scan them in the packing app to check accuracy.</li>
          <li>Put the packed order on the <strong>back shelf</strong>.</li>
        </ol>
        <h4>Updating the status</h4>
        <div class="warn"><strong>Balloon orders:</strong> <em>Mark as On Hold</em> and write <strong>"kept aside"</strong> in the order notes.<br><strong>Non-balloon orders:</strong> click <em>Mark as Ready to Pick Up</em>.<br>When the customer collects, mark it as <em>Picked Up / Fulfilled</em>.</div>
        <h4>At collection</h4>
        <ul>
          <li>Ask for the name or order number and check it against the order.</li>
          <li>Hand over the correct order, then thank them.</li>
        </ul>` },
      { title: "Shipping orders you set aside", body: `
        <h4>Your part of the job</h4>
        <p>Supervisors prepare shipping orders. The <strong>Online Orders Assistant</strong> ships them the next day.</p>
        <ol>
          <li>Print the packing list and gather the products.</li>
          <li>Stage them at the back for the Online Orders Assistant.</li>
        </ol>
        <div class="warn">When a shipping order is ready, <strong>mark it as In Progress</strong>. <strong>Don't mark it as fulfilled.</strong> That's done when it's actually shipped.</div>
        <h4>Out of stock?</h4>
        <p>Gather what you can and <strong>highlight the missing item on the packing list</strong> so the Online Orders Assistant can contact the customer.</p>
        <h4>Quiet time = online time</h4>
        <p>Check the online orders whenever the floor is quiet, so nothing sits waiting.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "A store pickup order has non-balloon products. What do you click?", o: ["Mark as Ready to Pick Up", "Mark as Fulfilled", "Delete the order", "Nothing"], a: 0, w: "Non-balloon orders are marked Ready to Pick Up, then Picked Up when collected." },
      { q: "A shipping order is ready. What do you do with the status?", o: ["Mark it as In Progress", "Mark it as Fulfilled", "Mark it as On Hold", "Mark it as Ready to Pick Up"], a: 0, w: "Mark it In Progress. It isn't fulfilled until it's shipped." },
      { q: "One item on a shipping order is out of stock. What do you do?", o: ["Gather what you can and highlight the missing item on the packing list", "Send it anyway", "Swap for a different item", "Throw out the packing list"], a: 0, w: "Highlighting it lets the Online Orders Assistant contact the customer." },
      { q: "Which online orders do you do first in quiet time?", o: ["Store Pickup orders", "Shipping orders", "The oldest", "The smallest"], a: 0, w: "Store Pickup orders come first." },
      { q: "A customer arrives to collect an order. What do you do?", o: ["Check the name or order number, then hand over the correct order", "Hand over the first one on the shelf", "Ask them to come back later", "Let them look for it"], a: 0, w: "Always match the order before you hand it over." }
    ]
  },

  /* ------------------------------------------------------------ email */
  {
    id: "sup_email", icon: "✉️", title: "Email Enquiries",
    blurb: "Reply the Party Mix way: quickly, clearly and without over-promising.",
    lessons: [
      { title: "Replying the Party Mix way", body: `
        <h4>⏱️ Be quick</h4>
        <p>A fast reply wins the sale. Reply <strong>within 24 hours</strong>. Reply to every enquiry, even if the full answer takes a little longer.</p>
        <h4>✍️ A simple structure</h4>
        <ol>
          <li><strong>Greet them by name:</strong> "Hi Sarah, thanks for getting in touch!"</li>
          <li><strong>Answer their question first.</strong></li>
          <li><strong>Give the next step:</strong> "You can order online or pop in any time."</li>
          <li><strong>Sign off warmly</strong> with your name and Party Mix.</li>
        </ol>
        <h4>🎤 Same voice as the shop</h4>
        <p>Warm and professional, just like in store: "You're very welcome", "Let me check that for you". Avoid slang.</p>
        <div class="tip">Read it back once before you send. Check the name, the dates and the prices.</div>` },
      { title: "What you can and can't promise", body: `
        <h4>Check before you promise</h4>
        <ul>
          <li>Stock: look it up in Shopify.</li>
          <li>Timing: vinyl needs about 24 hours' notice, and balloons are inflated for set pickup times.</li>
          <li>Prices: quote the right price, and the policy.</li>
        </ul>
        <h4>Stick to policy</h4>
        <p>Returns are within 7 days. Perishables, gift cards, sale items and inflated balloons can't be returned (damaged balloons are replaced or refunded). Don't make exceptions in an email.</p>
        <h4>Hand it up when it's not yours to decide</h4>
        <ul>
          <li>Custom quotes or big orders: check with the manager.</li>
          <li>Complaints you can't settle: tell the manager.</li>
          <li>Online refunds: processed through Shopify.</li>
        </ul>
        <p>You can say: "Let me check with our manager and come back to you by [time]." Then do it.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "Which is the best way to begin an email reply?", o: ["\"Hi Sarah, thanks for getting in touch!\"", "\"Yeah.\"", "No greeting. Just the answer", "\"Hey guys\""], a: 0, w: "A warm greeting by name sets the tone." },
      { q: "What should an email reply contain?", o: ["A greeting, the answer, the next step and a sign-off", "Only the price", "A long story", "A list of everything in the shop"], a: 0, w: "Greet, answer, next step, sign off." }
    ]
  },

  /* ------------------------------------------------------------ line up */
  {
    id: "sup_lineup", icon: "📅", title: "Lining Up Orders for the Week and Next Day",
    blurb: "Plan the week, stage tomorrow's orders and make sure nothing is late.",
    lessons: [
      { title: "Look ahead", body: `
        <h4>Every morning</h4>
        <ul>
          <li>Check the <strong>orders for today and the coming week</strong>.</li>
          <li>Note pickup times, special orders and hire items.</li>
        </ul>
        <h4>Every afternoon</h4>
        <ul>
          <li>Finish today's orders.</li>
          <li>Line up and prep <strong>tomorrow's</strong> orders.</li>
        </ul>
        <h4>Check stock early</h4>
        <p>For each order, are the balloon colours, vinyl colours and hire items actually there? Finding a shortage the day before is a problem. Finding it two days before is a plan.</p>
        <div class="tip">Earliest pickups are 9:15 am on weekdays and 9:00 am on Saturdays. Put those first on the hook so they're the first orders you start.</div>` },
      { title: "Line up for tomorrow", body: `
        <h4>The staging hooks</h4>
        <ol>
          <li>Pull tomorrow's order sheets.</li>
          <li><strong>Clip them on the staging hooks in pickup-time order, earliest at the front.</strong></li>
          <li>Put the uninflated balloons with each order.</li>
        </ol>
        <h4>Inflating plan</h4>
        <ul>
          <li>Start each order <strong>90 minutes before pickup</strong>.</li>
          <li>On a busy day you can <strong>pre-inflate foils only</strong> the night before. They hold gas much longer than latex.</li>
          <li>Decide who inflates what, and tell them.</li>
        </ul>
        <h4>Hire items</h4>
        <p>Set aside hire items in the back staff area, clearly marked with their order form.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "When should you check you have the right stock for an order?", o: ["As early as possible, not the morning of", "Only at pickup", "After inflating", "Never"], a: 0, w: "Early checks mean time to fix a shortage." }
    ]
  },

  /* ------------------------------------------------------------ lead */
  {
    id: "sup_lead", icon: "🎯", title: "Leading a Shift and Training New Staff",
    blurb: "Keep the floor running smoothly, and help new team members learn on the job.",
    lessons: [
      { title: "Running the floor", body: `
        <h4>The 30-second huddle</h4>
        <p>At the start of the shift tell the team: <strong>what's on today</strong> (orders and pickup times), <strong>who's where</strong> and the <strong>first job</strong>.</p>
        <h4>Priorities, in order</h4>
        <ol>
          <li>😊 <strong>Customers</strong> first.</li>
          <li>⏰ <strong>Timed orders</strong> (balloons, pickups).</li>
          <li>📦 <strong>Stock, tidying and cleaning.</strong></li>
        </ol>
        <h4>Keep service fast</h4>
        <ul>
          <li>Spread the team out: someone on the till, someone on the floor, someone on balloons.</li>
          <li>Queue forming? Call another set of hands to the till.</li>
          <li>Watch the clock for the 90-minute inflating rule.</li>
        </ul>
        <h4>Be the example</h4>
        <p>Phone away, eyes up, standards high. The team copies what you do.</p>` },
      { title: "Training new team members on shift", body: `
        <h4>The three steps</h4>
        <ol>
          <li><strong>Watch me:</strong> do the task while they watch. Explain why.</li>
          <li><strong>Do it with me:</strong> they do it with you beside them.</li>
          <li><strong>You do it:</strong> they do it alone while you check in.</li>
        </ol>
        <h4>Link it to the modules</h4>
        <ul>
          <li>Ask what module they're up to and what they've passed.</li>
          <li>Don't leave them alone on tills or order forms until they've done the module.</li>
        </ul>
        <h4>Feedback</h4>
        <ul>
          <li>Praise in front of others. Correct in private.</li>
          <li>Be specific: "Great greeting. Next time, offer a balloon weight too."</li>
        </ul>
        <div class="tip">You were new once. Patience and a friendly face are the best training tools.</div>` },
      { title: "Handover and the team chat", body: `
        <h4>Hand over well</h4>
        <ul>
          <li>Tell the next supervisor: orders in progress, stock shortages, anything unusual.</li>
          <li>Leave the shop ready: staged orders, tidy floor.</li>
        </ul>
        <h4>Team chat updates</h4>
        <ul>
          <li>Keep updates short and clear.</li>
          <li>Post cover requests and changes so nobody is surprised.</li>
          <li>Anything serious goes to the manager directly, not just the chat.</li>
        </ul>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "What are your priorities on shift, in order?", o: ["Customers, timed orders, then stock and cleaning", "Cleaning, stock, customers", "Timed orders, cleaning, customers", "Whatever is easiest"], a: 0, w: "Customers first, then timed orders, then everything else." },
      { q: "What are the three steps of on-shift training?", o: ["Watch me, do it with me, you do it", "Read, quiz, test", "You do it, I'll watch, we'll stop", "Shadow, leave, return"], a: 0, w: "Watch me, do it with me, you do it." },
      { q: "A team member makes a mistake with a customer. How do you give feedback?", o: ["Correct it privately and be specific", "Tell them in front of everyone", "Don't mention it", "Complain in the team chat"], a: 0, w: "Praise in public, correct in private." },
      { q: "A queue is forming at the till. What do you do?", o: ["Call another team member to help on the till", "Keep doing your own job", "Ask the customers to wait", "Close the till"], a: 0, w: "Keep service fast by moving hands where they're needed." },
    ]
  },

  /* ------------------------------------------------------------ escalate */
  {
    id: "sup_escalate", icon: "📣", title: "Escalating to the Manager",
    blurb: "What to flag, how to flag it and how to avoid promising what you can't deliver.",
    lessons: [
      { title: "What goes to the manager", body: `
        <h4>Always flag these</h4>
        <ul>
          <li>🗓️ <strong>Availability conflicts:</strong> a shift that can't be covered or a roster gap.</li>
          <li>📦 <strong>Stock issues:</strong> out of stock for a booked order, a big shortage, a supplier mistake or damaged goods.</li>
          <li>🚨 <strong>Incidents:</strong> an injury, a safety problem, a theft or an unsafe customer.</li>
          <li>💵 <strong>Till differences.</strong></li>
          <li>🔄 <strong>Refunds, bonds and custom sales</strong> outside policy.</li>
          <li>😤 <strong>Complaints</strong> you can't settle.</li>
        </ul>
        <div class="tip">When in doubt, ask. A quick question is always better than a big problem.</div>` },
      { title: "How to escalate well", body: `
        <h4>Pick the right channel</h4>
        <ul>
          <li><strong>Urgent or safety:</strong> call straight away.</li>
          <li><strong>Not urgent:</strong> message the manager. Message the team group chat, or message Hursh directly. Call if it's urgent.</li>
        </ul>
        <h4>Say it in four lines</h4>
        <ol>
          <li><strong>What happened.</strong></li>
          <li><strong>When and who was involved.</strong></li>
          <li><strong>What you've already done.</strong></li>
          <li><strong>What you need from them.</strong></li>
        </ol>
        <h4>Don't promise the customer</h4>
        <p>Say: "Let me check with our manager and come back to you by [time]." Don't promise a refund, an exception or a delivery you can't guarantee.</p>
        <h4>Follow up</h4>
        <p>Close the loop with the customer and write down what was decided.</p>` }
    ],
    skills: [],
    videos: [],
    quiz: [
      { q: "Someone is injured in the shop. How do you contact the manager?", o: ["Call straight away", "Send a message tomorrow", "Post in the team chat only", "Wait until the next shift"], a: 0, w: "Urgent and safety issues are phone calls." },
      { q: "What should an escalation message include?", o: ["What happened, when and who, what you've done and what you need", "Just \"problem at the shop\"", "Your opinion of the customer", "A long story"], a: 0, w: "Four short lines give the manager what they need to decide." },
      { q: "Which of these is an escalation?", o: ["A booked order can't be filled because stock is out", "A customer says thank you", "A routine sale", "A tidy shelf"], a: 0, w: "Stock issues affecting orders go to the manager." },
      { q: "What do you tell a customer while you wait for the manager's answer?", o: ["\"Let me check with our manager and come back to you by a set time\"", "\"It'll definitely be fine\"", "\"I can't help you\"", "Nothing"], a: 0, w: "Set expectations without promising what you can't deliver." }
    ]
  }
  );

  /* ---- scenes ---- */
  add("sup_openclose", { title: "Closing in a rush", blurb: "The helium order that matters.", cust: RAP,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "5:35 pm. The Shift Supervisor is rushing." },
        { who: "staff", face: "stressed", say: "Just purge the line quickly and flick the machine off." },
        { who: "cust", face: "surprised", say: "Um, aren't we meant to close the valve first?" },
        { who: "staff", face: "stressed", say: "No time, we'll do it tomorrow." },
        { note: "😬 Purging the line and leaving the valve open is unsafe and wasteful." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same close, with the checklist." },
        { who: "staff", face: "smile", say: "Close the tank's main valve completely first, then power down the machine." },
        { who: "cust", face: "smile", say: "And we never purge the line, right?" },
        { who: "staff", face: "bigsmile", say: "Exactly. Then wipe it down, refill the Hi-Float, and I'll count the till." },
        { note: "😍 Safe, tidy and ready for tomorrow." }
      ] }
    ],
    tips: ["Valve first, then power down.", "Never purge the line.", "Use the closing checklist every night."] });

  add("sup_cashup", { title: "The till is $20 short", blurb: "Stay calm, check, then report.", cust: MGR,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "End of the day. The count is $20 short." },
        { who: "staff", face: "stressed", say: "I'll just put $20 in from my wallet. Nobody needs to know." },
        { who: "cust", face: "surprised", say: "(next day) Why did the till show an extra $20?" },
        { note: "😬 Now the books are wrong and the real cause is never found." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same $20 short." },
        { who: "staff", face: "smile", say: "Let me recount. Still $20 short. I'll check refunds and split payments." },
        { who: "staff", face: "smile", fx: "📞", say: "Hi, the till is $20 short. I recounted and checked today's refunds and nothing explains it." },
        { who: "cust", face: "relieved", say: "Thanks for telling me straight away. I'll look into it." },
        { note: "😊 Reported quickly with the facts. No blame, just a fix." }
      ] }
    ],
    tips: ["Recount first.", "Never top up or change the numbers.", "Report how much, which shift and what you checked."] });

  add("sup_online", { title: "Click & Collect handover", blurb: "Match it before you hand it over.", cust: CUST,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer arrives to collect an online order." },
        { who: "cust", face: "smile", say: "Hi, I'm here to collect my order." },
        { who: "staff", face: "bored", say: "(hands over the first bag on the shelf)" },
        { who: "cust", face: "surprised", say: "Um, this isn't mine." },
        { note: "😬 Wrong order and a privacy slip. Not good." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same collection." },
        { who: "staff", face: "bigsmile", say: "Hi there! What's the name or order number?" },
        { who: "cust", face: "smile", say: "Priya, order 4412." },
        { who: "staff", face: "smile", fx: "✅", say: "Here you go. Everything's checked and ready. Enjoy the party!" },
        { note: "😍 Right order, right person, marked Picked Up." }
      ] }
    ],
    tips: ["Ask for the name or order number.", "Balloons: On Hold with \"kept aside\", then Picked Up when collected.", "Non-balloon: Ready to Pick Up, then Picked Up."] });

  add("sup_email", { title: "A same-day enquiry by email", blurb: "Clear, warm and not over-promising.", cust: { name: "Customer email", skin: "#f3d2b3", hair: "#4a3a2a", shirt: "#8b5cf6" },
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "Email: \"Hi, can you do a vinyl name on a foil balloon for tomorrow at 10?\"" },
        { who: "staff", face: "bored", say: "Reply: \"Yeah no worries just come in.\"" },
        { who: "cust", face: "stressed", say: "Next day: \"Nobody told me it needed 24 hours' notice!\"" },
        { note: "😬 A vague reply and a broken promise." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same email." },
        { who: "staff", face: "smile", say: "Reply: \"Hi Alicia, thanks for getting in touch! Vinyl usually needs 24 hours' notice.\"" },
        { who: "staff", face: "smile", say: "\"Let me check with our manager whether we can do tomorrow at 10 and I'll email you by 3 pm.\"" },
        { who: "cust", face: "bigsmile", say: "\"Thank you so much!\"" },
        { note: "😍 Warm, honest and a clear next step." }
      ] }
    ],
    tips: ["Greet, answer, next step, sign off.", "Check stock and timing before promising.", "Hand up what isn't yours to decide."] });

  add("sup_lineup", { title: "Tomorrow's orders, in the right order", blurb: "A staging hook is a time machine.", cust: RAP,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "Closing time. The order sheets are in a pile." },
        { who: "staff", face: "stressed", say: "I'll sort them in the morning." },
        { who: "cust", face: "stressed", say: "(next morning) It's 8:30. Which order is due at 9:15?" },
        { note: "😬 Late balloons for the 9:15 pickup." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same closing time." },
        { who: "staff", face: "smile", say: "Clipping tomorrow's sheets on the hooks, earliest pickup at the front." },
        { who: "cust", face: "smile", say: "Great. The 9:15 is first on the hook, so I'll start it the moment I'm in." },
        { who: "staff", face: "bigsmile", fx: "⏰", say: "And I'll pre-inflate the foils tonight since it's a busy day." },
        { note: "😍 Everything staged. Nothing left to chance." }
      ] }
    ],
    tips: ["Earliest pickup at the front.", "Start 90 minutes before pickup.", "Foils only for pre-inflating."] });

  add("sup_lead", { title: "Training on the till", blurb: "Watch me, do it with me, you do it.", cust: RAP,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A new team member is learning the till." },
        { who: "staff", face: "stressed", say: "(takes over and does it all quickly) Just watch." },
        { who: "cust", face: "stressed", say: "Sorry, I didn't catch that. Could you show me again?" },
        { note: "😕 They watched but didn't learn." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same new team member." },
        { who: "staff", face: "smile", say: "Step one: watch me. I'll explain each step." },
        { who: "staff", face: "smile", say: "Step two: you do it with me. I'm right here." },
        { who: "cust", face: "bigsmile", say: "I think I've got it!" },
        { who: "staff", face: "bigsmile", fx: "👏", say: "Step three: you do the next one on your own. Great job." },
        { note: "😍 Confidence built in three steps." }
      ] }
    ],
    tips: ["Watch me, do it with me, you do it.", "Praise in public, correct in private.", "Link training to the modules."] });

  add("sup_escalate", { title: "\"Can you just give me a refund?\"", blurb: "Don't promise. Check with the manager.", cust: CUST,
    parts: [
      { label: "The wrong way", mood: "bad", beats: [
        { note: "A customer wants a refund well outside the policy." },
        { who: "cust", face: "upset", say: "I want my money back for this. It's been three weeks." },
        { who: "staff", face: "stressed", say: "Okay okay, I'll refund it. Just don't make a fuss." },
        { note: "😬 A promise outside policy. The manager is now a bystander." }
      ] },
      { label: "The Party Mix way", mood: "good", beats: [
        { note: "Same request." },
        { who: "staff", face: "smile", say: "I'm sorry for the trouble. Let me check with our manager and come back to you in a few minutes." },
        { who: "staff", face: "smile", fx: "📞", say: "A customer wants a refund after three weeks. Receipt is here, item unused. What do you suggest?" },
        { who: "cust", face: "relieved", say: "Thank you for taking it seriously." },
        { note: "😊 Calm, honest and the decision is the right person's." }
      ] }
    ],
    tips: ["Never promise outside policy.", "Say \"Let me check with our manager\".", "Four lines: what, when, done, need."] });
})();

/* ---------------- Added from manager answers: safety, first aid, respect, phone, scams, food ---------------- */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  var STAFF = { name: "Team member", skin: "#e0b48a", hair: "#3a2a1f", shirt: "#1e6fd9" };
  function scene(title, blurb, cust, bad, good, tips) {
    return { title: title, blurb: blurb, cust: cust, tips: tips, parts: [
      { label: "The wrong way", mood: "bad", beats: bad },
      { label: "The Party Mix way", mood: "good", beats: good } ] };
  }
  function who(w, face, say, fx) { var b = { who: w, face: face, say: say }; if (fx) b.fx = fx; return b; }
  function note(t) { return { note: t }; }

  /* ---- POS: attention to detail ---- */
  var pos = M("pos");
  pos.lessons.unshift({ title: "Attention to detail: scan everything, check everything", body: `
      <div class="warn">🚨 <strong>This is one of the most important habits you will learn.</strong> Missed items have happened. An item that isn't scanned is an item given away.</div>
      <h4>For every single item</h4>
      <ol>
        <li><strong>Scan it.</strong> One item at a time.</li>
        <li><strong>Look at the screen.</strong> Did the <strong>right product</strong> come up?</li>
        <li><strong>Check the price.</strong> Is it what the shelf or label says? If not, stop and ask.</li>
        <li><strong>Move it to the "done" side</strong> so nothing gets scanned twice or skipped.</li>
      </ol>
      <h4>Before you take payment</h4>
      <ul>
        <li>Count the items on the counter against the items on the screen.</li>
        <li>Check under and behind larger items, bags and small add-ons.</li>
        <li>Ask: "Is that everything for you today?"</li>
      </ul>
      <div class="tip">Never rush a sale because there's a queue. A few extra seconds beats a missed item or a wrong price.</div>` });
  pos.quiz.push(
    { q: "You scan an item and a different product appears on screen. What do you do?", o: ["Stop, fix it so the right product and price show, and ask if unsure", "Keep going if the price is close", "Charge it and tell someone tomorrow", "Skip that item"], a: 0, w: "Always check the right product and price came up." },
    { q: "What should you do just before taking payment?", o: ["Check the items on the counter against the items on the screen", "Close the sale as fast as possible", "Put the items in the bag without looking", "Ask the customer to count for you"], a: 0, w: "A last check catches anything you missed." });

  C.modules.push(
  {
    id: "ob_safety", icon: "🚨", title: "Emergencies and Safety",
    blurb: "Fire, theft, shoplifting and working safely. Your safety comes first.",
    lessons: [
      { title: "Fire and evacuation", body: `
        <div class="warn">Life first. Never stay behind for stock, money or your bag.</div>
        <ol>
          <li>Raise the alarm and tell your Shift Supervisor.</li>
          <li>Help customers out calmly through the <strong>front entrance or back entrance</strong>, whichever is safe.</li>
          <li>Call <strong>000</strong> once you're safe.</li>
          <li>Don't go back inside until you're told it's safe.</li>
        </ol>
        <p>Only use a fire extinguisher on a very small fire, if you know how and have a clear way out.</p>
        <div class="tip">On your first shift, ask your Shift Supervisor to show you the fire extinguisher and the outside meeting spot.</div>` },
      { title: "Theft or robbery", body: `
        <h4>If someone threatens you or demands money</h4>
        <ul>
          <li>🧍 Stay calm. <strong>Don't chase, confront or block</strong> anyone.</li>
          <li>💵 Hand over the money if threatened. Money can be replaced. You can't.</li>
          <li>📞 Once safe, <strong>call 000</strong>.</li>
          <li>Then tell your manager and Hursh.</li>
        </ul>` },
      { title: "Shoplifting", body: `
        <div class="warn"><strong>Do not approach or engage</strong> someone you think is shoplifting.</div>
        <ol>
          <li>Stay safe and carry on calmly.</li>
          <li>Note the <strong>date and time</strong>, and what you saw.</li>
          <li>Report it to <strong>Hursh</strong>, who will check the cameras.</li>
        </ol>
        <p>Never accuse a customer or ask to search a bag or pram.</p>` },
      { title: "Helium and working safely", body: `
        <ul>
          <li>🎈 <strong>Never inhale helium</strong>, from a balloon or a cylinder. It can make you collapse and can kill.</li>
          <li>Keep cylinders <strong>upright and secured</strong>. A falling cylinder can cause serious injury.</li>
          <li>Close the valve when you're finished.</li>
          <li>📦 Lift with your legs, and get help with anything heavy.</li>
          <li>Wipe up spills and keep walkways clear.</li>
        </ul>
        <div class="tip">See a hazard? Fix it if it's safe to, then tell your Shift Supervisor.</div>` }
    ],
    quiz: [
      { q: "Someone threatens you and demands money. What do you do?", o: ["Stay safe, hand it over, then call 000", "Refuse and block the door", "Chase them outside", "Argue until help arrives"], a: 0, w: "Your safety matters more than money." },
      { q: "You think a customer is putting stock in their bag. What do you do?", o: ["Don't approach them; note the time and report it to Hursh", "Ask to search the bag", "Follow them to their car", "Announce it loudly in the shop"], a: 0, w: "Never approach or engage. Record it so the cameras can be checked." },
      { q: "What are the ways out in an evacuation?", o: ["The front entrance and the back entrance", "Only the front entrance", "The storeroom", "Wherever the stock is"], a: 0, w: "Use whichever of the two is safe." },
      { q: "Is it OK to inhale helium for a laugh?", o: ["No, never. It can kill", "Yes, a small amount is fine", "Only from a balloon", "Only on a quiet day"], a: 0, w: "Helium takes the place of oxygen." },
      { q: "What number do you call in an emergency?", o: ["000", "911", "112 only", "13 11 26"], a: 0, w: "Triple zero for police, fire and ambulance." }
    ],
    skills: [],
    scenes: [ scene("Something went into the bag", "Stay safe, note it, report it.", { name: "Shopper", skin: "#c98f65", hair: "#222222", shirt: "#475569" },
      [ note("You see someone slip a packet into a large bag."), who("staff", "angry", "Hey! I saw that. Open your bag!"), who("cust", "angry", "Get away from me!", "💥"), note("😬 Now you're in danger, and a customer has been accused to their face.") ],
      [ note("You see someone slip a packet into a large bag."), who("staff", "neutral", "Hi there, let me know if you need a hand."), note("📝 A normal greeting only. No accusing. Note the date, time and what you saw."), who("staff", "relieved", "Hursh, can you check the cameras for 2:15 today?") ],
      ["Don't approach or engage about the theft.", "Note the date and time, then report to Hursh."]) ]
  },
  {
    id: "ob_firstaid", icon: "🩹", title: "First Aid Basics",
    blurb: "A quick guide to the first few minutes. This is not a first aid course.",
    lessons: [
      { title: "First steps", body: `
        <p>🧰 The <strong>first aid kit is at the back, in the kitchen area</strong>.</p>
        <ol>
          <li>Check for <strong>danger</strong> before you go to help.</li>
          <li>Get help: tell your Shift Supervisor.</li>
          <li>If it's serious, or you're not sure, call <strong>000</strong> and follow what the operator says.</li>
          <li>Stay with the person.</li>
        </ol>
        <div class="warn">Call 000 straight away if someone is not responding, not breathing normally, bleeding heavily or having a severe allergic reaction.</div>` },
      { title: "Cuts and burns", body: `
        <h4>Cuts</h4>
        <ul>
          <li>Wear gloves. Small cut: rinse with running water, dry and cover.</li>
          <li>Heavy bleeding: <strong>press firmly on the wound</strong> and call 000.</li>
          <li>Something stuck in the wound: <strong>don't pull it out</strong>. Press around it.</li>
        </ul>
        <h4>Burns</h4>
        <ul>
          <li>Hold under <strong>cool running water for 20 minutes</strong>.</li>
          <li><strong>No ice</strong>, butter or creams.</li>
          <li>Get medical help if it's bigger than a 20 cent piece, deep, or on the face or hands.</li>
        </ul>` },
      { title: "Fainting and reporting", body: `
        <h4>If someone faints</h4>
        <ul>
          <li>Help them lie down and keep them comfortable.</li>
          <li>If they don't wake quickly, or are injured, call 000.</li>
        </ul>
        <h4>Always report it</h4>
        <p>Tell your Shift Supervisor and Hursh about <strong>every injury</strong>, even a small one, with the date, time and what happened.</p>` }
    ],
    quiz: [
      { q: "Where is the first aid kit?", o: ["At the back, in the kitchen area", "Under the front counter", "In the car park", "With the balloon stock"], a: 0, w: "Know where it is before you need it." },
      { q: "A coworker burns their hand. What do you do first?", o: ["Cool running water for 20 minutes", "Put ice on it", "Rub butter on it", "Wrap it tightly and keep working"], a: 0, w: "Cool running water, never ice or creams." },
      { q: "A cut is bleeding heavily. What do you do?", o: ["Press firmly on it and call 000", "Wait to see if it stops", "Rinse it for 20 minutes", "Send them home to deal with it"], a: 0, w: "Firm pressure and get help." },
      { q: "Something is stuck in a wound. What do you do?", o: ["Leave it in and press around it", "Pull it out quickly", "Push it further in", "Ignore it"], a: 0, w: "Pulling it out can make bleeding worse." },
      { q: "Do small injuries need to be reported?", o: ["Yes, every injury", "No, only hospital visits", "Only if a customer saw", "Only at the end of the month"], a: 0, w: "Report every injury." }
    ],
    skills: [],
    scenes: [ scene("A burnt hand", "Water first, then report.", STAFF,
      [ who("cust", "upset", "Ow! I burnt my hand."), who("staff", "stressed", "Quick, hold some ice on it."), note("😬 Ice can damage the skin more.") ],
      [ who("cust", "upset", "Ow! I burnt my hand."), who("staff", "neutral", "Cool running water, now. I'll time 20 minutes.", "🚿"), note("Tell the Shift Supervisor, check if medical help is needed, and report it."), who("cust", "relieved", "Thanks, that's helping.") ],
      ["Cool running water for 20 minutes.", "Report every injury."]) ]
  },
  {
    id: "ob_respect", icon: "🤝", title: "Respect at Work",
    blurb: "How we treat each other, and what to do if something isn't right.",
    lessons: [
      { title: "What we expect", body: `
        <p>Everyone deserves to feel <strong>safe and respected</strong> at work: staff, customers and delivery people.</p>
        <h4>Never OK</h4>
        <ul>
          <li>Bullying: repeated put-downs, intimidation or leaving someone out.</li>
          <li>Sexual harassment: unwanted comments, jokes, messages or touching.</li>
          <li>Treating someone unfairly because of who they are.</li>
        </ul>
        <p>This applies in the shop, in the group chat and on social media.</p>` },
      { title: "Speaking up", body: `
        <ul>
          <li>Take concerns to <strong>Hursh</strong>. Message or call him (his number is in the group chat). Don't post it in the group.</li>
          <li>Write down what happened, when and who was there.</li>
          <li>You won't be in trouble for raising a concern honestly.</li>
          <li>Seen it happen to someone else? Check they're OK and speak up too.</li>
        </ul>
        <div class="tip">You can also get outside help, including if your concern is about Hursh: <strong>WorkSafe WA on 1300 307 877</strong>, or the Equal Opportunity Commission. In immediate danger, call 000.</div>` }
    ],
    quiz: [
      { q: "Who do you take a concern about behaviour to?", o: ["Hursh, privately", "The whole group chat", "A customer", "Nobody"], a: 0, w: "Go to Hursh directly." },
      { q: "Which of these is bullying?", o: ["Repeatedly putting a coworker down", "Asking someone to restock a shelf", "Giving fair, private feedback once", "Swapping a shift by agreement"], a: 0, w: "Repeated put-downs are bullying." },
      { q: "A joke in the group chat makes a coworker uncomfortable. Is that OK?", o: ["No, the same rules apply online", "Yes, it's only a chat", "Yes, if it's after hours", "Yes, if others laughed"], a: 0, w: "Respect applies online too." },
      { q: "Can you get help from outside Party Mix?", o: ["Yes, for example WorkSafe WA", "No, never", "Only if you resign first", "Only managers can"], a: 0, w: "WorkSafe WA is one option." }
    ],
    skills: [],
    scenes: [ scene("That wasn't OK", "Check in, then speak up.", STAFF,
      [ who("cust", "upset", "They keep making comments about me."), who("staff", "bored", "Just ignore it. That's how they are."), note("😬 Nothing changes, and your coworker feels alone.") ],
      [ who("cust", "upset", "They keep making comments about me."), who("staff", "neutral", "That's not OK. Are you all right?"), who("staff", "neutral", "Write down what happened. Hursh needs to know, and I'll back you."), who("cust", "relieved", "Thank you.") ],
      ["Take it seriously.", "Tell Hursh, privately."]) ]
  },
  {
    id: "phone", icon: "📞", title: "Phone Enquiries",
    blurb: "Answer clearly, help the caller and never guess.",
    lessons: [
      { title: "Answering", body: `
        <p>Say, <strong>loudly and clearly</strong>:</p>
        <div class="tip">"Party Mix Clarkson, this is [your name]."</div>
        <ul>
          <li>Answer promptly, and smile. People can hear it.</li>
          <li>Speak slowly enough to be understood.</li>
          <li>Listen, then repeat the request back.</li>
        </ul>` },
      { title: "Helping the caller", body: `
        <ul>
          <li><strong>Check, don't guess.</strong> Look up stock, price or the order before answering.</li>
          <li>Need time? "Let me check that, can I put you on hold for a moment?"</li>
          <li>Can't answer? Take their <strong>name, number and question</strong>, pass it to your Shift Supervisor and say when to expect a call back.</li>
          <li>Never give out another customer's or a staff member's details.</li>
          <li>Finish with "Thanks for calling, have a great day."</li>
        </ul>` }
    ],
    quiz: [
      { q: "How do you answer the phone?", o: ["\"Party Mix Clarkson, this is [name]\", loud and clear", "\"Yeah?\"", "\"Hello, hang on\"", "Let it ring out"], a: 0, w: "Loud, clear and with your name." },
      { q: "You're not sure an item is in stock. What do you do?", o: ["Check before you answer", "Say yes to be safe", "Say no", "Hang up and hope they call back"], a: 0, w: "Never guess." },
      { q: "You can't answer the question. What do you take down?", o: ["Name, number and question", "Nothing", "Only their first name", "Their card details"], a: 0, w: "So someone can call back." },
      { q: "A caller asks for a coworker's mobile number. What do you do?", o: ["Don't give it; offer to pass on a message", "Give it out", "Give their address instead", "Post the request on social media"], a: 0, w: "Personal details stay private." }
    ],
    skills: [],
    scenes: [ scene("Do you have it?", "Check, then answer.", { name: "Caller", skin: "#c98f65", hair: "#6b4226", shirt: "#7c3aed" },
      [ who("staff", "bored", "Hello?"), who("cust", "neutral", "Do you have gold number 3 balloons?"), who("staff", "bored", "Yeah, should do."), note("😬 They drive in and it may not be there.") ],
      [ who("staff", "bigsmile", "Party Mix Clarkson, this is Sam."), who("cust", "neutral", "Do you have gold number 3 balloons?"), who("staff", "smile", "Let me check that for you. One moment."), who("cust", "smile", "Great, thank you.") ],
      ["Give the shop name and yours.", "Check before you promise."]) ]
  },
  {
    id: "scams", icon: "🕵️", title: "Scams, Fraud and Theft Awareness",
    blurb: "Fake notes, declined payments, sneaky exits and \"Hursh gives it to me free\".",
    lessons: [
      { title: "Cash and card payments", body: `
        <h4>$50 and $100 notes</h4>
        <ul>
          <li>✊ <strong>Scrunch the note.</strong> A real Australian note is plastic and springs back. Paper stays crumpled.</li>
          <li>🪟 Check the <strong>clear window</strong> is part of the note, not stuck on.</li>
          <li>Unsure? Don't accept it yet. Get your Shift Supervisor.</li>
        </ul>
        <h4>Card payments</h4>
        <div class="warn">Sometimes a payment <strong>declines</strong>. Don't hand over goods until the screen shows <strong>approved</strong>, and watch for customers walking out before it does.</div>` },
      { title: "Watching for shoplifting", body: `
        <ul>
          <li>Items going into <strong>prams</strong>.</li>
          <li>Items going into <strong>large bags</strong>.</li>
          <li>A good "Hi, can I help you find anything?" to everyone shows you've seen them.</li>
        </ul>
        <div class="tip">Watch what people do, not who they are. Lots of customers have prams and big bags.</div>
        <p>If you think something was taken: <strong>don't approach or engage</strong>. Note the date and time and report it to Hursh to check the cameras.</p>` },
      { title: "\"Hursh does this for me\"", body: `
        <p>Some customers may say <strong>"Hursh always does this for me"</strong> or <strong>"he gives it to me for free"</strong>. Don't give a discount or free item on their word.</p>
        <div class="tip">Say:<br>"Unfortunately my PIN doesn't allow me to."<br>or "Sorry, I can't. I don't want to get in trouble or lose my job."</div>
        <p>Stay polite, and get your Shift Supervisor if they push.</p>
        <h4>Other common tricks</h4>
        <ul>
          <li>Changing notes back and forth to confuse your change. Stop, and finish one transaction at a time.</li>
          <li>A caller or message asking you to buy gift cards, send money or share a code. Don't, even if they say they're Hursh. Check with him directly.</li>
        </ul>` }
    ],
    quiz: [
      { q: "How can you quickly check a $50 note?", o: ["Scrunch it: a real one springs back", "Smell it", "Check it isn't creased", "Ask the customer if it's real"], a: 0, w: "Real notes are plastic; also check the clear window." },
      { q: "A customer picks up their bag while the card is still processing. What do you do?", o: ["Keep the goods until it shows approved", "Let them go; it'll be fine", "Cancel the sale without telling them", "Chase them to the car park"], a: 0, w: "Payments can decline." },
      { q: "\"Hursh gives me this for free.\" What do you say?", o: ["\"Sorry, my PIN doesn't allow me to.\"", "\"OK then.\"", "\"I'll do half price.\"", "\"Take it and I'll tell him later.\""], a: 0, w: "Nothing free on a customer's word." },
      { q: "You suspect shoplifting. What do you do?", o: ["Don't engage; note the time and report to Hursh", "Search the pram", "Accuse them at the door", "Do nothing and tell nobody"], a: 0, w: "Record it so the cameras can be checked." },
      { q: "A message claiming to be Hursh asks you to buy gift cards. What do you do?", o: ["Don't; check with Hursh directly", "Buy them quickly", "Send the codes", "Use money from the till"], a: 0, w: "This is a common scam." }
    ],
    skills: [],
    scenes: [ scene("\"He always gives it to me\"", "Polite, firm, no free items.", { name: "Customer", skin: "#d9a577", hair: "#1c1c1c", shirt: "#b91c1c" },
      [ who("cust", "smile", "Hursh always gives me this one free."), who("staff", "stressed", "Oh... OK, if he does."), note("😬 Stock gone, and Hursh never agreed.") ],
      [ who("cust", "smile", "Hursh always gives me this one free."), who("staff", "smile", "Sorry, my PIN doesn't allow me to do that."), who("cust", "upset", "Come on, he won't mind."), who("staff", "neutral", "I don't want to get in trouble. I can get my Shift Supervisor for you."), who("cust", "neutral", "No, it's fine. I'll pay.") ],
      ["Blame the system, stay friendly.", "Get your Shift Supervisor if they push."]) ]
  },
  {
    id: "food", icon: "🧼", title: "Food Handling and Allergens",
    blurb: "Pack down food cleanly and answer allergy questions safely.",
    lessons: [
      { title: "Before you pack down", body: `
        <ol>
          <li>🧼 <strong>Wash your hands</strong> well with soap, then dry them.</li>
          <li><strong>Clean down the bench.</strong></li>
          <li><strong>Clean the weighing scale</strong> and every tool you'll use.</li>
        </ol>
        <div class="warn">Never handle food if you have vomiting, diarrhoea, fever or anything contagious.</div>` },
      { title: "After you pack down", body: `
        <ol>
          <li>Seal the packs and put the bulk product away.</li>
          <li>Wash the tools.</li>
          <li>Use <strong>spray and wipe</strong> to sanitise and clean the table and scale.</li>
        </ol>
        <div class="tip">Wash your hands again any time you've touched your face, hair, phone, rubbish or money.</div>` },
      { title: "Allergen questions", body: `
        <ul>
          <li>🏷️ <strong>Show the customer the label.</strong></li>
          <li><strong>Never guess.</strong></li>
          <li><strong>Don't promise anything the label doesn't say</strong>, including "nut free".</li>
        </ul>
        <div class="tip">"Here's the label so you can check the ingredients. I can't promise anything it doesn't say."</div>
        <p>If someone has a severe reaction, call <strong>000</strong>.</p>` }
    ],
    quiz: [
      { q: "What do you do before packing down food?", o: ["Wash hands and clean the bench, scale and tools", "Just start", "Wipe your hands on your top", "Only clean the bench at the end"], a: 0, w: "Clean hands, bench, scale and tools first." },
      { q: "What do you do to the table after packing down?", o: ["Spray and wipe to sanitise it", "Leave it for tomorrow", "Brush crumbs onto the floor", "Cover it with a box"], a: 0, w: "Sanitise and clean when you finish." },
      { q: "\"Is this nut free?\" What do you do?", o: ["Show the label and promise nothing it doesn't say", "Say yes, it looks nut free", "Guess from the product name", "Say everything here is nut free"], a: 0, w: "The label is the only source." },
      { q: "You have diarrhoea and a pack-down shift. What do you do?", o: ["Don't handle food; tell your manager", "Wear gloves and carry on", "Work quickly", "Only pack sealed items without telling anyone"], a: 0, w: "Illness and food don't mix." }
    ],
    skills: [],
    scenes: [ scene("Is it nut free?", "Show the label. Never guess.", { name: "Parent", skin: "#8d5a3b", hair: "#111111", shirt: "#0f766e" },
      [ who("cust", "neutral", "My son has a nut allergy. Are these sprinkles safe?"), who("staff", "smile", "Yeah, they're just sugar. You're fine."), note("😬 A guess could put a child in hospital.") ],
      [ who("cust", "neutral", "My son has a nut allergy. Are these sprinkles safe?"), who("staff", "neutral", "Here's the label so you can check. I can't promise anything it doesn't say.", "🏷️"), who("cust", "relieved", "Thank you for not guessing.") ],
      ["Show the label.", "Never guess or promise."]) ]
  });
})();

/* ---- Quiz review round (30 Dec 2026): new questions and lessons ---- */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function Q(id, q, right, wrong, why) { M(id).quiz.push({ q: q, o: [right].concat(wrong), a: 0, w: why }); }
  function L(id, title, body) { M(id).lessons.push({ title: title, body: body }); }

  /* customer service */
  L("service", "At the counter and in the queue", `
    <ul>
      <li>One customer, one person: we aim to look after each customer <strong>end to end</strong>, from the minute they walk in to the minute they walk out. They feel much more comfortable that way.</li>
      <li>Ask <strong>every</strong> customer at the checkout: <strong>"Did you find everything you were looking for?"</strong> It's their chance to ask about anything they missed or need help with.</li>
      <li>Lots of items? Ask <strong>"Do you need a bag?"</strong> before you start scanning, so you can pack as you go. It's quicker and you're less likely to miss something.</li>
      <li>Someone taking a long time to choose while others wait? Politely say, <strong>"I'll let you have a think while I help these people, if that's okay."</strong> Share your time fairly, so a small choice doesn't hold up everyone else.</li>
    </ul>`);
  Q("service", "A customer brings a big armful of items to the counter. What do you ask before you start scanning?",
    "\"Do you need a bag?\" so you can pack each item as you scan", ["\"Is that everything?\" so you can total it up faster", "\"Do you have an account with us?\" to collect their details", "\"How are you paying today?\" so the card reader is ready"],
    "Scan straight into the bag: it's quicker and you avoid missing items.");
  Q("service", "What is the golden question to ask EVERY customer at the checkout?",
    "\"Did you find everything you were looking for?\"", ["\"Is that everything for you today, then?\"", "\"Would you like me to print you a receipt?\"", "\"Have you shopped with us before today?\""],
    "It gives them a chance to ask about anything they didn't find.");
  Q("service", "A customer is taking a while to choose balloon colours and others are waiting. What do you do?",
    "Politely say you'll let them have a think while you help the others", ["Stay with them until they decide, then serve the people waiting", "Pick the colours for them so the queue can keep moving", "Start serving the next person without saying anything to them"],
    "Value your time, and stay polite. Come back to them once the others are served.");

  /* phone calls while busy */
  L("phone", "When the phone rings and you're busy", `
    <ul>
      <li><strong>You're serving someone:</strong> look around. If a team member is free, let them get it. Stay with your customer.</li>
      <li><strong>You're merchandising and everyone else is serving:</strong> you get the phone.</li>
      <li><strong>You're inflating for your customer and everyone else is serving:</strong> get the phone. If it's a quick question, answer it. If not, take their <strong>name and number</strong> and call back as soon as you can.</li>
    </ul>
    <div class="tip">💰 <strong>Priority:</strong> do what puts money in the till first. The customer in front of you has already committed to buying. The caller may only have a simple question and hasn't bought yet.</div>`);
  Q("phone", "You're serving a customer and the phone rings. What do you do?",
    "Look around, and if a team member is free, let them get it", ["Answer it and ask your customer to wait until you're done", "Ask a teammate to finish your sale and take the call yourself", "Let it ring out, because your customer is the only priority"],
    "We aim to look after each customer from start to finish.");
  Q("phone", "You're re-merchandising shelves, the phone rings and everyone else is serving. What do you do?",
    "Answer it, so the others can keep serving their customers", ["Let someone else get it, because they're closer to the phone", "Let it ring, as the shelves need to be finished first", "Call out across the shop to ask who wants to take it"],
    "You're the one who's free, so the call is yours.");
  Q("phone", "You're inflating balloons for your customer and everyone else is serving. The phone rings. What do you do?",
    "Answer it; if it's not quick, take their name and number and call back", ["Stop inflating and stay on the phone for as long as they need", "Ignore it until your customer's balloons are completely finished", "Ask a teammate to leave their customer and answer it for you"],
    "Put first what brings money into the till: your customer has already committed to buying.");

  /* walk-in balloon orders */
  L("orders", "Balloons on the spot (walk-ins)", `
    <ul>
      <li>Say: <strong>"I'll inflate this for you now if you wanted to have a look around, won't be long."</strong></li>
      <li>Take payment <strong>at the end</strong>, so they have time to browse and pick up anything else.</li>
      <li>If they say they're ducking out (for example, "I'm going to Kmart, back in 30 minutes"), say <strong>"I'll just put it through for you and grab your details."</strong> They <strong>pay before they leave</strong>, and you take their <strong>name and phone number</strong>.</li>
      <li>Shift ending soon? <strong>Write up an order form</strong> with the full balloon arrangement and their contact details, so the next person can read it easily.</li>
    </ul>
    <div class="tip">Waiting in store: pay at the end. Heading out: pay before they leave. Phone orders and orders for later: paid before we inflate.</div>`);
  Q("orders", "A customer buys balloons to be inflated while they wait. When do they pay, and what do you say?",
    "At the end: \"I'll inflate these now if you'd like a look around, won't be long\"", ["Before you start: \"If you pay me now, I'll get these inflated for you\"", "At the end: \"Please wait right here at the counter until they're done\"", "Before you start: \"Take a seat, these might be a while to inflate\""],
    "Paying at the end gives them time to look around and add to their purchase.");
  Q("orders", "You're inflating for a walk-in and they say they're going to Kmart and will be back in 30 minutes. What do you do?",
    "Put it through so they pay before leaving, and take name and phone", ["Keep inflating, take their name, and let them pay when they get back", "Stop inflating and wait until you see them come back in", "Finish them and leave them by the counter with no notes"],
    "They pay before they leave, and you grab their details. If your shift is ending, write up an order form for the next person.");

  /* upselling */
  L("upsell", "Upselling single balloons and creating urgency", `
    <h4>One balloon can become a bouquet</h4>
    <p>A customer asks for a single 30th birthday balloon? Ask: <strong>"Would you like it in a bouquet with a few other colours, or some hearts or stars?"</strong></p>
    <h4>Low stock</h4>
    <p>Someone asks for Minecraft foils and we have 3 left: <strong>"They've been really popular, so if you like I can put through an order and keep them aside so they don't sell out."</strong></p>
    <div class="tip">Give them a reason to decide today and offer to keep the items aside. Only say something is popular or running low <strong>if it's true</strong>.</div>`);
  Q("upsell", "A customer asks for a single 30th birthday balloon. How can you upsell?",
    "Ask if they'd like it in a bouquet with other colours, hearts or stars", ["Hand over the one balloon they asked for and leave it at that", "Tell them a single balloon is going to look a bit sad on its own", "Add a few extra balloons to the order without asking them first"],
    "Always ask. A bouquet makes their party look better and lifts the sale.");
  Q("upsell", "A customer asks for Minecraft foil balloons and we have 3 left on the shelf. What do you say?",
    "\"They've been popular, so I can put an order through and keep them aside\"", ["\"We've got three there, so just come in whenever it suits you\"", "\"Yes, we do have those in. Is there anything else you wanted to ask?\"", "\"I can hold those for you, and you can pay next time you're in\""],
    "Create a reason to act now, truthfully, and get the order placed so they're kept aside.");

  /* POS checks */
  L("pos", "The beep and the price", `
    <ul>
      <li>The scanner <strong>beeps</strong>? Look at the screen: is it the <strong>right product</strong> at the <strong>right price</strong>? We don't want to miss a sale, and now and then a product is priced wrong.</li>
      <li>A price looks wrong, like a packet of sprinkles at <strong>$795</strong> instead of $7.95? Sometimes products are entered incorrectly. <strong>Tell the manager or your Shift Supervisor</strong> and let them fix it.</li>
    </ul>`);
  Q("pos", "The barcode scanner beeps as you scan an item. What do you do?",
    "Check the screen for the right product and the right price", ["Move straight to the next item, as the beep means it's done", "Scan it a second time to make sure that it really registered", "Keep scanning and only check the total once you've finished"],
    "A beep doesn't mean it's right. Check the product and the price.");
  Q("pos", "A packet of sprinkles scans up at $795. What do you do?",
    "Tell the manager or Shift Supervisor and let them fix it", ["Change the price yourself to whatever seems about right", "Take it off the sale and give it to the customer for free", "Ring it up as a custom sale at $7.95 and say nothing"],
    "It's been entered wrong in the system. $795 should have been $7.95.");
  Q("pos", "A customer in the shop wants to pay with Afterpay. What do you tell them?",
    "Sorry, Afterpay is only available on our website, not in store", ["Sure, just tap your phone on the card reader when it asks", "Sorry, we don't accept Afterpay anywhere, online or in store", "You can pay half today with Afterpay and the rest in cash"],
    "Afterpay is online only.");

  /* helium, popping and bouquets */
  L("inflating", "If a balloon pops", `
    <p>Balloons pop sometimes. With customers in the store, <strong>stay calm and collected</strong> and don't make a scene. If you're calm, so is everyone around you.</p>`);
  Q("inflating", "A balloon pops while you're inflating it and there are customers in the store. How do you react?",
    "Stay calm and collected, and carry on without making a scene", ["Apologise loudly so that everyone in the shop knows what happened", "Stop what you're doing and call the manager over straight away", "Make a big joke of it and say that it happens here all the time"],
    "If you stay calm, everyone around you will too.");
  Q("inflating", "How do you set the helium machine for a new balloon size?",
    "Test inflate at 0.5, finish with the sizing template, add it up, then program", ["Program 2.0 to begin with and stop when the balloon looks about right", "Program an amount first, then test it on the balloon and hope it fits", "Use whatever setting was programmed for the last balloon that was done"],
    "Start at 0.5 to about 70%, finish using the template, add up the settings and program it.");
  Q("inflating", "How many hand spaces go between balloons in a latex bouquet of 3, 4 or 5?",
    "3", ["1", "2", "4 to 5"], "3 hand spaces for latex bouquets of 3, 4 or 5.");
  Q("inflating", "When do you HAVE to use hand spaces?",
    "When making 2 or more of the same bouquet, so they look the same", ["Only when the bouquet has a foil balloon somewhere in it", "Only when the customer specifically asks you to use them", "Only when a bouquet has more than five balloons in it"],
    "Hand spaces keep matching bouquets identical.");
  Q("inflating", "What is the golden rule when arranging balloon bouquets?",
    "No gaps", ["Overlap them for fullness", "Keep them all level", "Use lots of colours"], "No gaps.");
  Q("inflating", "A bouquet of more than 5 balloons looks too scattered with hand spaces. How do you fix it?",
    "Arrange by eye, closer together, with no gaps and no overlapping", ["Add more hand spaces between the balloons to even them all out", "Bunch them in tightly so that the balloons overlap one another", "Take balloons out until there are only five left in the bouquet"],
    "Arrange by eye: closer together, no gaps, no overlapping.");

  /* cake decorating knowledge */
  L("cakedeco", "Meringue powder, white truffle, and icing vs fondant", `
    <h4>Meringue powder</h4>
    <p>Mostly <strong>dried egg white</strong>. Used for <strong>royal icing</strong> (beaten with water and icing sugar), to stabilise whipped cream, and to make meringues.</p>
    <h4>Bakels White Truffle Ganache</h4>
    <p><strong>Ready-made</strong>, light vanilla. Use it straight from the pail or whip it. Good for cake layers, cupcakes and macarons.</p>
    <h4>Icing vs fondant</h4>
    <p><strong>Icing</strong> (buttercream or royal) is soft: you spread or pipe it. <strong>Fondant</strong> is a firm sugar dough: you roll it out and drape it.</p>`);
  Q("cakedeco", "How do you get a deep colour, like red or black, in buttercream?",
    "Blend it with a stick blender, then leave it in the fridge overnight", ["Keep adding drops of colour until the whole bottle is used up", "Add some hot water and stir it through as quickly as you can", "Freeze it for ten minutes and then use it on the cake straight away"],
    "Blend, then let the colour deepen overnight.");
  Q("cakedeco", "What can you use black cocoa for?",
    "Making your buttercream black", ["Turning royal icing bright white", "Thinning down melted chocolate", "Making sprinkles stick to a cake"],
    "Black cocoa gives buttercream a black colour.");
  Q("cakedeco", "What is meringue powder mostly made of, and what is it used for?",
    "Dried egg white, for royal icing, meringues and stabilising cream", ["Icing sugar, for dusting over the top of cakes and biscuits", "Cornflour, for thickening up cake fillings and custards", "Gelatine, for setting mousses, jellies and no-bake cheesecakes"],
    "It's mostly dried egg white.");
  Q("cakedeco", "A customer asks how to use Bakels White Truffle Ganache. What do you tell them?",
    "It's ready-made: use it from the pail or whip it, for layers and cupcakes", ["Melt it down with fresh cream first, as it can't be used as it is", "Mix it with water and whisk until it's thick enough to spread", "Roll it out thinly on the bench and drape it over the top of the cake"],
    "Ready-made, light vanilla. Use it straight or whipped on cakes, cupcakes and macarons.");
  Q("cakedeco", "What is the difference between icing and fondant?",
    "Icing is soft to spread or pipe; fondant is a firm dough you roll", ["Fondant is soft to spread or pipe; icing is a firm dough you roll", "They're the same thing, just sold under two different names", "Icing is only used on biscuits; fondant is only used on cupcakes"],
    "Spread or pipe icing; roll and drape fondant.");

  /* cake mixes */
  L("cakebasics", "Which mix is which?", `
    <ul>
      <li><strong>Buttacake vs White Mudcake:</strong> buttacake is fluffier and rises more. White mud is denser and richer.</li>
      <li><strong>Multi-Purpose Sponge vs White Mudcake:</strong> multi-purpose makes a light sponge (sponges and Swiss rolls, add eggs and water). White mud is denser and richer, with oil added.</li>
      <li><strong>Bakels Gourmet Cheesecake Mix:</strong> 1 kg mix with 750 g water, whisk on high for about 3 minutes, pour onto a biscuit base and chill until firm. Baked versions add egg.</li>
    </ul>
    <div class="tip">Always check the pack label with the customer.</div>`);
  Q("cakebasics", "How do you make a no-bake cheesecake with 1 kg of Bakels Gourmet Cheesecake Mix?",
    "Whisk with 750 g water for about 3 minutes, pour onto a base and chill", ["Beat with 750 g cream cheese, then bake it until golden on top", "Stir in 250 g water by hand and pour it into a hot cake tin", "Boil with 750 g milk, then leave it on the bench until it sets"],
    "1 kg mix plus 750 g water, whisk high for about 3 minutes, then chill on a biscuit base.");
  Q("cakebasics", "What's the difference between Buttacake and White Mudcake mix?",
    "Buttacake is fluffier and rises more; white mud is denser and richer", ["White mud is fluffier and rises more; buttacake is denser and richer", "They're the same mix, just packed with two different labels", "Buttacake is only for cupcakes; white mud is only for tiered cakes"],
    "Buttacake rises more. White mud is dense and rich.");
  Q("cakebasics", "How is Multi-Purpose Sponge mix different from White Mudcake mix?",
    "Multi-Purpose makes a light sponge; white mud is denser and richer", ["Multi-Purpose is the denser one; white mud makes a light Swiss roll", "Multi-Purpose comes ready to use, so nothing is added to the bag", "They taste the same, but white mud bakes in about half the time"],
    "Multi-Purpose is for light sponges and Swiss rolls. White mud is rich and has oil added.");

  /* product questions */
  L("party", "When you're not sure about a product", `
    <ol>
      <li><strong>Check the label.</strong></li>
      <li>Search <strong>our website or Google</strong>.</li>
      <li>Still stuck? <strong>Ask a manager.</strong></li>
    </ol>
    <div class="warn">Allergy questions are different: show the label, and never promise anything it doesn't say.</div>`);
})();

/* ---- Shift Supervisor: lifetime value and valuing your time (30 Dec 2026) ---- */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function Q(id, q, right, wrong, why) { M(id).quiz.push({ q: q, o: [right].concat(wrong), a: 0, w: why }); }
  function L(id, title, body) { M(id).lessons.push({ title: title, body: body }); }

  L("refunds", "Lifetime value of a customer", `
    <p><strong>Lifetime value</strong> is what a customer is likely to spend with us over time, not just today.</p>
    <ul>
      <li>You can give <strong>up to $10</strong> as goodwill, such as a replacement dessert cup. It's not a $10 discount.</li>
      <li>First check their <strong>order history</strong>, and whether they're a <strong>regular</strong> or a <strong>parent</strong>.</li>
      <li>Our average sale is <strong>$40 to $50</strong>, so $10 is worth it if you're confident they'll return.</li>
      <li>Children get <strong>no goodwill freebies</strong>.</li>
    </ul>
    <div class="warn">Faulty items and our mistakes (like an edible image that didn't print properly) are <strong>always fixed, for any customer</strong>. That isn't goodwill.</div>`);
  Q("refunds", "A regular drops her dessert cup on the way out and it cracks. What do you do?",
    "Replace it free, as it costs little and she's likely to be back", ["Charge her for another one, as it was fine when she paid for it", "Ring the manager first, as every free item needs their approval", "Refund her whole order, so that she is sure to come back again"],
    "A small replacement for a regular is worth it for the future sales.");
  Q("refunds", "Before giving something free as goodwill, what do you check?",
    "It's $10 or less and they're likely to come back", ["It's $10 or less and they spent over $50 today", "They're friendly about it, whatever it costs us", "They've asked you for it more than one time"],
    "Up to $10, and only if you're confident they'll return.");
  Q("refunds", "A child brings back an item that was faulty when they bought it. What do you do?",
    "Replace or refund it, the same as for any other customer", ["Refuse politely, as children don't have a lifetime value", "Offer a small freebie instead and leave it at that", "Explain that we only replace faulty items for adults"],
    "A faulty item is always fixed, whoever bought it. Lifetime value only applies to goodwill.");

  L("sup_lead", "Value your time", `
    <p>As Shift Supervisor you're paid more than a junior, so spend your time on work that <strong>earns money</strong>.</p>
    <ul>
      <li><strong>Your jobs:</strong> serving customers, replying to emails, putting out stock and doing edible images.</li>
      <li><strong>Delegate:</strong> cleaning, sweeping, and filling balloons and weights.</li>
      <li><strong>When it's busy,</strong> do the small jobs too. We lead by example.</li>
      <li><strong>Always check</strong> the junior's work has been done correctly.</li>
    </ul>`);
  Q("sup_lead", "It's quiet. Emails and edible images are waiting, the floor needs sweeping and a junior is on. What do you do?",
    "Ask the junior to sweep, do the emails and images, then check their work", ["Sweep the floor yourself first so it's done properly, then do the rest", "Do the emails and edible images, and leave the sweeping until closing", "Ask the junior to reply to the emails while you get the floor swept"],
    "Delegate the smaller jobs, do the work that earns money, then check.");
  Q("sup_lead", "It's very busy, the junior is serving a queue and the balloon weights have run out. What do you do?",
    "Fill the weights yourself and lead by example", ["Wait until the junior is free, as it's their job", "Ask the junior to stop serving and fill them", "Carry on with your emails until it's quieter"],
    "When it's busy, you still do the smaller jobs.");
  Q("sup_lead", "A junior says the balloons and weights are filled. What next?",
    "Check that they've been done correctly", ["Thank them and move on to your next job", "Redo them yourself to be completely sure", "Wait and see if any customer complains"],
    "Always check over junior staff jobs.");
})();

/* 2017 shop photos in the Welcome lesson (30 Dec 2026) */
(function () {
  var m = window.PM_CONTENT.modules.filter(function (x) { return x.id === "ob_welcome"; })[0];
  function fig(name, w, h, cap) {
    return '<figure class="photo"><img src="shop-2017-' + name + '.jpg" width="' + w + '" height="' + h + '" loading="lazy" alt="' + cap + '"><figcaption>' + cap + '</figcaption></figure>';
  }
  var cards =
    '<h4>Our shop in 2017</h4>' +
    fig("front", 1400, 1050, "Out the front, October 2017") +
    '<h4>Inside the shop in 2017</h4>' +
    fig("counter", 1400, 1050, "Balloon columns and the counter") +
    fig("doors", 1050, 1400, "Looking out to the front doors") +
    fig("candles", 1400, 1050, "Candles, toppers and gift wrap") +
    fig("wall", 1400, 1050, "The tableware wall") +
    "\n        ";
  var l = m.lessons[0], mark = "<h4>What we want to be known for</h4>";
  if (l.body.indexOf(mark) === -1) throw new Error("Welcome lesson has changed: photo position not found");
  l.body = l.body.replace(mark, cards + mark);
})();

/* Latex sizes, gender reveals and finding a way to say yes (31 Dec 2026) */
(function () {
  var C = window.PM_CONTENT;
  function M(id) { return C.modules.filter(function (m) { return m.id === id; })[0]; }
  function Q(id, q, right, wrong, why) { M(id).quiz.push({ q: q, o: [right].concat(wrong), a: 0, w: why }); }
  function L(id, title, body) { M(id).lessons.push({ title: title, body: body }); }

  /* ---- latex balloon sizes ---- */
  var bal = M("balloons");
  bal.lessons[0].body = bal.lessons[0].body.replace("45cm", "46cm");
  L("balloons", "Latex sizes, prices and uses", `
    <h4>Prices by size</h4>
    <table>
      <tr><th>Size</th><th>With helium</th><th>Flat (no helium)</th></tr>
      <tr><td>12cm</td><td>Not floated</td><td>$0.80</td></tr>
      <tr><td>30cm</td><td>$3.50</td><td>$0.80</td></tr>
      <tr><td>30cm printed</td><td>$4.50</td><td>$1.00</td></tr>
      <tr><td>46cm</td><td>$12.95</td><td>$4.95</td></tr>
      <tr><td>60cm</td><td>$29.95</td><td>$9.95</td></tr>
      <tr><td>90cm</td><td>$39.95</td><td>$12.95</td></tr>
    </table>
    <div class="tip">Prices change. Always check the Shopify POS before quoting.</div>
    <h4>12cm and 30cm: what they're for</h4>
    <ul>
      <li><strong>12cm:</strong> air only, it won't float. Small clusters and filling gaps in garlands and arches.</li>
      <li><strong>30cm:</strong> our everyday balloon. Bouquets, loose ceiling balloons, table centrepieces, garlands and columns.</li>
    </ul>
    <h4>46cm, 60cm and 90cm: what they're for</h4>
    <ul>
      <li><strong>46cm:</strong> a bigger feature balloon in a bouquet or centrepiece, or to add size to a garland.</li>
      <li><strong>60cm:</strong> a statement balloon for an entrance or either side of the cake table. Good with vinyl lettering, and can be used for gender reveals.</li>
      <li><strong>90cm:</strong> the giant showpiece. Vinyl messages, gender reveals and photos.</li>
    </ul>`);
  Q("balloons", "A customer is making a garland and needs tiny balloons to fill the gaps. Which size?",
    "12cm", ["30cm", "46cm", "60cm"], "12cm is air only and is used for clusters and filling gaps.");
  Q("balloons", "A customer wants one giant balloon for a gender reveal. Which size do you show first?",
    "90cm", ["46cm", "30cm", "12cm"], "90cm is our giant balloon. 60cm can be used for gender reveals too.");
  Q("balloons", "One 60cm and one 90cm latex balloon, both with helium. What's the total before extras?",
    "$69.90", ["$22.90", "$42.90", "$64.90"], "60cm is $29.95 and 90cm is $39.95 with helium.");
  Q("balloons", "How much is one plain 30cm latex balloon uninflated?",
    "80c", ["$1.00", "50c", "$3.50"], "Plain 30cm is 80c uninflated, printed is $1.00, and with helium it's $3.50.");

  /* ---- finding a way to say yes ---- */
  L("upsell", "Find a way to say yes", `
    <p>Making the sale is <strong>part of our job</strong>. Don't just say "no" and leave it there. Find a solution.</p>
    <h4>If we don't have it</h4>
    <ul>
      <li>Offer the closest thing: another <strong>colour, size or style</strong>.</li>
      <li>Think outside the box: a bouquet instead of one balloon, or matching colours instead of the exact theme.</li>
      <li>Out of Get Well foils? Suggest a <strong>love heart foil with a few balloons</strong> as a bouquet.</li>
      <li>Still stuck? Ask a manager whether it can be <strong>ordered or made another way</strong> before the customer leaves.</li>
    </ul>
    <div class="warn">Be honest. Never promise a product or a date until you've checked.</div>`);
  Q("upsell", "We're out of Get Well foil balloons. What can you suggest?",
    "A love heart foil with a few balloons, made into a bouquet",
    ["A birthday foil, as it's the same shape and size", "Coming back next week to see if more have arrived", "One plain latex balloon as a cheaper swap"],
    "A love heart with a few balloons still gives them a lovely get well gift today.");

  /* ---- gender reveals ---- */
  function who(w, face, say, fx) { var b = { who: w, face: face, say: say }; if (fx) b.fx = fx; return b; }
  function note(t) { return { note: t }; }
  var MUM = { name: "Expecting mum", skin: "#d9a577", hair: "#3a2a1f", shirt: "#0f766e" };
  var gr = {
    id: "gender_reveal", icon: "🤫", title: "Gender Reveals",
    blurb: "Our reveal products, the number codes and how to keep the secret.",
    lessons: [
      { title: "Our reveal products and the codes", body: `
        <h4>The number codes</h4>
        <p>Our reveal products don't say boy or girl. They carry a number.</p>
        <table>
          <tr><th>Code</th><th>Means</th></tr>
          <tr><td><strong>(1)</strong></td><td><strong>GIRL</strong></td></tr>
          <tr><td><strong>(2)</strong></td><td><strong>BOY</strong></td></tr>
        </table>
        <p>The codes are also on our <a href="https://www.partymixperth.com/pages/gender-reveal" target="_blank" rel="noopener">gender reveal page</a>.</p>
        <h4>Poppers and blasters</h4>
        <table>
          <tr><th>Product</th><th>Price</th></tr>
          <tr><td>Confetti popper 30cm</td><td>$19.95</td></tr>
          <tr><td>Powder cannon 30cm</td><td>$24.95</td></tr>
          <tr><td>Powder cannon 60cm</td><td>$39.95</td></tr>
          <tr><td>Mini blaster 26cm</td><td>$44.95</td></tr>
          <tr><td>Golf balls (2 balls and 2 tees)</td><td>$15.95</td></tr>
        </table>
        <p>We also sell a 90cm gender reveal balloon for $44.95. Remember: <strong>no Hi-Float</strong> in reveal balloons.</p>
        <h4>How they work</h4>
        <ul>
          <li><strong>Confetti popper:</strong> twist the two halves to set off the confetti. One use only.</li>
          <li><strong>Powder cannons and mini blaster:</strong> they shoot coloured powder. Customers follow the instructions on the product.</li>
          <li><strong>Golf balls:</strong> the powder is inside the ball and bursts out when it's hit.</li>
        </ul>
        <div class="warn">These are not toys. Never point one at a person or animal.</div>` },
      { title: "The envelope: step by step", body: `
        <div class="warn"><strong>This is extremely important. A mistake can't be undone.</strong></div>
        <h4>Step 1: Ask first</h4>
        <p><strong>"Do you know the gender?"</strong> If they do, serve them as normal. If they don't, they need to bring the gender in an <strong>envelope</strong>.</p>
        <h4>Step 2: Check BOTH genders</h4>
        <p>Before you touch the envelope, check we have <strong>both (1) and (2)</strong> in the exact style and size they want, and enough of each.</p>
        <p>Missing one? Offer a style we have in both.</p>
        <h4>Step 3: Out the back</h4>
        <ol>
          <li>Take the number they need of <strong>BOTH genders</strong> to the back.</li>
          <li>Only then open the envelope, where the customer can't see.</li>
          <li>Pick the matching code: <strong>(1) girl, (2) boy</strong>.</li>
        </ol>
        <h4>Step 4: Inspect and bag</h4>
        <ol>
          <li>Check each popper or blaster for <strong>any sticker</strong> that shows the gender.</li>
          <li>Put them in a <strong>paper bag</strong>.</li>
          <li>Hand the bag to the customer.</li>
        </ol>` },
      { title: "Stay switched on and stay calm", body: `
        <p>With every gender reveal customer, be <strong>EXTRA switched on</strong>.</p>
        <h4>If they don't know the gender</h4>
        <p>Stay <strong>calm</strong>. Say and do <strong>nothing</strong> that could give it away.</p>
        <ul>
          <li>Keep the same face and voice before and after you open the envelope.</li>
          <li>Don't say "he", "she", "boy", "girl", "pink" or "blue".</li>
          <li>Don't tell a teammate where anyone could hear.</li>
          <li>Don't joke, wink or hint, even if they ask.</li>
        </ul>
        <div class="tip">Feeling rushed? Slow down and check again, or ask your Shift Supervisor.</div>` }
    ],
    quiz: [], skills: [], videos: [],
    scenes: [ { title: "Keeping the secret", blurb: "Check both, then open out the back.", cust: MUM,
      tips: ["Check we have both genders before touching the envelope.", "Open it out the back and give nothing away."],
      parts: [
        { label: "The wrong way", mood: "bad", beats: [
          who("cust", "smile", "We don't know yet. Here's our envelope!"),
          who("staff", "stressed", "Ooh, it's a... oh. We've run out of those ones."),
          note("😬 Opened before checking stock, and the surprise is gone.") ] },
        { label: "The Party Mix way", mood: "good", beats: [
          who("cust", "smile", "We don't know yet. Two confetti poppers, please."),
          who("staff", "smile", "How exciting! Let me check our stock first, then I'll take your envelope out the back."),
          note("Both codes are in stock. Open it out the back, check for stickers, use a paper bag."),
          who("staff", "smile", "All packed. Enjoy your big reveal!", "🤫"),
          who("cust", "relieved", "Thank you, we can't wait!") ] } ] } ]
  };
  C.modules.push(gr);
  var ids = C.levels.filter(function (l) { return l.id === "retail"; })[0].ids;
  ids.splice(ids.indexOf("balloons") + 1, 0, "gender_reveal");

  Q("gender_reveal", "A customer asks for gender reveal poppers. What do you ask first?",
    "Do you know the gender already?", ["Is it a boy or a girl?", "When is your reveal party?", "What size would you like?"],
    "Whether they know changes everything you do next.");
  Q("gender_reveal", "What do the number codes mean?",
    "1 is girl, 2 is boy", ["1 is boy, 2 is girl", "1 is small, 2 is large", "1 is confetti, 2 is powder"],
    "(1) = girl and (2) = boy.");
  Q("gender_reveal", "The customer doesn't know the gender. What must happen BEFORE the envelope is opened?",
    "Check we have both (1) and (2) of exactly what they want",
    ["Check we have at least one reveal product of each gender", "Take payment in full for the more expensive item", "Ask which colour they are secretly hoping for"],
    "Both genders, same style and size, enough of each.");
  Q("gender_reveal", "We have 30cm cannons in one code only, and the customer doesn't know the gender. What do you do?",
    "Offer a style we have in both, with the envelope still sealed",
    ["Open the envelope in case it matches what we have", "Say which gender we've run out of and ask them to choose", "Tell them we can't help with a reveal today"],
    "Find a solution, but never open it unless both are there.");
  Q("gender_reveal", "Where and when do you open the envelope?",
    "Out the back, once you have both codes with you",
    ["At the counter, angled so they can't see inside", "Out the back, then go and see what's in stock", "In front of them, after they look away"],
    "Stock first, both codes to the back, then open.");
  Q("gender_reveal", "You've picked the right poppers. What's the last check before they go in the paper bag?",
    "Look for any sticker that shows the gender",
    ["Give one a small test twist", "Write the gender inside the bag", "Show them to the customer to approve"],
    "A single sticker can ruin the surprise.");
  Q("gender_reveal", "You've opened the envelope. How do you act at the counter?",
    "Calm, with the same voice and face as before",
    ["Give a big excited congratulations on the news", "Say you think they'll be very happy with it", "Quietly tell a teammate so they can double check"],
    "Anything different can give it away.");
  Q("gender_reveal", "How does the 30cm confetti popper go off?",
    "Twist the two halves", ["Pull the string at the bottom", "Press the button on the side", "Shake it, then lift the lid"],
    "A simple twist of both halves sets it off.");
})();

/* Bagging up balloons (31 Dec 2026) */
(function () {
  var m = window.PM_CONTENT.modules.filter(function (x) { return x.id === "orders"; })[0];
  function Q(q, right, wrong, why) { m.quiz.push({ q: q, o: [right].concat(wrong), a: 0, w: why }); }
  m.lessons.push({ title: "Bagging up balloons", body: `
    <h4>How many per bag</h4>
    <table>
      <tr><th>What</th><th>Per bag</th></tr>
      <tr><td>Bouquets</td><td><strong>1</strong> bouquet</td></tr>
      <tr><td>Number balloons</td><td><strong>2</strong> numbers</td></tr>
      <tr><td>Loose balloons</td><td>About <strong>15</strong></td></tr>
    </table>
    <div class="warn">Never put two bouquets in one bag. They will tangle.</div>
    <h4>Always charge for bags</h4>
    <p>Balloon bags are <strong>$1 each</strong>, and we <strong>ALWAYS</strong> charge for them.</p>
    <p>Forgot to add it? Say <strong>"The bags are a dollar each"</strong> and put it through.</p>
    <div class="tip">A free bag is a loss to the business, because bags cost us money.</div>
    <h4>Before they leave</h4>
    <p>Tell the customer to <strong>take the balloons out of the bag when they get home</strong>.</p>` });
  Q("A customer is picking up two bouquets. How do you bag them?",
    "Two bags, with one bouquet in each",
    ["One large bag, to save them a dollar", "One bag, with the two weights kept apart", "Bag one and let them carry the other"],
    "One bouquet per bag, or they tangle.");
  Q("A customer is picking up a number 2 and a number 1 for a 21st. How many bags?",
    "One bag for both numbers", ["Two bags, one for each number", "No bag, numbers don't need one", "One bag each for numbers and weights"],
    "Number balloons go two to a bag.");
  Q("A customer is collecting 30 loose balloons. What do you charge for bags?",
    "$2, for two bags", ["$1, for one large bag", "$3, for three bags", "Nothing on a large order"],
    "About 15 loose balloons fit in a bag, at $1 each.");
  Q("You've bagged the balloons and realise you haven't charged for the bag. What do you do?",
    "Say the bags are a dollar each and put it through",
    ["Let it go this time, as it's only a dollar", "Skip it now and tell them about it next visit", "Take the balloons back out and remove the bag"],
    "We always charge. A free bag is a loss to the business.");
})();
window.PM_CONTENT.modules.filter(function (x) { return x.id === "orders"; })[0].quiz.push(
  { q: "About how many latex balloons fit in one bag?", o: ["15", "5", "10", "25"], a: 0, w: "A bag fits about 15 loose latex balloons." });
