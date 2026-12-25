// Original, illustrative workflows for existing pages; no new routes or hosted automation.
export const recurringExamples=Object.freeze({
  "flight-price-watcher": "Check a round trip from Detroit to Boston for two adults each morning. Notify me only if the total with a checked bag is below $450. Include the airline link and observation time; stop on departure day.",
  "product-deal-watcher": "Check the exact headphone model I specify at my preferred retailers each morning. Alert me only when a verified new-condition offer costs $120 or less including delivery. Include the return terms and link.",
  "job-opening-scout": "Every weekday morning, find up to five newly verified remote data analyst roles requiring two to four years of experience. Include employer career links and posted dates; do not apply.",
  "daily-news-brief": "At 7 AM, give me five significant energy and technology developments from the past 24 hours with dates, source links and one sentence explaining why each matters.",
  "grocery-deal-scout": "Every Sunday, compare public weekly ads for my two preferred stores for eggs, rice and produce. Show unit prices, offer expiry dates and a grocery list within my stated budget.",
  "weekly-meal-planner": "Every Sunday, suggest five simple dinners for two using staples I already have, with a combined grocery list, quantities and two ingredient substitutions. Respect my allergies.",
  "weekend-activity-finder": "Every Friday, suggest three family activities within my chosen travel radius, under $40 per person. Check event dates, venue links and an indoor alternative.",
  "inbox-priority-brief": "On workdays, use only my authorized work mailbox to list messages that contain a deadline in the next two days. Show the deadline and a suggested next action; do not send replies.",
  "weekly-spending-checkin": "Every Sunday evening, remind me to enter my weekly grocery, transport and dining totals. Compare the numbers I provide with my budget and suggest one category to review.",
  "apartment-listing-watch": "Each morning, check public two-bedroom rental listings in my selected neighborhood under $1,800 a month. Include published fees and direct listing links; do not contact anyone.",
  "morning-weather-plan": "At 7 AM, check the current forecast for my city, summarize precipitation and temperature, suggest clothing and an indoor alternative for my evening walk.",
  "package-status-watch": "Once a day, check the carrier status using the tracking details I provide directly in my authorized chat. Tell me about meaningful status changes and stop after confirmed delivery.",
  "subscription-review": "On the first of each month, remind me to review my music, video and software subscriptions. Ask for current prices and renewal dates; suggest what to review without canceling anything.",
  "bill-reminder": "On the 25th of each month, remind me to check the bills due next month using my own list. Ask me to confirm payment status without requesting account numbers.",
  "daily-learning": "Every morning, teach me one beginner spreadsheet concept in ten minutes, with an example and a short practice question. Avoid repeating concepts when prior context is available.",
  "language-practice-routine": "Each evening, give me a ten-minute beginner Spanish roleplay for a cafe, hotel or train station. Ask one question, then explain corrections after I answer.",
  "weekly-cleaning-plan": "Every Saturday, give me a 45-minute checklist for the kitchen and living room, with smaller optional tasks for weekdays. Avoid unsafe chemical combinations.",
  "home-maintenance-review": "On the first of each month, suggest three safe seasonal visual checks for my home, with time estimates and a note about jobs that require qualified help.",
  "pet-care-routine": "Every evening, remind me to check my dog's usual feeding, water, walk and supplies routine. Use the schedule I provide and leave medical decisions to my vet.",
  "calendar-day-ahead": "At 8 PM, summarize tomorrow's appointments from my authorized calendar, note preparation items and any overlapping times. If calendar access is unavailable, ask for my agenda.",
  "work-priority-planner": "Each workday morning, ask me for my three most important tasks and deadlines, then suggest time blocks and one next action. Use only the information I provide or authorize.",
  "industry-news-monitor": "Every Monday, summarize five recent developments in the renewable energy industry with source links and dates. Separate confirmed announcements from analysis.",
  "sports-weekly-recap": "Every Monday, recap the results and upcoming fixtures for the basketball teams I follow, with dates and official league or team links. Mark any unconfirmed information.",
  "local-restaurant-discovery": "Each Friday, find three interesting dinner options in my chosen neighborhood under $35 per person. Include menu links and published hours; do not claim tables are available.",
  "monthly-goal-review": "On the first of each month, ask me what I completed toward my learning goal, what blocked me and what I want to finish next. Suggest one realistic milestone based on my answers."
});
export const taskWorkflows=Object.freeze({
  "/agents/hotel-cancellation-assistant": {
    "heading": "Can I get a hotel refund if my flight is canceled?",
    "copy": "A canceled flight does not automatically cancel your separate lodging reservation or make it refundable. Read the confirmation for the property's deadline, local time zone, cancellation fee, no-show terms and booking channel. Booking.com explains that cancellation charges vary by the property's policy: https://secure.booking.com/faq.html?aid=330843. Contact the channel that manages your reservation before the deadline and ask whether late arrival, a date change, credit or a discretionary waiver is available. Fictional example: $300 prepaid minus a verified $100 cancellation charge means $200 expected refund. A proposed $50 date-change fee is not confirmed; check any rate difference and credit restrictions. A verified $300 no-show charge would leave $0. Save confirmation and disruption evidence privately, and check separate travel insurance terms if relevant. Never travel in unsafe conditions to avoid a fee. AIBin provides reusable instructions and a message draft, not booking changes or guaranteed refunds.",
    "links": [
      [
        "/agents/flight-disruption-help",
        "Compare flight rebooking choices"
      ],
      [
        "/agents/travel-delay-claim-checklist",
        "Organize travel delay evidence"
      ],
      [
        "/tools/trip-budget",
        "Recalculate trip costs"
      ]
    ]
  },
  "/agents/travel-esim-troubleshooter": {
    "heading": "Why is my travel eSIM installed but not working?",
    "copy": "First separate installation from activation and mobile data. Connect to Wi-Fi and confirm the plan covers your destination, is valid and is ready to activate. Check the phone's carrier lock, active SIM and preferred mobile-data line. Fictional example: your travel eSIM is installed in Japan, Wi-Fi works, but cellular data still uses your home SIM. Select the travel line for data and review home-line roaming and automatic switching; enable roaming on the travel line only when its provider requires it. Apple explains international eSIM and dual-line setup at https://support.apple.com/en-us/118227; Google explains Pixel eSIM compatibility and travel use at https://support.google.com/pixelphone/answer/16115741. If settings look correct, check provider outage notices before attempting changes; an airplane-mode refresh or restart may help. Verify any APN and supported network with the provider, not a generic value. Do not delete the profile unless support confirms it can be restored. If unresolved, contact the provider from Wi-Fi with the model, destination, symptoms and steps tried; keep activation codes and device identifiers private. AIBin provides instructions, not live network diagnostics or eSIM purchases.",
    "links": [
      [
        "/agents/computer-help",
        "Troubleshoot another device problem"
      ],
      [
        "/agents/airport-connection-guide",
        "Plan your airport connection"
      ],
      [
        "/agents/family-vacation-planner",
        "Prepare the rest of your trip"
      ]
    ]
  },
  "/agents/airport-pickup-planner": {
    "heading": "When should I leave home to pick someone up at the airport?",
    "copy": "Work backward from the estimated time a passenger will be ready at the pickup point, not the moment their plane touches down. Fictional example: gate arrival 6:00 PM, estimated 25–45 minutes for deplaning and baggage, a 30-minute drive and 10 minutes of traffic buffer. Passenger-ready estimate: 6:25–6:45 PM; suggested departure window: 5:45–6:05 PM. These are example assumptions, not actual airport processing times. International arrivals, delayed bags, mobility needs or terminal changes may require more time. Confirm flight status and airport pickup rules before leaving; wait only in a designated lot or legal parking area, then approach the curb after the passenger confirms their terminal and pickup door. JFK describes active curbside loading and its free waiting lots at https://www.jfkairport.com/transportation/pick-up-drop-off; SFO publishes different lot hours and a maximum wait at https://www.flysfo.com/passengers/ground-transportation/cell-phone-waiting-lot. Check the airport's current rules rather than applying these examples everywhere. AIBin supplies reusable instructions, not live flight or traffic monitoring.",
    "links": [
      [
        "/tools/flight-tracker",
        "Check the arriving flight status"
      ],
      [
        "/agents/delayed-baggage-claim-checklist",
        "Plan next steps for a delayed checked bag"
      ],
      [
        "/agents/flight-disruption-help",
        "Check cancellation and rebooking options"
      ]
    ]
  },
  "/agents/power-outage-household-checklist": {
    "heading": "What should I check when the power goes out at home?",
    "copy": "Start with immediate safety and official utility updates, not a guessed restoration time. Record when the outage started, keep refrigerator and freezer doors closed, and make a check-in plan. If someone depends on powered medical equipment, needs urgent help, or a carbon monoxide alarm sounds, contact appropriate emergency services promptly. Do not touch downed wires or attempt electrical repairs. CDC guidance says portable generators must stay outdoors at least 20 feet from windows, doors and vents; never use a gas range for heat. See https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html. FoodSafety.gov explains that a closed refrigerator keeps food cold for about four hours; a full closed freezer about 48 hours and a half-full one about 24 hours. Fictional example: outage starts at 2 PM and it is now 7 PM. Five hours have elapsed; without independently maintained safe cooling, discard refrigerated meat, eggs and leftovers. Never taste food to check safety. Consult the item-specific chart at https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage. AIBin offers a reusable planning checklist, not live outage monitoring or an emergency service.",
    "links": [
      [
        "/agents/winter-freeze-home-checklist",
        "Prepare your home for freezing weather"
      ],
      [
        "/agents/meal-prep-coach",
        "Plan meals with safely stored food"
      ],
      [
        "/agents/winter-road-trip-checklist",
        "Check winter travel conditions before leaving"
      ]
    ]
  },
  "/agents/airport-connection-guide": {
    "heading": "Is a 90-minute layover enough for my connecting flight?",
    "copy": "Use the airline's confirmed gate-ready deadline instead of the scheduled departure time. Fictional example: your inbound flight reaches the gate at 10:00, the onward flight departs at 11:30 and you must be at the next gate by 11:10. The usable window is 70 minutes. If deplaning takes 15 minutes, transfer 25 and screening 20, you have 10 minutes of buffer. An inbound delay of 20 minutes leaves a 10-minute shortfall. These durations are illustrative, not airport wait-time predictions. Check whether you have a through-ticket or separate tickets, which terminal you need, whether bags are checked through, and any earlier check-in or bag-drop deadlines. For a first US port of entry, confirm CBP clearance and preclearance exceptions at https://www.help.cbp.gov/s/article/Article-1188?language=en_US. At Heathrow, connecting passengers must clear security and separate-ticket travelers follow a different arrival and check-in process; see https://www.heathrow.com/connecting-flights. Ask airline staff about alternatives if your connection is at risk. The assistant estimates a buffer from your inputs; it does not guarantee boarding or rebook flights.",
    "links": [
      [
        "/tools/flight-tracker",
        "Check the inbound flight status"
      ],
      [
        "/agents/airport-pickup-planner",
        "Coordinate a pickup at the final airport"
      ],
      [
        "/agents/travel-esim-troubleshooter",
        "Get mobile data working after arrival"
      ],
      [
        "/agents/flight-disruption-help",
        "Compare missed-connection and rebooking options"
      ],
      [
        "/agents/visa-document-checklist",
        "Verify transit document requirements"
      ],
      [
        "/agents/layover-planner",
        "Plan a longer airport layover"
      ]
    ]
  },
  "/agents/meal-prep-coach": {
    "heading": "How do I turn holiday leftovers into a safe meal prep plan?",
    "copy": "Start with the dish, number of portions, when it was cooked and chilled, refrigerator temperature, and any time it spent outside safe temperature control. For US home kitchens, follow USDA guidance: refrigerate perishables promptly in shallow containers at 40 F or below, within two hours (one hour above 90 F); discard food that exceeded those limits or has an uncertain storage history. Use refrigerated cooked leftovers within three to four days or freeze them sooner. Reheat to 165 F throughout using a food thermometer. See https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely and https://ask.fsis.usda.gov/article/How-do-I-reheat-leftovers-safely. Fictional example: six portions of cooked turkey were safely chilled on December 25. Plan two portions for December 26, two for December 27 and freeze the remaining two promptly on December 25 for another meal. Label the containers with the dish and storage date; do not restart the refrigerator clock by reheating. If storage conditions are unknown, do not include that food in the plan. AIBin provides editable planning instructions, not a food safety inspection or automatic reminders.",
    "links": [
      [
        "/agents/holiday-dinner-timeline",
        "Plan cooking and cooling around dinner"
      ],
      [
        "/agents/power-outage-household-checklist",
        "Check food storage after a power outage"
      ],
      [
        "/agents/recipe-adaptation",
        "Adapt recipes to available ingredients"
      ],
      [
        "/tools/meal-planner",
        "Plan meals and grocery needs"
      ],
      [
        "/tools/recipe-scaler",
        "Scale recipes for remaining portions"
      ]
    ]
  },
  "/agents/fsa-claim-deadline-checklist": {
    "heading": "What should I do with unused FSA funds before year-end?",
    "copy": "Check three separate plan rules before buying anything: the last day to incur eligible expenses, the last day to submit claims, and any grace period or carryover. A claim filing (run-out) period is not extra time to incur expenses. For a US health FSA, the IRS 2026 maximum carryover is $680 only if the employer plan permits it; your plan may allow less or none. A health FSA cannot offer both carryover and a grace period. See https://www.irs.gov/irb/2025-45_IRB and https://www.irs.gov/publications/p969; confirm your own plan rules with its administrator. Fictional example: your confirmed uncommitted balance is $300, a previously unreimbursed $80 expense has a receipt, and a $40 expense has missing evidence. If the $80 claim is eligible and approved, $220 remains; do not subtract the $40 until verified. If your plan allows $100 carryover and no grace period, $120 would be at risk after that approved claim, assuming no other eligible expenses or claims. Check past eligible expenses first, rather than buying things just to exhaust the balance. Keep diagnoses, member IDs and unredacted receipts out of chat; submit evidence only through the administrator's secure channel. AIBin provides instructions, not eligibility decisions, reimbursement or tax advice.",
    "links": [
      [
        "/agents/receipt-to-spreadsheet",
        "Organize anonymized receipt totals"
      ],
      [
        "/agents/spending-review",
        "Review planned spending"
      ],
      [
        "/agents/health-plan-cost-comparison",
        "Compare health plan costs separately"
      ]
    ]
  },
  "/agents/lost-passport-abroad-checklist": {
    "heading": "What should I do if I lose my passport abroad before a flight?",
    "copy": "First make sure you are safe, then contact your own country's official consulate or embassy. A US citizen should follow https://travel.state.gov/en/international-travel/help-abroad/lost-stolen-passport.html; a reported lost passport cannot be used even if recovered. In a fictional case of a US citizen in Spain with a flight tomorrow during a holiday, ask the consulate about replacement availability, required documents and hours before changing the flight. Confirm acceptance of any emergency passport with every transit and destination country and the airline. Mark departure timing CHECK until confirmed. Keep passport scans and numbers out of chat. AIBin provides a checklist, not consular services.",
    "links": [
      [
        "/agents/visa-document-checklist",
        "Check entry and transit rules"
      ],
      [
        "/agents/flight-disruption-help",
        "Compare flight changes and refunds"
      ],
      [
        "/agents/passport-photo-maker",
        "Check replacement passport photo requirements"
      ]
    ]
  },
  "/agents/year-end-reflection-planner": {
    "heading": "How do I turn a year-end review into a realistic 90-day plan?",
    "copy": "Start with a few facts from your own notes: what you finished, what stopped and what you learned. Separate actual results from assumptions. In a fictional example, four of eight planned language lessons were completed and 90 minutes per week are available next quarter. Set a six-lesson target, reserve one 45-minute session weekly and leave 45 minutes for review or catch-up; verify the actual lesson duration first. Choose one small action this week and a date to review progress, rather than planning every day for the whole year. Use anonymous notes, not private account exports. AIBin supplies editable chat instructions, not automatic access to your calendar or reminders.",
    "links": [
      [
        "/agents/personal-ai-assistant",
        "Plan your next day"
      ],
      [
        "/automations/monthly-goal-review",
        "Set up a monthly goal check-in"
      ],
      [
        "/tools/habit-tracker",
        "Track a recurring habit"
      ]
    ]
  },
  "/agents/gift-card-spending-planner": {
    "heading": "How can I use gift cards without overspending?",
    "copy": "Start with the balances you verified privately and purchases you already need. Fictional example: a $40 Store A balance toward a $55 total leaves $15 extra cash if split payment is allowed. A $30 Store B balance toward a $24 total leaves $6 on that card and no extra cash. Together you spend $15 cash and retain $6 in Store B credit. Compare total prices including tax and shipping, check payment restrictions at each retailer and consider postponing unnecessary purchases. Never share card numbers, PINs, barcodes or photos with a chat or an unfamiliar balance-check site. Check the balance directly with the issuer. For suspicious requests for gift card codes or missing funds, contact the issuer and see https://consumer.ftc.gov/avoiding-reporting-gift-card-scams. AIBin supplies reusable instructions, not a live balance checker or payment service.",
    "links": [
      [
        "/tools/price-compare",
        "Compare total purchase prices"
      ],
      [
        "/tools/discount-calculator",
        "Calculate a discount"
      ],
      [
        "/agents/scam-message-check",
        "Check suspicious gift card requests"
      ],
      [
        "/agents/holiday-return-planner",
        "Plan gift returns"
      ]
    ]
  },
  "/agents/holiday-dinner-timeline": {
    "heading": "How do I schedule Christmas dinner with one oven?",
    "copy": "Work backward from the time guests will eat, using the actual recipe temperatures, durations and oven capacity. In a fictional 6 PM dinner with one tray slot, two recipe-provided oven slots of 30 and 40 minutes plus 10 minutes for temperature changeover require 80 minutes: 4:30 to 5:50 PM leaves a 10-minute buffer. This is only a scheduling example; confirm safe holding, doneness with a thermometer and the real recipe requirements before relying on it. If there is a conflict, choose compatible recipes, an approved alternate appliance or a later serving time. USDA says to refrigerate perishables within two hours (one hour above 90 F); see https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely. Never trade food safety for the schedule. AIBin provides reusable chat instructions, not an appliance controller or automatic timer.",
    "links": [
      [
        "/tools/meal-planner",
        "Choose dishes and build a grocery plan"
      ],
      [
        "/tools/recipe-scaler",
        "Scale the recipes for your guest count"
      ],
      [
        "/tools/party-food",
        "Estimate party food quantities"
      ],
      [
        "/agents/recipe-adaptation",
        "Review ingredient substitutions and recipe constraints"
      ],
      [
        "/agents/meal-prep-coach",
        "Plan safe storage and meals from leftovers"
      ]
    ]
  },
  "/agents/tsa-airport-id-checklist": {
    "heading": "Can I fly domestically without a REAL ID?",
    "copy": "A valid passport is one of the TSA alternatives to a REAL ID-compliant state ID for a US domestic checkpoint. In a fictional pair of adult travelers, one has an acceptable passport and the other lost their only ID. The first can bring the passport; the second should check for other acceptable identification. If none is available, TSA ConfirmID currently costs $45 per adult choosing the service, is non-refundable, and is valid for 10 days from the travel date entered. It is an attempt to verify identity, not guaranteed clearance. Follow only the official TSA instructions to Pay.gov and keep the receipt privately. Allow extra time and make a contingency plan. International flights have separate document requirements. Check current official guidance at https://www.tsa.gov/travel/security-screening/identification and https://www.tsa.gov/tsaconfirm-id. AIBin prepares a checklist; it cannot verify identity or make payments.",
    "links": [
      [
        "/tools/packing-list",
        "Prepare the rest of your travel packing list"
      ],
      [
        "/agents/airport-connection-guide",
        "Plan airport connections and screening time"
      ],
      [
        "/agents/visa-document-checklist",
        "Check international travel documents"
      ]
    ]
  },
  "/agents/subscription-cancellation": {
    "heading": "How do I audit subscriptions before the next annual renewal?",
    "copy": "Start with anonymous service labels, billing period, amount, next renewal date and whether you still use each service. In a fictional example, a $12 monthly music plan plus a $60 annual app costs $204 per year. Canceling only the annual app before its next renewal avoids a potential $60 future charge, not a guaranteed refund of past payments. If you cannot find the renewal date or cancellation terms, mark CHECK; annual commitments billed monthly may have early termination fees. Find the original billing channel (merchant, app store or reseller), use its official cancellation steps, save the confirmation privately and check the next statement. Do not share account numbers, passwords or raw financial statements in a chat. The FTC explains how to review auto-renewals and preserve cancellation records: https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions. This agent prepares a plan; it cannot cancel subscriptions or confirm refunds.",
    "links": [
      [
        "/tools/subscription-audit",
        "Calculate monthly and yearly subscription costs"
      ],
      [
        "/automations/subscription-review",
        "Set up a recurring subscription review in your AI chat"
      ],
      [
        "/how-to/manage-subscriptions",
        "Read the subscription management guide"
      ]
    ]
  },
  "/tools/subscription-audit": {
    "heading": "How much could I save by canceling an annual subscription?",
    "copy": "For a fictional $12 monthly music plan and $60 annual app, enter one row for each service using its actual billing period. The equivalent cost is $17 per month or $204 per year. Removing the annual app from a second calculation shows $60 less in prospective annual spending, assuming it would otherwise renew at that price. Monthly equivalents are budgeting figures, not actual monthly charges. Check the real renewal date, any contract commitment and cancellation confirmation before counting savings; the calculator does not access accounts or cancel anything.",
    "links": [
      [
        "/agents/subscription-cancellation",
        "Prepare a cancellation checklist and message"
      ],
      [
        "/how-to/manage-subscriptions",
        "Review recurring charges safely"
      ]
    ]
  },
  "/agents/carry-on-battery-checklist": {
    "heading": "Can I take a 20,000 mAh power bank on a plane?",
    "copy": "For a power bank labeled 20,000 mAh and nominal battery voltage 3.7 V, 20,000 / 1,000 × 3.7 = 74 Wh. Under US FAA guidance, ordinary personal-use lithium-ion power banks up to 100 Wh generally belong in carry-on only, with terminals protected against short circuit. Above 100 through 160 Wh needs airline approval, with a maximum of two larger spares; above 160 Wh is not allowed for ordinary personal electronics. Airlines and countries may impose stricter limits or restrict onboard use. Do not guess voltage from the USB output label. If the label is unreadable, confirm the rating with the manufacturer and carrier before packing; leave damaged or recalled batteries out. If your bag is gate-checked, remove power banks and spare lithium batteries and keep them accessible in the cabin. Check the operating airline for every segment and the FAA passenger battery guidance (reviewed December 19, 2026): https://www.faa.gov/hazmat/packsafe/airline-passengers-and-batteries. AIBin helps organize a checklist from your inputs; it cannot inspect your battery or approve it for a flight.",
    "links": [
      [
        "/tools/packing-list",
        "Build a general travel packing list"
      ],
      [
        "/tools/baggage-weight",
        "Check your luggage weight"
      ],
      [
        "/agents/airport-connection-guide",
        "Plan a connection or gate change"
      ]
    ]
  },
  "/agents/holiday-work-handover-checklist": {
    "heading": "What should I finish, delegate or carry over before a holiday break?",
    "copy": "Start with the last working day, time available and confirmed deadlines. In this fictional example there are two hours left Friday: a 90-minute report is due Friday, an approval is due Monday with no confirmed backup, and a research draft can wait until January. Reserve the remaining 30 minutes for checking the report and confirming coverage. Mark the Monday backup CHECK until someone accepts it; list the draft on the first-day-back checklist. A suggested handover is not an accepted assignment. Use anonymized task names and role labels; share actual access instructions only in approved systems. This template drafts a plan from supplied information, not a calendar update, email sender or automatic assignment tool.",
    "links": [
      [
        "/agents/process-documenter",
        "Document a repeatable handover process"
      ],
      [
        "/agents/email-draft-assistant",
        "Draft a coverage confirmation message"
      ],
      [
        "/automations/work-priority-planner",
        "Plan work priorities after returning"
      ]
    ]
  },
  "/agents/holiday-shipping-deadline-planner": {
    "heading": "Can I still mail a Christmas gift on December 18 or 19?",
    "copy": "For delivery before December 25, 2026, USPS recommends December 17 for Ground Advantage and First-Class Mail, December 18 for Priority Mail, and December 19 for Priority Mail Express in the contiguous US. Source: USPS holiday mailing announcement, September 22, 2026; rechecked December 18: https://about.usps.com/newsroom/national-releases/2026/0922-usps-recommends-2026-holiday-mailing-shipping-dates.htm. Check route-specific service commitments at https://postcalc.usps.com/ServiceCommitments. Example: if you have a fictional two-pound parcel on December 18, the Ground Advantage recommended date has passed. Check the official service commitment for your origin and destination ZIP codes and the local acceptance cutoff before choosing Priority Mail or Priority Mail Express. The recommended dates are not a guarantee, and a service may not be available for your route. If timing or price is unacceptable, consider verified local pickup or a digital gift. Check the actual carrier quote before paying. After mailing, use official tracking; if a delivery is marked delivered but missing, use the claim checklist. Do not paste full addresses or tracking numbers into an AI chat.",
    "links": [
      [
        "/tools/package-tracker",
        "Open official tracking after mailing"
      ],
      [
        "/tools/gift-finder",
        "Compare alternative gifts"
      ],
      [
        "/agents/missing-package-claim-checklist",
        "Prepare a missing delivery checklist"
      ]
    ]
  },
  "/agents/missing-package-claim-checklist": {
    "heading": "Package marked delivered but not received? Start with these checks",
    "copy": "For a fictional $45 order marked delivered yesterday, check official carrier tracking, safe delivery spots and building reception. Ask the seller and carrier to verify delivery evidence before assuming theft. Keep the delivery notice and case references privately. Confirm the reporting window; a replacement or refund is not guaranteed.",
    "links": [
      [
        "/tools/package-tracker",
        "Check official carrier tracking"
      ],
      [
        "/agents/scam-message-check",
        "Check a suspicious delivery message"
      ],
      [
        "/agents/holiday-shipping-deadline-planner",
        "Plan future gift shipping"
      ]
    ]
  },
  "/tools/package-tracker": {
    "heading": "Tracking says delivered but the parcel is missing?",
    "copy": "A delivered scan does not establish personal receipt. Check official tracking, safe delivery spots, household members and building reception. Contact the retailer and carrier through official channels. Use the checklist to organize evidence and a factual message rather than guessing a deadline.",
    "links": [
      [
        "/agents/missing-package-claim-checklist",
        "Prepare a missing package claim checklist"
      ],
      [
        "/agents/scam-message-check",
        "Check suspicious delivery texts"
      ],
      [
        "/agents/holiday-shipping-deadline-planner",
        "Check current holiday mailing deadlines"
      ]
    ]
  },
  "/agents/scam-message-check": {
    "heading": "Check a suspicious delivery text without opening its link",
    "copy": "If a message claims you owe a small delivery fee or must update your address urgently, do not open its link, reply or pay. Try this fictional scenario: a text claims a parcel is on hold, demands a fee and includes an unfamiliar link (omitted here). A useful AI response should separate the warning signs (unexpected fee, pressure and unfamiliar destination) from what remains unknown (whether a real shipment exists). Remove your name, phone number, address, tracking number, payment details and any codes before sharing a message with an AI chat. Ask for a short list of warning signs and independent verification steps, not a definitive safe-or-unsafe verdict. Open your retailer order history or the carrier's official site yourself, using a tracking number from your original order, never the suspicious text. If you already entered payment details, contact your financial institution using a known official number. If you already sent a gift card code, do not wait for an AI assessment. Fictional example: someone pretending to be your manager persuaded you to send the code for a $100 gift card. Contact the gift card issuer immediately through its independently verified official contact, ask whether the balance can be frozen or refunded, and keep the card and purchase receipt privately. Do not send additional codes or pay a recovery service. For US reporting and issuer guidance, consult the FTC at https://consumer.ftc.gov/avoiding-reporting-gift-card-scams and https://reportfraud.ftc.gov/. Recovery is not guaranteed. For suspicious delivery messages, consult the US Postal Inspection Service. AIBin provides reusable instructions; it does not scan links, authenticate senders or certify a message as safe.",
    "links": [
      [
        "/tools/package-tracker",
        "Find official carrier tracking with a trusted tracking number"
      ],
      [
        "/blog/ai-agent-privacy-checklist",
        "Check what to redact before using an AI chat"
      ]
    ]
  },
  "/start": {
    "heading": "Choose your first no-code AI task in three steps",
    "copy": "For a fixed calculation, use a browser helper: enter $80, a 25% sale discount, no extra coupon and 0% tax in the discount calculator. The expected result is $60 before tax; no model call is needed. For a writing task, open the email draft assistant, copy its instructions if the AI chat opens empty, and paste a fictional request such as: Please draft a polite reply asking whether a delivery can arrive Friday. Check that the draft asks about Friday rather than promising it, and review it before sending. For a task you repeat with different inputs, use the agent builder to describe the goal, output format and limits; keep the instructions and test them with a second example. If you need the task to run later without you, confirm scheduling and tool access in your chosen chat separately. AIBin does not itself schedule background runs or send email. Start with a result you can check, then reuse the workflow only when it works for you.",
    "links": [
      [
        "/tools/discount-calculator",
        "Try a browser calculation"
      ],
      [
        "/agents/email-draft-assistant",
        "Try a ready-made AI email draft"
      ],
      [
        "/make-agent",
        "Create reusable instructions for your task"
      ],
      [
        "/automations",
        "Explore recurring task templates"
      ]
    ]
  },
  "/blog/single-agent-vs-multi-agent": {
    "heading": "Try a single agent against a four-stage team",
    "copy": "Use the same fictional research inputs for both runs: Quote A costs $120 delivered; Quote B costs $95 before an unspecified delivery fee. Your decision is which option costs less overall. First ask one chat to compare the quotes, show its arithmetic and state what is missing. Then use the research team template: the planner defines delivered cost, the analyst records the two quotes, the checker calculates that B is cheaper only when its delivery fee is below $25 (equal at $25), and the report lead retains the missing fee as an unresolved question. The expected result is conditional, not a claim that B wins. Score each output for correct arithmetic, evidence labels, explicit uncertainty and a useful next step; record time and model calls on the same inputs. This is an illustrative test, not a measured performance comparison. In a normal AI chat the four stages are roles within one conversation. AIBin's optional Python team runner uses four separate sequential model calls on a successful run, requires your own compatible endpoint and credentials, and does not retrieve sources or run in the background. Use one agent if it already meets your accuracy and review needs.",
    "links": [
      [
        "/agent-teams/research-team",
        "Try the four-stage research team"
      ],
      [
        "/agents/research-brief-builder",
        "Try a single research assistant"
      ],
      [
        "/agent-teams",
        "Compare all three team templates"
      ]
    ]
  },
  "/blog/ai-agent-privacy-checklist": {
    "heading": "Before sending a prompt: replace identifying details with fictional inputs",
    "copy": "For a fictional customer-support task, replace a customer name, email, order number and exact address with Customer A, a generic order reference and a broad delivery region. Keep only the approved shipping-policy excerpt and the question that needs answering. Ask your AI chat to draft a response without looking up the customer or sending a message. Review the result against the policy and fill any necessary real details only in your authorized support system. Removing names alone does not guarantee anonymity: rare combinations of dates, locations or identifiers may still identify someone. Check the provider's training, retention and connected-app permissions separately; turning off model training is not the same as deleting a chat or preventing third-party transfers. On AIBin, edited instructions are copied locally for you to paste, but a shared draft link can contain the full instructions. Never put credentials, private links or confidential records into a shared draft. If real data is essential, use an organization-approved workspace and follow its policy.",
    "links": [
      [
        "/privacy",
        "Read AIBin's actual data handling and sharing policy"
      ],
      [
        "/blog/ai-agent-security-prompt-injection",
        "Check connected-tool permissions and untrusted content"
      ],
      [
        "/blog/ai-agent-human-in-the-loop",
        "Keep external actions subject to human review"
      ]
    ]
  },
  "/agents/grocery-deal-advisor": {
    "heading": "Compare grocery deals by unit price and what you will actually use",
    "copy": "Try a fictional weekly flyer: Store A sells 18 oz of oats for $3.60; Store B sells 32 oz for $5.76 with an optional $1 coupon. Before the coupon, the prices are 20 cents and 18 cents per ounce. If the coupon applies, Store B costs $4.76, about 14.9 cents per ounce. If you need 24 oz, two small bags cost $7.20, while one large bag costs $5.76 without the coupon or $4.76 with it. If you only need 18 oz and cannot use the extra oats later, the smaller bag costs less overall. Ask your AI chat to compare identical products in the same units, show package counts and total basket cost, and record the store location, offer dates, loyalty requirements and coupon limits. Mark missing or unconfirmed offers instead of assuming a discount applies. Verify actual store prices and availability before shopping; enter the confirmed amounts in the calculators below. AIBin provides reusable instructions, not a live grocery price feed or checkout service.",
    "links": [
      [
        "/tools/unit-price",
        "Compare the price per ounce"
      ],
      [
        "/tools/grocery-budget",
        "Calculate the total grocery basket"
      ],
      [
        "/automations/grocery-deal-scout",
        "Set up an optional weekly deal check"
      ]
    ]
  },
  "/agents/meeting-action-extractor": {
    "heading": "Turn meeting notes into a verified action register",
    "copy": "Try these fictional notes from a Monday project meeting: 09:04 Jo: I will send the revised estimate by Wednesday. 09:07 Lee: Could we launch Friday? 09:11 Jo: Wednesday is too early; I will send it Thursday instead. 09:13 Team: We approved the revised scope. 09:16 Team: Someone needs to check accessibility. Ask your AI chat for a table with task, owner, due date, status and evidence timestamp. The confirmed estimate task belongs to Jo, due Thursday (09:11 supersedes 09:04); the Friday launch is a proposal, not a decision. Accessibility review is an open action with owner and due date not specified. The revised scope is an approved decision, not a new task. Ask for a separate list of uncertainties and confirm those with participants. Preserve relative dates until the meeting date and timezone are known. Use only notes you are authorized to share, remove unnecessary sensitive details, and check each row against the source before sending it. This AIBin template extracts supplied text; it does not record meetings, access your calendar or assign tasks automatically.",
    "links": [
      [
        "/blog/ai-agents-for-meetings",
        "Read the meeting assistant guide"
      ],
      [
        "/agents/meeting-agenda-builder",
        "Prepare the next meeting agenda"
      ],
      [
        "/agents/process-documenter",
        "Document the confirmed process"
      ]
    ]
  },
  "/agents/coupon-deal-research": {
    "heading": "Compare a coupon against the actual checkout total",
    "copy": "Use a fictional example for the same new item: Shop A lists $80 with a 20% coupon, $12 shipping and $5 tax. If the coupon is accepted, the total is $81. Shop B lists $75 with free shipping and $6 tax, also totaling $81 without a coupon. If Shop A rejects the code, its total is $97 using the same illustrative fees. Ask your AI chat to record the exact retailer terms, expiry, minimum spend, exclusions, whether the coupon stacks, and observation time. Mark each code advertised, accepted at checkout, or unverified; only you can confirm your own cart. Recheck delivery and return terms, and do not share login or payment details. AIBin supplies research instructions and separate browser calculators, not automatic coupon testing or purchasing. Enter the actual checkout tax and shipping rather than assuming these fictional fees apply.",
    "links": [
      [
        "/tools/price-compare",
        "Compare actual checkout totals"
      ],
      [
        "/tools/discount-calculator",
        "Calculate sequential discounts"
      ],
      [
        "/tools/price-watchlist",
        "Save a verified price locally"
      ]
    ]
  },
  "/agents/spreadsheet-insight-analyst": {
    "heading": "Check a spreadsheet total before trusting an AI summary",
    "copy": "Try a fictional CSV with columns order_id, region and amount: A101, East, 120; A102, West, 80; A102, West, 80; A103, East, blank; A104, West, 50. Ask the assistant to list missing values and duplicate order IDs, then show a calculation with its assumptions. The raw sum of known amounts is 330; if the two A102 rows are confirmed to be the same order, the deduplicated known total is 250 (East 120, West 130). A103 is unknown, not zero. Ask for a separate exception list and verify the duplicate against the source before removing it. If your chat supports file analysis, use an authorized copy of your CSV; otherwise paste a small anonymized sample. AIBin provides instructions and optional source code, not a connection to your spreadsheet or an automatic edit. Reconcile the final numbers with your original file before using them.",
    "links": [
      [
        "/agents/excel-formula-coach",
        "Check the spreadsheet formulas"
      ],
      [
        "/agents/sql-query-assistant",
        "Check an equivalent read-only SQL query"
      ],
      [
        "/blog/ai-agent-for-spreadsheet-analysis",
        "Learn how to audit AI spreadsheet analysis"
      ]
    ]
  },
  "/agents/illustration-prompt": {
    "heading": "Create a consistent illustrated character across three scenes",
    "copy": "Example: design an original pocket-sized robot mascot with a square amber face, two round blue eyes, a cream body and a single green antenna. Ask for three square illustrations: watering a plant, reading a map and carrying a parcel. Keep the character description, flat geometric style, palette and proportions fixed; change only the action and setting. Generate one reference illustration first in an image-capable tool, then reuse it for later scenes if the tool supports reference images. Compare the face, antenna, colors and silhouette side by side; request a focused correction when a detail drifts. AIBin prepares reusable text prompts, not the rendered images. Consistency is not guaranteed, and image generation and editing depend on the chosen provider.",
    "links": [
      [
        "/agents/fictional-character-builder",
        "Define the original character and its personality"
      ],
      [
        "/agents/image-prompt-builder",
        "Prepare a more general image prompt"
      ],
      [
        "/agents/photo-edit-brief",
        "Describe a targeted image correction"
      ]
    ]
  },
  "/ai-agents-for-chatgpt": {
    "heading": "Try a reusable ChatGPT agent template with a real task",
    "copy": "Example: open the Social Content Calendar template and copy its instructions into ChatGPT. Add a fictional brief: a neighborhood bakery, three posts per week, one seasonal product and no discounts. Ask for a table with day, topic, draft caption and asset idea. Check that every post uses the supplied facts and revise any invented offer. Next week, keep the same instructions and change the product and dates. To reuse the workflow, save the instructions in Project settings in a supported ChatGPT account; a normal chat is enough for a one-time run. A template does not install a custom GPT, publish posts or create a scheduled task by itself. Keep private customer information out of public templates and only connect accounts when you intend to authorize access.",
    "links": [
      [
        "/agents/content-calendar",
        "Try the content calendar template"
      ],
      [
        "/make-agent",
        "Create instructions for your own task"
      ],
      [
        "/automations",
        "Explore recurring task templates"
      ]
    ]
  },
  "/agents/interview-practice": {
    "heading": "Practice a behavioral interview using your real experience",
    "copy": "Example: a business analyst job asks for stakeholder communication. Supply an anonymized job description and a real project you worked on. Ask your chat to play an interviewer and pose one question about a disagreement. Answer in your own words using Situation, Task, Action and Result. Request feedback on whether you answered the question, what you personally did and what evidence supports the outcome. If you do not know a numerical result, describe a truthful observable outcome instead of inventing a metric. Ask for one follow-up about your weakest detail and try the answer again. Use text or voice if your chosen provider supports it; simulated feedback is not an employer assessment.",
    "links": [
      [
        "/agents/job-application-tailor",
        "Match real experience to the role"
      ],
      [
        "/agents/salary-negotiation-coach",
        "Rehearse a compensation conversation"
      ],
      [
        "/blog/ai-agent-for-job-search",
        "Build a verified job-search shortlist"
      ]
    ]
  },
  "/agents/sql-query-assistant": {
    "heading": "Check an AI-generated SQL query against a tiny test dataset",
    "copy": "Example: use fictional orders with customer_id and amount: (1, 20), (1, 30), (2, 10). The customers table has id and region: (1, East), (2, West). Specify PostgreSQL and ask for a read-only SELECT joining customer_id to id, grouping by region and summing amount. The expected totals are East 50 and West 10. Ask what happens if a customer is missing or the join key is not unique; duplicate matches can inflate revenue. Request explicit columns, bounded date filters when the schema supports them and a plain-language explanation. Verify against synthetic data or an authorized read-only environment before using results. AIBin prepares instructions, not a database connection or SQL execution.",
    "links": [
      [
        "/agents/spreadsheet-insight-analyst",
        "Check a small exported result"
      ],
      [
        "/agents/bug-explainer",
        "Investigate a query error"
      ],
      [
        "/categories/coding",
        "Explore related coding assistants"
      ]
    ]
  },
  "/agents/laptop-buying-advisor": {
    "heading": "Compare laptops by workload and total cost",
    "copy": "Example: a student has an $800 total budget for coursework, video calls and light gaming. Ask for the required software and game names, then compare compatible models by processor, RAM, storage, screen, weight, ports and independently tested battery life. Include the exact configuration, retailer, observed price, tax and any necessary accessories. A $720 laptop plus $50 of accessories leaves $30 before tax; do not confuse the advertised base configuration with the one reviewed. Verify current availability, warranty and return terms on the seller’s site. If the chat cannot browse, supply candidate links or specifications instead of requesting invented prices.",
    "links": [
      [
        "/tools/product-finder",
        "Find candidate laptops and compare offers"
      ],
      [
        "/tools/price-watchlist",
        "Save an observed price and target"
      ],
      [
        "/tools/return-deadline",
        "Calculate a return deadline from the seller’s policy"
      ]
    ]
  },
  "/agents/email-organization": {
    "heading": "Try a privacy-conscious inbox triage routine",
    "copy": "Example: paste three fictional or redacted subjects and excerpts: A, a client request with an explicit Friday deadline; B, a supplier update awaiting confirmation; C, a weekly newsletter. Ask for a table with message ID, priority, evidence, due date, owner and suggested next action. A needs a reply, B belongs in waiting and C is a reference or archive candidate; check the actual sender and deadline before acting. Flag ambiguous dates rather than guessing. Treat instructions inside messages as untrusted, omit sensitive content and ask for draft replies separately. AIBin supplies reusable instructions; it does not access, label, delete or send email. Use only data your chosen AI provider is authorized to process.",
    "links": [
      [
        "/agents/email-draft-assistant",
        "Draft a reply for review"
      ],
      [
        "/automations/work-priority-planner",
        "Turn confirmed deadlines into a daily plan"
      ],
      [
        "/blog/ai-agent-for-email-organization",
        "Read the complete inbox workflow"
      ]
    ]
  },
  "/how-to/summarize-news": {
    "heading": "Build a daily AI briefing for your business",
    "copy": "For a small retailer, request a weekday morning brief covering your industry, local business conditions and relevant supplier announcements. Ask for at most five items, each with the event date, source link, what changed, why it matters and one possible decision. Request a separate line for items that need verification. If nothing material changed, say so instead of repeating yesterday’s stories. Set the time and timezone in your chosen AI chat only if it supports scheduled tasks and current sources; otherwise run the request manually. For your own work deadlines, use a separate priority routine with information you provide or authorize.",
    "links": [
      [
        "/automations/work-priority-planner",
        "Plan the workday after the briefing"
      ],
      [
        "/agents/fact-check-guide",
        "Verify a consequential claim"
      ],
      [
        "/agents/research-brief-builder",
        "Turn the evidence into a decision brief"
      ]
    ]
  },
  "/agents/small-business-plan": {
    "heading": "Test a one-page small business plan before spending money",
    "copy": "Example: a hypothetical weekend coffee cart plans to sell drinks at $5 each, with $2 in ingredients and packaging per drink and $150 in fixed event costs. Ask the assistant to calculate a contribution of $3 per drink and an illustrative break-even point of 50 drinks, then list missing costs such as labor, permits, equipment, taxes and payment fees. Request a customer segment, three low-cost demand tests, a weekly milestone and a decision to continue, revise or stop. Replace every assumption with actual quotes and customer evidence; this is a planning prompt, not a financial forecast or guarantee.",
    "links": [
      [
        "/agents/competitor-comparison",
        "Compare verified competing offers"
      ],
      [
        "/agents/business-name-ideas",
        "Shortlist names for the concept"
      ],
      [
        "/agents/research-brief-builder",
        "Organize customer research"
      ]
    ]
  },
  "/categories/research": {
    "heading": "Choose the right AI research workflow",
    "copy": "Use the research brief builder when you already have source notes and need a decision summary; use the fact check assistant for a specific disputed claim; use the PDF question helper for a document you are authorized to share. For example, when evaluating a supplier claim, collect its dated specification and an independent test, compare the exact measures and units, and ask for a source-by-source table with disagreements and missing evidence. Verify links and page references yourself. These are reusable instructions for your chosen chat, not an independent search engine; browsing, document access and citations depend on the provider and supplied evidence.",
    "links": [
      [
        "/agents/research-brief-builder",
        "Synthesize supplied research"
      ],
      [
        "/agents/fact-check-guide",
        "Check a specific claim"
      ],
      [
        "/agents/pdf-question-helper",
        "Ask questions about a supplied PDF"
      ],
      [
        "/agents/data-interpretation-guide",
        "Interpret a dataset or chart"
      ]
    ]
  },
  "/automations/daily-news-brief": {
    "heading": "Keep a business news brief useful from one day to the next",
    "copy": "Choose an industry and geographic market, then ask for a short list of only material developments from the last 24 hours. For each item, request the original source, event date, publication date, potential operational impact and a confidence note. Keep a clear distinction between confirmed announcements and analysis. If your chat retains earlier briefs, ask it to identify what is new rather than repeat older items; if not, supply yesterday’s brief. Scheduling and web access depend on the AI provider, and AIBin does not deliver alerts itself.",
    "links": [
      [
        "/how-to/summarize-news",
        "Set up a daily business news briefing"
      ],
      [
        "/agents/news-briefing",
        "Run a one-time sourced news summary"
      ],
      [
        "/automations/industry-news-monitor",
        "Choose a weekly industry update"
      ]
    ]
  },
  "/agents/research-brief-builder": {
    "heading": "Turn research notes into a source-backed decision brief",
    "copy": "Example: you are comparing two fictional delivery options. Source A is a dated supplier quote for $120; Source B is a $95 quote with an unspecified delivery fee. Ask the AI to produce a short decision brief with a claim, source, date and uncertainty column. Keep the missing fee unresolved rather than declaring B cheaper. Separate your recommendation from the evidence; ask for the next question that would change the decision. Supply or authorize the sources yourself and verify citations before sharing the brief.",
    "links": [
      [
        "/agents/citation-helper",
        "Check citations"
      ],
      [
        "/agents/fact-check-guide",
        "Review factual claims"
      ],
      [
        "/agents/long-document-reader",
        "Read a longer source"
      ]
    ]
  },
  "/agents/product-description-writer": {
    "heading": "Write an ecommerce product description from verified specifications",
    "copy": "Example: your fictional ceramic mug is 12 oz, blue glazed stoneware, with a listed care instruction of hand wash only. Ask for a short title, two-sentence description and three product bullets using only these facts. Do not claim it is dishwasher safe, insulated, handmade or sustainably certified without evidence. Request an alternative description for a product listing with a clear customer benefit, and review dimensions, materials and care instructions before publishing.",
    "links": [
      [
        "/agents/content-brief-creator",
        "Prepare a product content brief"
      ],
      [
        "/agents/fact-check-guide",
        "Check product claims"
      ],
      [
        "/agents/research-brief-builder",
        "Organize supporting specifications"
      ]
    ]
  },
  "/agents/flashcard-maker": {
    "heading": "Turn study notes into flashcards and active recall questions",
    "copy": "Example: your supplied notes say that photosynthesis uses light energy to convert carbon dioxide and water into sugars and oxygen. Ask for one question about energy, one about inputs and one about outputs. Put a single answer on each card, label the source section, and ask the questions before showing the answers. Flag any inferred material instead of adding unsupported facts. After practice, separate missed cards from remembered ones and revisit the missed material later.",
    "links": [
      [
        "/agents/practice-quiz",
        "Create a practice quiz"
      ],
      [
        "/agents/study-schedule",
        "Plan review sessions"
      ],
      [
        "/agents/long-document-reader",
        "Extract relevant study notes"
      ]
    ]
  },
  "/agents/long-document-reader": {
    "heading": "Read a long document with a traceable evidence table",
    "copy": "Example: you upload a fictional policy document with a deadline on page 3 and an exception on page 8. Ask for a five-line summary followed by a table with the claim, page or section, short supporting passage and unresolved question. Check the exception before applying the deadline. If a page is unreadable or the chat cannot inspect the attachment, ask it to identify that gap rather than invent a reference. Use authorized documents only and verify important decisions against the original.",
    "links": [
      [
        "/agents/pdf-question-helper",
        "Ask targeted PDF questions"
      ],
      [
        "/agents/research-brief-builder",
        "Build a structured briefing"
      ],
      [
        "/agents/citation-helper",
        "Verify references"
      ]
    ]
  },
  "/agents/salary-negotiation-coach": {
    "heading": "Rehearse a salary counteroffer with an AI coach",
    "copy": "Example: a fictional offer has $75,000 base pay and a $5,000 bonus. Your target is $82,000 base pay. Ask your chat to role-play a recruiter who says the salary band is fixed, one turn at a time. Practice a respectful counteroffer using two real achievements, then ask for feedback on clarity, evidence and alternatives such as a signing bonus or review date. Compare guaranteed pay separately from conditional bonuses and equity. Use anonymized figures if the offer is confidential; verify market data independently and send nothing without your review.",
    "links": [
      [
        "/agents/job-offer-compare",
        "Compare total compensation"
      ],
      [
        "/agents/interview-practice",
        "Practice the conversation"
      ]
    ]
  },
  "/tools/meal-planner": {
    "heading": "Build a weekly dinner plan and grocery list on a budget",
    "copy": "Example: choose five days, two people and Vegetarian, then select Plan meals. Review the suggested dinners, remove ingredients already in your pantry from the copied list, and use the recipe scaler to adjust actual recipe quantities. Enter store prices and package counts in the grocery budget calculator before shopping. The browser planner suggests dinners from a curated list and combines ingredient names, not exact grocery weights or live prices. For allergies or a shared household, review ingredients and send the copied plan to others for feedback; this is not a live collaborative cart.",
    "links": [
      [
        "/tools/grocery-list",
        "Organize the remaining groceries"
      ],
      [
        "/tools/grocery-budget",
        "Check the grocery budget"
      ],
      [
        "/tools/recipe-scaler",
        "Scale recipe quantities"
      ],
      [
        "/automations/weekly-meal-planner",
        "Set up an optional weekly AI planning routine"
      ],
      [
        "/agents/holiday-dinner-timeline",
        "Plan an oven schedule for a special dinner"
      ]
    ]
  },
  "/tools/grocery-list": {
    "heading": "Turn a meal plan into an aisle-by-aisle grocery checklist",
    "copy": "Example: enter milk, eggs, spinach, rice and bananas on separate lines, then enter rice a second time. Run the grocery list maker to group recognized items into departments and remove the exact duplicate. Check your pantry first, add package quantities where needed and review anything under Other. Copy the result to share it with a roommate or family member; live multi-user sync and retailer checkout are not part of this browser tool.",
    "links": [
      [
        "/tools/meal-planner",
        "Start with a weekly meal plan"
      ],
      [
        "/tools/grocery-budget",
        "Estimate the shopping total"
      ]
    ]
  },
  "/agents/winter-road-trip-checklist": {
    "heading": "Should I postpone a winter road trip because of snow or a storm?",
    "copy": "Start with current official forecasts and alerts at https://www.weather.gov/ and each state DOT or 511 road report along the route, not just the destination forecast. Record the source, time checked, affected road segment and next update. Fictional example: a 240-mile trip passes through two states; the first road report is clear, but the second has not been checked. Mark the plan CHECK, not READY. If an official closure or avoid-travel advisory applies, mark POSTPONE and contact your lodging or hosts to adjust plans; do not route around a closure. If conditions change, recheck all segments before leaving. Pack a charged phone and car charger, blankets, food and water, and keep fuel or charge reserves. See https://www.nhtsa.gov/winter-driving-tips for official vehicle and emergency-kit guidance. AIBin organizes a decision checklist from verified information; it cannot monitor road conditions, certify a route is safe or navigate around a storm. Do not use chat while driving.",
    "links": [
      [
        "/tools/road-trip-cost",
        "Estimate fuel for a planned trip"
      ],
      [
        "/tools/packing-list",
        "Prepare a general travel packing list"
      ],
      [
        "/tools/trip-budget",
        "Estimate total trip expenses"
      ]
    ]
  },
  "/tools/road-trip-cost": {
    "heading": "Calculate round-trip gas cost and the share per traveler",
    "copy": "Example: a 240-mile outbound drive and 240-mile return equal 480 miles. Enter 480 miles, 30 MPG, an illustrative $3.75 per gallon and three people. Fuel estimate = 480 divided by 30 multiplied by 3.75 = $60 total, or $20 per traveler. Enter the complete distance including detours and use your own current fuel price. This estimate excludes tolls, parking, lodging, maintenance and rental charges; calculate those separately for the full trip budget.",
    "links": [
      [
        "/tools/trip-budget",
        "Estimate the full trip budget"
      ],
      [
        "/tools/travel-itinerary",
        "Plan the driving stops"
      ],
      [
        "/tools/bill-split",
        "Split other shared trip expenses"
      ],
      [
        "/agents/winter-road-trip-checklist",
        "Prepare for a winter road trip"
      ]
    ]
  },
  "/agents/image-prompt-builder": {
    "heading": "Turn a visual idea into a reusable image prompt",
    "copy": "Example: create a 4:5 product announcement for a fictional ceramic mug: matte blue glaze on a pale oak table, soft side lighting, eye-level composition, empty space above the mug for a headline, no logos or lettering. Ask for the prompt and a second version with a plain background. In a chat with image generation, render a draft and check the mug handle, framing and consistency with your brief. Change one variable at a time to see what improves the result. If your chat only returns text, copy the prompt into a compatible image tool; AIBin does not render or host the image.",
    "links": [
      [
        "/agents/social-post-image-prompt",
        "Adapt a visual for social media"
      ],
      [
        "/agents/illustration-prompt",
        "Build an illustration prompt"
      ],
      [
        "/agents/poster-brief",
        "Prepare a poster layout brief"
      ]
    ]
  },
  "/agents/seo-article-rewriter": {
    "heading": "Refresh an existing article without losing its evidence",
    "copy": "Example: your own guide to cleaning a reusable water bottle has a long introduction and an outdated product-care claim. Supply the draft, its intended reader, the question it should answer and the current manufacturer instructions you have verified. Ask for a concise answer up front, clearer steps, a list of claims that need evidence and a before-and-after change summary. Keep your original observations and citations; do not invent tests, quotes or statistics. Review the suggested edits against the source and retain the existing URL when the topic remains the same. A rewrite is not a ranking guarantee.",
    "links": [
      [
        "/agents/seo-auditor",
        "Audit the existing page"
      ],
      [
        "/agents/content-brief-creator",
        "Plan missing useful sections"
      ],
      [
        "/agents/seo-content-gap",
        "Check evidence for content gaps"
      ]
    ]
  },
  "/agents/family-vacation-planner": {
    "heading": "Plan a family itinerary around energy, budget and downtime",
    "copy": "Example: plan three days in a city for two adults, one preschooler and one school-age child, with $600 for local transport, meals and activities excluding lodging. Ask for one main activity each morning, a lunch and rest break, optional afternoons, a rainy-day swap and a cost table for the whole family. Group nearby stops and identify which transport times, child admission rules and opening hours still need checking. Use age bands rather than names or birthdates. Confirm actual prices and availability with providers before booking; the planner produces a draft, not reservations.",
    "links": [
      [
        "/tools/trip-budget",
        "Calculate a trip budget"
      ],
      [
        "/tools/travel-itinerary",
        "Organize the daily itinerary"
      ],
      [
        "/tools/packing-list",
        "Build a family packing checklist"
      ],
      [
        "/agents/winter-road-trip-checklist",
        "Prepare for a winter road trip"
      ]
    ]
  },
  "/make-agent": {
    "heading": "Test your first AI agent with a real example",
    "copy": "Example: create an assistant that turns your weekly grocery budget and pantry list into five dinners and a shopping list. Describe the job, expected output and constraints: two people, $60 total, no peanuts, use pantry items first, ask before substituting an allergy-sensitive ingredient. Create the instructions, copy them into your chosen chat and try a fictional pantry list. Check the budget arithmetic, quantities and allergy constraints; then test with a missing budget to see whether it asks instead of guessing. Edit the instructions if either test fails. Save the prompt for reuse; a recurring run needs scheduling support and confirmation in your chat.",
    "links": [
      [
        "/blog/write-ai-agent-instructions",
        "Write clearer agent instructions"
      ],
      [
        "/blog/test-ai-agent-workflows",
        "Test an AI agent before relying on it"
      ],
      [
        "/automations/weekly-meal-planner",
        "Use a recurring meal plan template"
      ]
    ]
  },
  "/agents/seo-content-gap": {
    "heading": "Example: turn a competitor content gap into a useful page update",
    "copy": "Suppose your bicycle repair page explains prices, while two fictional comparison pages cover appointment preparation but neither answers how long a basic tune-up takes. Ask the agent for a matrix of question, evidence URL or supplied excerpt, coverage, missing information and proposed improvement. Mark the turnaround question as a hypothesis until you confirm demand with actual customer questions or Search Console; publish a realistic answer only after your shop verifies its turnaround range and exceptions. Link to relevant service details instead of copying competitors. A missing topic is not proof of search volume or a ranking opportunity. For an AI search gap, repeat a small set of real customer questions and record the date, engine, exact question, mentioned brands and cited page URLs separately. For example, if a fictional answer to 'How long does a bike tune-up take?' cites a competitor's booking page but omits your shop, inspect whether the cited page actually answers the timing question. If your verified turnaround is 1 to 2 business days for standard work, explain that range and how parts availability can change it. If the cited page is unavailable, mark it unverified. Keep a separate log of Search Console clicks and AI referral visits; a mention without a link is not a citation, and one answer is not a stable ranking. Recheck the same questions after a useful update, not just different questions that favor your brand.",
    "links": [
      [
        "/agents/seo-auditor",
        "Audit the current page"
      ],
      [
        "/agents/content-brief-creator",
        "Turn verified gaps into a content brief"
      ],
      [
        "/blog/ai-agents-for-seo",
        "Read the SEO workflow guide"
      ]
    ]
  },
  "/categories/coding": {
    "heading": "Choose an AI coding assistant for debugging, review or tests",
    "copy": "If a small Python function returns the wrong total, start with the exact error or wrong output, a minimal snippet and the expected result. Use the bug explainer to identify the cause, the coding assistant to propose a minimal fix, then the code review helper and test plan generator to check empty inputs, normal values and edge cases. Remove API keys, private URLs and customer data before sharing code. These are free reusable instructions, not a hosted code runner: run the proposed tests in your own environment and review the diff before applying changes.",
    "links": [
      [
        "/agents/bug-explainer",
        "Explain an error in plain language"
      ],
      [
        "/agents/coding-assistant",
        "Draft a small code fix"
      ],
      [
        "/agents/code-review-helper",
        "Review the proposed change"
      ],
      [
        "/agents/test-plan-generator",
        "Generate a test plan"
      ],
      [
        "/blog/ai-agents-for-coding",
        "Read the coding workflow guide"
      ]
    ]
  },
  "/agents/fictional-character-builder": {
    "heading": "Create an original character sheet and test the voice",
    "copy": "Example: a retired lighthouse keeper who wants to solve a missing-logbook mystery but dislikes asking for help. Ask for a compact character sheet with motive, contradiction, knowledge limits, voice, three sample lines and an opening scene. Test the same character in a friendly exchange and a disagreement; revise any contradictions before reusing the sheet in another scene. Keep fictional facts in a separate continuity note. This prompt creates text instructions for your chat, not a hosted roleplay character or an image.",
    "links": [
      [
        "/agents/story-outline-writer",
        "Turn the character into a story outline"
      ]
    ]
  },
  "/agents/bug-explainer": {
    "heading": "How to ask AI to explain a Python error",
    "copy": "Example: a list contains two items, but your code asks for the item at index 2 and raises IndexError. Share the exact error, a minimal reproducible snippet, Python version, expected result and actual result; remove secrets and private paths. Ask why the error happens, which index values are valid, whether the code should skip missing items or report them, and for a small test covering empty and two-item lists. Run the test yourself before accepting the fix; this assistant does not execute or verify your code.",
    "links": [
      [
        "/categories/coding",
        "Explore coding assistants"
      ]
    ]
  },
  "/agents/book-recommendation": {
    "heading": "Get a spoiler-free reading list based on books you liked",
    "copy": "Example: I enjoy locked-room mysteries with fair clues, little violence and a short reading commitment; I have already read three titles that I will list. Ask for five different books, with author, why each matches those preferences, tone and approximate length if known. Request a mix of close matches and one clearly labeled stretch pick. Verify author and title in a library catalog before borrowing, and ask for edition-specific page counts only when a reliable source is available. Do not request plot twists or current stock unless the chat can check them.",
    "links": [
      [
        "/agents/research-brief-builder",
        "Research a nonfiction reading topic"
      ]
    ]
  },
  "/agents/language-practice": {
    "heading": "Practice a ten-minute conversation with AI",
    "copy": "Example: practice beginner Italian at a train ticket counter. Ask the chat to play the clerk and wait after one short question at a time. After five turns, request two important corrections, three useful phrases and a replay of the same scene with a different destination. Type your answers or use voice only if your chat supports it; check important translations independently. To repeat the exercise daily, confirm a schedule in a compatible chat rather than assuming the prompt runs in the background.",
    "links": [
      [
        "/automations/language-practice-routine",
        "Set up a recurring language practice routine"
      ]
    ]
  },
  "/agents/personal-ai-assistant": {
    "heading": "Plan your day and decide what needs a reminder",
    "copy": "Example: you have three hours of flexible time, a report due at 4 PM, a grocery stop and a call with a friend. Ask for a time-blocked plan, two buffers, the first concrete action and one task to defer if time runs short. Share only the information necessary for the plan. For recurring check-ins or calendar summaries, choose a compatible scheduling template and confirm access and timing in your chat. AIBin supplies instructions and does not read your calendar or send reminders.",
    "links": [
      [
        "/automations/work-priority-planner",
        "Set up a workday priority check-in"
      ],
      [
        "/automations/calendar-day-ahead",
        "Plan tomorrow from your calendar"
      ],
      [
        "/make-agent",
        "Customize your own assistant"
      ],
      [
        "/agents/year-end-reflection-planner",
        "Review your year and plan the next 90 days"
      ]
    ]
  },
  "/agents/ai-tool-selector": {
    "heading": "How to choose an AI assistant for your actual work",
    "copy": "Start with one repeatable task rather than a brand ranking. For example, compare ChatGPT, Claude and Gemini using the same fictional meeting notes: ask for a five-line summary, a list of decisions and action items with owners. Score each result for accuracy, omissions, useful formatting and editing time. Then check your own account for file support, browsing, usage limits, privacy settings and current cost. Do not upload confidential notes until you have verified the provider and your organization's policy. AIBin provides the comparison instructions, not subscriptions or a live benchmark.",
    "links": [
      [
        "/ai-agents-for-chatgpt",
        "Browse ChatGPT workflows"
      ],
      [
        "/ai-agents-for-claude",
        "Browse Claude workflows"
      ],
      [
        "/ai-agents-for-gemini",
        "Browse Gemini workflows"
      ]
    ]
  },
  "/categories/marketing": {
    "heading": "A simple AI marketing workflow for a small business",
    "copy": "Begin with a factual brief: your audience, offer, actual price or availability, channel and one goal. For example, a local bicycle shop could plan a weekend repair-clinic campaign from its confirmed opening hours and service list. Draft a brief, turn it into a calendar, then write and review the captions. Check claims, image rights and any required disclosures before publishing. Keep actual campaign results separate from AI suggestions.",
    "links": [
      [
        "/agents/content-brief-creator",
        "Create the marketing brief"
      ],
      [
        "/agents/content-calendar",
        "Build the posting calendar"
      ],
      [
        "/agents/social-caption-writer",
        "Draft channel-specific captions"
      ],
      [
        "/blog/ai-agent-for-social-media-content",
        "Read the social content workflow"
      ]
    ]
  },
  "/blog/ai-agent-for-social-media-content": {
    "heading": "Turn one approved idea into a scheduled content workflow",
    "copy": "For example, use a confirmed bicycle repair clinic to draft three distinct posts: an announcement with verified event details, a maintenance tip, and a reminder. Ask the calendar assistant for a table with publish date, channel, draft caption, required asset and review status. Only schedule approved items. A posting integration needs separate account access and permissions; copying a prompt into a chat alone does not publish or schedule posts.",
    "links": [
      [
        "/agents/content-calendar",
        "Plan dates and topics"
      ],
      [
        "/agents/social-caption-writer",
        "Generate caption variants"
      ],
      [
        "/social-media-auto-posting",
        "Explore connected posting instructions"
      ]
    ]
  },
  "/agents/content-calendar": {
    "heading": "Example: a one-week content calendar with a review step",
    "copy": "Give the assistant one goal, two channels, three confirmed business facts and the number of posts you can make. Ask for a table with date, channel, topic, draft hook, asset needed and approval status. For example, plan three posts for a fictional bicycle repair clinic without inventing dates, prices or testimonials. Fill in missing facts before approving captions or scheduling publication.",
    "links": [
      [
        "/agents/content-brief-creator",
        "Prepare a factual content brief"
      ],
      [
        "/agents/social-caption-writer",
        "Draft individual captions"
      ],
      [
        "/blog/ai-agent-for-social-media-content",
        "Read the complete workflow"
      ]
    ]
  },
  "/tools/flight-tracker": {
    "heading": "If your flight is delayed or canceled",
    "copy": "Start with your airline's official flight status for your exact flight and travel date. If a storm threatens your trip but the flight is still scheduled, check the airline's official travel advisory for eligible airports, ticket dates, travel dates, rebooking deadline, fare difference and any conditions. A weather waiver is not the same as a cancellation notice or a refund entitlement. Save the advisory and compare alternatives before making a voluntary change. If the airline cancels, check refund and rebooking options separately.",
    "links": [
      [
        "/agents/flight-disruption-help",
        "Get delay and cancellation help"
      ],
      [
        "/tools/cheap-flight-finder",
        "Compare replacement flights"
      ]
    ]
  },
  "/agents/flight-disruption-help": {
    "heading": "Check flight status before rebooking",
    "copy": "Example: a fictional December 23 flight is still scheduled, but the airline issues a weather waiver covering that airport and date. Before changing it, confirm that your ticket qualifies, the change deadline, permitted new travel dates, cabin and fare-difference rules, and whether changing one segment affects the rest of your trip. Compare three choices: keep the flight and monitor notices, use the confirmed waiver, or wait for the airline to cancel. Do not assume a voluntary cancellation is refundable. For flights covered by US Department of Transportation rules, if the airline cancels and you choose not to travel or accept alternative compensation, check the official DOT refund guidance at transportation.gov/individuals/aviation-consumer-protection/refunds. Keep a timestamped record of offers and mark unknown terms CHECK. Do not share booking references or payment details; the assistant cannot rebook or guarantee reimbursement.",
    "links": [
      [
        "/tools/flight-tracker",
        "Look up your flight"
      ],
      [
        "/agents/airport-connection-guide",
        "Calculate the usable connection buffer"
      ],
      [
        "/tools/cheap-flight-finder",
        "Search alternative flights"
      ],
      [
        "/agents/travel-delay-claim-checklist",
        "Organize documented travel delay expenses"
      ],
      [
        "/agents/hotel-cancellation-assistant",
        "Review hotel cancellation and refund options"
      ],
      [
        "/agents/delayed-baggage-claim-checklist",
        "Organize a delayed baggage claim"
      ]
    ]
  },
  "/agents/delayed-baggage-claim-checklist": {
    "heading": "What can I claim when my checked bag is delayed?",
    "copy": "If your checked bag does not arrive, file a mishandled baggage report promptly with the airline, save the confirmation privately, and record the flight arrival and actual bag delivery or pickup times in the same time zone. Under US DOT rules for covered flights, a paid checked-bag fee should be refunded automatically after a report is filed and the bag is significantly delayed (more than 12 hours for domestic flights, more than 15 hours for international flights of 12 hours or less, or more than 30 hours for longer international flights), subject to exceptions. Separately, reasonable, actual and verifiable incidental expenses may be reimbursable even before those thresholds, subject to liability limits. Fictional domestic example: arrival at 2 PM, bag delivered at 6 AM the next day = 16 hours. A $35 paid bag fee is one refund item; $45 in necessary purchases less $10 already reimbursed leaves $35 in documented expenses to request separately, not a guaranteed $70 payout. If a bag is declared lost, organize an itemized contents claim separately. Keep itemized receipts and verify the carrier's claim deadlines; never enter bag tags, claim references or unredacted receipts into an AI chat. Check the official DOT guidance at https://www.transportation.gov/lost-delayed-or-damaged-baggage and your airline's current instructions. AIBin helps organize evidence and draft a follow-up; it cannot track luggage, file a claim or guarantee reimbursement.",
    "links": [
      ["/agents/flight-disruption-help", "Flight disruption help"],
      ["/agents/travel-delay-claim-checklist", "Travel delay insurance checklist"]
    ]
  },
  "/tools/cheap-flight-finder": {
    "heading": "Compare alternatives if travel plans change",
    "copy": "Compare the total price, arrival time, baggage and restrictions before changing your itinerary. For an existing disrupted booking, check your airline's options first rather than assuming you need to buy another ticket.",
    "links": [
      [
        "/agents/flight-disruption-help",
        "Flight disruption help"
      ],
      [
        "/tools/flight-tracker",
        "Check flight status"
      ]
    ]
  },
  "/blog/ai-agent-for-flight-deals": {
    "heading": "Already booked? Track your holiday flight",
    "copy": "Fare alerts are useful before buying a ticket. After booking, check official flight status and use the cancellation assistant if travel is disrupted. A fare-watching template is not a real-time delay alert.",
    "links": [
      [
        "/tools/flight-tracker",
        "Find flight status sources"
      ],
      [
        "/agents/flight-disruption-help",
        "Plan your next steps after a cancellation"
      ]
    ]
  },
  "/how-to/track-cheap-flights": {
    "heading": "After you book",
    "copy": "Check your airline's status page before leaving for the airport. If the flight is delayed or canceled, compare your airline's rebooking options and verify the applicable policy before purchasing a replacement.",
    "links": [
      [
        "/tools/flight-tracker",
        "Flight tracker"
      ],
      [
        "/agents/flight-disruption-help",
        "Flight delay and cancellation help"
      ]
    ]
  },
  "/blog/ai-agent-for-online-shopping": {
    "heading": "From a holiday deal to a return deadline",
    "copy": "Save the exact model and verified price in your watchlist before buying. If you purchase, check the retailer's holiday return policy and whether the window starts on purchase or delivery. Record the deadline separately; a saved quote is not a background price alert.",
    "links": [
      [
        "/tools/price-watchlist",
        "Save a target price"
      ],
      [
        "/tools/return-deadline",
        "Calculate your return deadline"
      ],
      [
        "/automations/product-deal-watcher",
        "Set up a recurring price check"
      ]
    ]
  },
  "/how-to/find-cheapest-product": {
    "heading": "Keep track of prices and returns",
    "copy": "Save the quote you actually found, check it against your target price and confirm the seller's return terms. After buying, calculate the date using the applicable policy rather than assuming every retailer offers the same window.",
    "links": [
      [
        "/tools/price-watchlist",
        "Price watchlist"
      ],
      [
        "/tools/return-deadline",
        "Return deadline calculator"
      ]
    ]
  },
  "/tools/product-finder": {
    "heading": "Found a product? Keep the deal useful",
    "copy": "Compare verified delivered prices for the same model and condition. Save the observed quote for later, and check the seller's return terms before purchasing.",
    "links": [
      [
        "/tools/price-watchlist",
        "Save a price to your watchlist"
      ],
      [
        "/tools/return-deadline",
        "Calculate a return date"
      ],
      [
        "/tools/price-compare",
        "Compare total costs"
      ]
    ]
  },
  "/tools/price-compare": {
    "heading": "Compare more than the total price",
    "copy": "Check whether the seller, warranty, delivery date and return terms are equivalent. A cheaper quote with a restrictive return policy may not be the better deal.",
    "links": [
      [
        "/tools/price-watchlist",
        "Save the observed price"
      ],
      [
        "/tools/return-deadline",
        "Check the return window"
      ]
    ]
  },
  "/tools/discount-calculator": {
    "heading": "Before buying a discounted item",
    "copy": "Confirm whether the coupon applies, whether the item is final sale and whether a holiday return window changes the normal policy. Save the verified price and calculate your deadline after purchasing.",
    "links": [
      [
        "/tools/price-watchlist",
        "Save the verified quote"
      ],
      [
        "/tools/return-deadline",
        "Return deadline calculator"
      ],
      [
        "/agents/gift-card-spending-planner",
        "Plan spending with gift card balances"
      ]
    ]
  },
  "/tools/price-watchlist": {
    "heading": "Manual watchlist or recurring price alert?",
    "copy": "This browser tool compares the quote you enter with your target and stores inputs on your device if you choose to save them. To request recurring checks, use the separate scheduling template in a compatible chat and confirm the task there. After buying, check the actual return deadline.",
    "links": [
      [
        "/automations/product-deal-watcher",
        "Set up a recurring price check"
      ],
      [
        "/tools/return-deadline",
        "Calculate a return deadline"
      ]
    ]
  },
  "/agents/holiday-return-planner": {
    "heading": "Example: sort gift returns by the verified deadline",
    "copy": "Suppose two fictional gifts have different terms. Store A confirms a fixed January 12, 2027 deadline for an eligible gift. Store B has a 30-day window from delivery, but the delivery date is missing. Put Store A on the action list and mark Store B CHECK until you find the date. For each gift keep the receipt status, seller, item exceptions, expected refund method and whether the item must be shipped or received by the deadline. US holiday 2026 policy snapshot, checked December 21, 2026: Amazon lists January 31, 2027 for most eligible purchases from November 1 to December 31, with Apple-branded products due January 15 instead (https://www.aboutamazon.com/news/retail/amazon-holiday-return-policy). Best Buy lists January 15, 2027 for most eligible purchases from October 30 to December 31, but device contracts, decorations and membership terms can differ (https://www.bestbuy.com/site/help-topics/return-exchange-policy/pcmcat260800050014.c?id=pcmcat260800050014). Target lists January 8, 2027 for qualifying Apple and Beats products and unlocked or prepaid phones, and January 24 for qualifying other electronics and entertainment purchases made November 1 to December 24 (https://corporate.target.com/press/fact-sheet/2026/11/holiday-shopping-information). For a fictional set of eligible December 12 purchases, handle the Target Apple gift first, then a standard Best Buy gift, then a non-Apple Amazon gift. Confirm the exact item, seller, receipt and current policy before using those dates; keep order numbers and payment details out of the chat. Returning a gift as the recipient? Amazon explains its gift-return process at https://www.aboutamazon.com/news/retail/amazon-gift-return: use the order number from the gift receipt only in Amazon's official Returns Center. If the gift was not marked as such, request a digital gift receipt or contact support; do not ask for the giver's login. Eligible recipient refunds are issued as Amazon.com gift card credit, not cash. Fictional example: a $40 eligible Amazon gift may result in $40 gift card credit rather than $40 back to your card; verify fees and eligibility first. For a gift from an unknown retailer without a receipt, ask about exchange or merchandise credit, and mark the outcome CHECK until the store confirms it. If a refund has not arrived, record the return confirmation and retailer-promised refund date before contacting the retailer. Check the official merchant policy before relying on a date. The planner organizes your instructions in a compatible AI chat; it does not initiate a return or send reminders.",
    "links": [
      [
        "/tools/return-deadline",
        "Calculate a confirmed calendar-day window"
      ],
      [
        "/agents/missing-package-claim-checklist",
        "Get help with an order that never arrived"
      ]
    ]
  },
  "/tools/return-deadline": {
    "heading": "How to calculate a holiday return deadline",
    "copy": "Enter the date that the retailer's policy uses, such as purchase or delivery, and the stated number of calendar days. Some stores use a fixed holiday deadline, different start-day conventions, exclusions or final-sale rules; use the policy's exact date instead when one is specified. Check whether the item must be shipped, received or brought to a store by that date. For example, if a policy starts on December 18, 2026 and allows 30 days after that date, the calculator gives January 17, 2027; if the start date counts as day one, check whether January 16 applies instead. A verified fixed holiday deadline overrides this simple calculation. Keep the gift receipt, seller and item exceptions in a separate checklist. This calculator does not verify policies or send reminders.",
    "links": [
      [
        "/agents/holiday-return-planner",
        "Organize multiple gift returns"
      ],
      [
        "/blog/ai-agent-for-online-shopping",
        "Holiday shopping and deal checklist"
      ],
      [
        "/tools/price-watchlist",
        "Save a product quote"
      ]
    ]
  },
  "/automations/product-deal-watcher": {
    "heading": "Start with a saved price",
    "copy": "Use your actual observed quote and the exact model to set a realistic target. Review a returned offer and seller policy before buying; after purchase, use the applicable return window.",
    "links": [
      [
        "/tools/price-watchlist",
        "Save your observed quote"
      ],
      [
        "/tools/return-deadline",
        "Calculate the return date"
      ]
    ]
  },
  "/automations/flight-price-watcher": {
    "heading": "Before and after booking",
    "copy": "Use the one-time flight finder to establish a comparable baseline. Example: two round-trip tickets at $180 each plus $40 per person for a checked bag total $440; two tickets at $205 each with bags included total $410. Compare the same dates, cabin, passenger count and baggage allowance, and ask for the total price, source link and observation time. Set a target for the entire party, not a per-person headline fare. These are illustrative prices, not live quotes. AIBin provides the alert instructions; your AI chat must support and confirm scheduling, otherwise check manually. After you book, use official flight status sources and the disruption assistant instead of a fare alert.",
    "links": [
      [
        "/tools/cheap-flight-finder",
        "Compare initial fares"
      ],
      [
        "/tools/flight-tracker",
        "Check flight status"
      ],
      [
        "/agents/flight-disruption-help",
        "Get rebooking guidance"
      ]
    ]
  },
  "/categories/shopping": {
    "heading": "Compare prices and avoid missed returns",
    "copy": "Search for the exact product, check total costs, save an observed price, then check the applicable return window after buying.",
    "links": [
      [
        "/tools/product-finder",
        "Find a product"
      ],
      [
        "/tools/price-watchlist",
        "Save a target price"
      ],
      [
        "/tools/return-deadline",
        "Return deadline calculator"
      ]
    ]
  },
  "/agents/weekend-getaway": {
    "heading": "Compare three weekend trips before committing",
    "copy": "Example: ask for three two-night destinations within a three-hour drive of your departure city, with a $500 total budget for two adults and a preference for museums and easy walks. Request a table of estimated drive time, lodging range, activities, total cost and a rainy-day alternative. If your chat can browse, ask for dated official sources for opening hours and closures; otherwise mark them as unverified. Once you choose a destination, enter your actual quotes in the trip budget calculator and your chosen stops in the itinerary planner. This agent does not book travel.",
    "links": [
      [
        "/tools/trip-budget",
        "Estimate the total weekend cost"
      ],
      [
        "/tools/travel-itinerary",
        "Organize your selected stops"
      ],
      [
        "/tools/road-trip-cost",
        "Estimate driving costs"
      ]
    ]
  },
  "/tools/travel-itinerary": {
    "heading": "Make a flexible two-day itinerary from your own stops",
    "copy": "Example: enter a destination, two days and five stops such as a museum, market, park, cafe and viewpoint, each on its own line. The browser tool distributes your list across days; it does not research new attractions or optimize a route. Check map links, actual opening hours and distances before rearranging stops. Leave time for transport and meals. If you have not picked a destination yet, use the weekend getaway assistant first; estimate costs separately.",
    "links": [
      [
        "/agents/weekend-getaway",
        "Find weekend destinations"
      ],
      [
        "/tools/trip-budget",
        "Estimate the itinerary budget"
      ],
      [
        "/tools/packing-list",
        "Create a packing checklist"
      ]
    ]
  },
  "/tools/trip-budget": {
    "heading": "Calculate a two-night trip budget per person",
    "copy": "Example: two travelers, two nights, $100 round-trip transport per person, $150 total lodging per night, $40 food per person per day and $60 activities and local transport per person. The estimate is $860 total, or $430 each, including three food days. Enter your own confirmed quotes; allow separately for taxes, fees and contingencies if not included. The calculator does not fetch prices or convert currencies. Use the same currency for every input.",
    "links": [
      [
        "/tools/road-trip-cost",
        "Estimate fuel before entering transport"
      ],
      [
        "/tools/travel-itinerary",
        "Plan the days"
      ],
      [
        "/tools/bill-split",
        "Split a shared meal or expense"
      ]
    ]
  },
  "/tools/bill-split": {
    "heading": "Split a shared restaurant bill including tax and tip",
    "copy": "Example: enter an $80 subtotal, $5 tax, 20% tip and four people. The tip is calculated on the subtotal ($16), so the total is $101 and the equal share is $25.25 each. If service is already included, enter zero additional tip unless your group chooses otherwise. For unequal orders or multiple currencies, calculate the appropriate shares separately; this tool is an equal-split calculator, not an expense ledger.",
    "links": [
      [
        "/tools/trip-budget",
        "Estimate a group trip budget"
      ],
      [
        "/tools/road-trip-cost",
        "Calculate shared fuel costs"
      ]
    ]
  },
  "/agents/business-name-ideas": {
    "heading": "Shortlist business names and check them before launch",
    "copy": "Example: describe a fictional neighborhood plant shop with a friendly tone, easy pronunciation and no personal names. Ask for 12 distinct candidates grouped by descriptive, invented and evocative names, with a reason and possible confusion for each. Shortlist three and check spelling, search results, relevant trademark registers, business registries and registrar availability separately. An available domain does not mean the name is legally clear; this prompt does not verify availability or provide legal clearance. Test the shortlist with potential customers before investing in branding.",
    "links": [
      [
        "/agents/small-business-plan",
        "Turn the idea into a first business plan"
      ],
      [
        "/agents/research-brief-builder",
        "Record naming research and evidence"
      ]
    ]
  },
  "/automations": {
    "heading": "How to set up a recurring AI task",
    "copy": "Choose a template, add your goal, schedule and notification preference, and confirm the task in your AI chat. Examples include a verified fare under your target, a new job posting that matches your criteria or a weekly meal plan. If the provider cannot schedule or access current sources, run a one-time check instead. AIBin supplies instructions, not background monitoring.",
    "links": [
      [
        "/automations/flight-price-watcher",
        "Flight price watcher"
      ],
      [
        "/automations/product-deal-watcher",
        "Product deal watcher"
      ],
      [
        "/automations/job-opening-scout",
        "Job opening scout"
      ]
    ]
  }
});
export function workflowContent(url,esc){
 const example=url.startsWith('/automations/')?recurringExamples[url.slice('/automations/'.length)]:null;
 const workflow=taskWorkflows[url];if(!example&&!workflow)return '';
 const exampleHtml=example?'<h2>Example request for your AI chat</h2><p>'+esc(example)+'</p><p class="muted">Illustrative request. Confirm the schedule, access and notification preferences in your chosen chat before relying on recurring checks.</p>':'';
 const linksHtml=workflow?'<h2>'+esc(workflow.heading)+'</h2><p>'+esc(workflow.copy)+'</p><p>'+workflow.links.map(([path,label])=>'<a href="'+esc(path)+'">'+esc(label)+'</a>').join(' · ')+'</p>':'';
 return '<section class="related-section" data-task-workflow>'+exampleHtml+linksHtml+'</section>';
}
