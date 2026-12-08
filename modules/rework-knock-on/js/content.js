/* G&O Springs — Getting it Right First Time: Rework and its Knock-on Effect. Content.
   Check facts (tools, pass criteria, 3,650-3,680 free length, "If in doubt, ask your supervisor") come from the
   G&O SOP "Squaring and Gauging Springs". The scuffs check comes from the L&D brief, not the SOP.
   Scenarios, knock-on consequences, game story and counters are module-authored and illustrative. */
window.GO_CONTENT = {
  rft: [
    { t: "What is rework?", b: "Rework is when a spring has to go back and be worked on again because it wasn't right the first time it was checked." },
    { t: "Right first time", b: "Every check done properly at your station, before the spring moves on. The spring goes through once, and it passes." },
    { t: "Why it matters at G&O", b: "G&O makes precision springs for aerospace. Each spring has to pass dimensional inspection, seat correctly and hold as designed." },
    { t: "It's not about blame", b: "Anyone can miss something when it's busy. The aim is to catch it at your station, where it's quickest to put right. If in doubt, ask your supervisor." }
  ],
  checks: [
    { k: "sq", t: "Is it square?", tool: "Square gauge", how: "Stand the spring upright against the square gauge. Check both ends.", good: "The gaps at both ends are within the square tolerance. The spring stands square and stable.", bad: "Open the relevant end again (V-tool on the press, then the red-handled pliers) and recheck." },
    { k: "id", t: "ID (internal diameter)", tool: "ID drop-through gauge", how: "Pass the gauge through the spring. Do not force it.", good: "The gauge passes freely through the spring.", bad: "The ID is too small. Adjust the spring further, or set it aside." },
    { k: "od", t: "OD (outer diameter)", tool: "Digital vernier calipers", how: "Set the calipers to the maximum allowed outer diameter, then measure the spring OD.", good: "The OD is within the specified limit (not oversized).", bad: "Open the relevant end again and repeat the adjustment and check." },
    { k: "fl", t: "Free length", tool: "Digital vernier calipers", how: "Measure the free length of the spring with the calipers.", good: "Within 3,650 to 3,680, as per the current drawing. Ideally bang on. Confirm the units and exact limits on the current drawing.", bad: "Open the relevant end again and repeat the adjustment and check." },
    { k: "dw", t: "Is it to spec?", tool: "The current drawing", how: "Check your readings against the current drawing and specification, not memory or the last job.", good: "Square, ID, OD and free length all match the current drawing.", bad: "Don't send it on. If in doubt, ask your supervisor." },
    { k: "sc", t: "Any scuffs?", tool: "Your eyes, in good light", how: "Look over the coils and both ends for scuffs, marks or damage.", good: "A clean, undamaged spring.", bad: "Don't send it on. Set it aside and ask your supervisor." }
  ],
  chain: [
    { t: "Quality rejects the spring", b: "For example, it isn't square. It can't go any further." },
    { t: "It travels back to the spring maker", b: "Another trip across the factory floor, and more handling." },
    { t: "The spring maker stops to rework it", b: "Open the end again, take the set, adjust. Whatever they were working on now waits." },
    { t: "Every check is done again", b: "Square at both ends, ID, OD, free length and the surface. One fix can affect another measurement." },
    { t: "Back through quality", b: "It joins the queue to be inspected again." },
    { t: "The batch and the order wait", b: "Until every spring passes, the batch can't move on. Other work and customer orders are held up behind it." }
  ],
  checklist: [
    { q: "Which tool do you use to check the OD?", o: ["Digital vernier calipers", "ID drop-through gauge", "Square gauge"], c: 0, ok: "Right. Set the calipers to the maximum allowed OD.", no: "Not that one. The OD is measured with the digital vernier calipers." },
    { q: "What does a pass on the ID gauge look like?", o: ["It goes through if you push hard", "It drops through freely", "It sits on top of the spring"], c: 1, ok: "Yes. It must pass freely. Never force it.", no: "No. The gauge must pass freely. If it doesn't, the ID is too small." },
    { q: "Free length reads 3,672. Pass or fail?", o: ["Pass", "Fail"], c: 0, ok: "Pass. It's inside 3,650 to 3,680.", no: "Look again: 3,672 is inside 3,650 to 3,680, so it passes." },
    { q: "On the square gauge, how many ends do you check?", o: ["Just the top end", "Both ends"], c: 1, ok: "Both. The gaps at both ends must be within the square tolerance.", no: "Not quite. You check both ends." },
    { q: "You spot a scuff on a coil. What do you do?", o: ["Send it on, it's only cosmetic", "Don't send it on. Set it aside and ask your supervisor"], c: 1, ok: "Exactly. Don't pass a problem down the line.", no: "Don't send it on. Set it aside and ask your supervisor." }
  ],
  /* Game: Follow the spring. at = station the spring is at; mv = move after the stage (from, to, leg index, rework leg?).
     add = counters added on arrival {h: times handled, s: rework steps, w: other work waiting (illustrative)} */
  stages: [
    { at: "sm", tag: "Stage 1 of 6", t: "Spring maker: the spring is made", story: "You've just coiled a new spring. Before it leaves your station, show you know what it's measured against.",
      add: { h: 1 },
      prompts: [
        { q: "What do you check every reading against?", o: ["The current drawing and specification", "The last spring you made", "What looks about right"], c: 0, e: "Right. Always follow the current drawing and quality procedures.", w: "Not that. Always check against the current drawing and specification." }
      ],
      mv: { to: "ht", leg: 0, l: "Take it to heat treatment" } },
    { at: "ht", tag: "Stage 2 of 6", t: "Heat treatment", story: "The spring has been through heat treatment. After this, the ends are ground (end grinding).",
      add: { h: 1 },
      prompts: [
        { q: "Why does the spring need squaring and gauging after end grinding?", o: ["Grinding makes it slightly shorter and is done at an angle, so the ends need correcting to seat properly", "It doesn't. It's ready to go to the customer", "To make it look tidy"], c: 0, e: "Yes. Squaring and gauging corrects the ends so they seat properly, the spring passes inspection and the load values fall in the green range.", w: "Not quite. Grinding shortens the spring slightly and is done at an angle, so the ends need correcting." },
        { q: "Where does the spring go next?", o: ["Back to the spring maker for squaring and gauging", "Straight to quality", "Straight to the customer"], c: 0, e: "Right. Back to the spring maker.", w: "No. It goes back to the spring maker for squaring and gauging first." }
      ],
      mv: { to: "sm", leg: 1, l: "Take it back to the spring maker" } },
    { at: "sm", tag: "Stage 3 of 6", t: "Spring maker: squaring and gauging", story: "Time to square and gauge the spring before quality sees it.",
      add: { h: 1 },
      prompts: [
        { q: "The ID gauge won't drop through. What do you do?", o: ["Push it through, it's nearly there", "Don't force it. The ID is too small, so adjust further or set it aside", "Send it to quality to decide"], c: 1, e: "Correct. Forcing it hides the problem and can damage the spring.", w: "No. Never force the ID gauge. If it won't drop through, the ID is too small: adjust further or set it aside." },
        { q: "Quality are waiting for the batch. The first end looked fine on the square gauge. What do you do?", o: ["Check the second end on the square gauge too", "Send it. The first end was fine, so the other will be"], c: 0, rush: true,
          e: "That's the right call. But in this run-through, the second end gets skipped to save time. Let's see what that costs.", w: "That's what happens in this run-through. The second end isn't checked. Let's see what that costs." }
      ],
      mv: { to: "q", leg: 2, l: "Take it to quality" } },
    { at: "q", tag: "Stage 4 of 6", t: "Quality: REJECTED", reject: true, story: "Quality stand the spring on the square gauge. The gap at the bottom end is outside the square tolerance. Not square. Rejected.",
      add: { h: 1, s: 1, w: 2 },
      prompts: [
        { q: "What happens to the spring now?", o: ["It goes back to the spring maker for rework, is rechecked, then goes through quality again", "Quality fix it themselves", "It ships anyway, it's only slightly out"], c: 0, e: "Right. That's the rework loop, and it all takes time.", w: "No. A rejected spring goes back to the spring maker for rework, is rechecked and goes back through quality." },
        { q: "Which of these are knock-on effects of this reject? Pick all that apply.", m: true, o: ["Another trip and more handling", "More risk of a knock or scuff while it's moved", "Other work waits while it's reworked", "The batch and customer order are held up", "Nothing much, it's only one spring"], c: [0, 1, 2, 3], e: "All four. One missed check, and the whole batch feels it.", w: "Not quite. The first four are all knock-on effects. One spring can hold up a whole batch." }
      ],
      mv: { to: "sm", leg: 3, rw: true, l: "Send it back for rework" } },
    { at: "sm", tag: "Stage 5 of 6", t: "Spring maker: rework", story: "The spring is back on your bench. Your own work goes on hold while you put it right.",
      add: { h: 1, s: 2, w: 2 },
      prompts: [
        { q: "How do you put the out-of-square end right?", o: ["Open the pitch with the V-tool on the press, take the set with the red-handled pliers, then recheck on the square gauge", "Bend it by hand until it looks straight", "Grind the end again"], c: 0, e: "Right. Then recheck it on the square gauge.", w: "No. Open the pitch with the V-tool, take the set with the red-handled pliers, then recheck on the square gauge." },
        { q: "The end is fixed. Which checks do you do before it goes back to quality?", o: ["Just the square gauge", "All of them: square at both ends, ID, OD, free length, against the drawing, and no scuffs", "None, quality will check it"], c: 1, e: "Correct. Only when every check is acceptable is it ready for inspection.", w: "Not enough. Adjusting an end can change other measurements, so do every check again." }
      ],
      mv: { to: "q", leg: 4, rw: true, l: "Take it back to quality" } },
    { at: "q", tag: "Stage 6 of 6", t: "Quality: PASSED", pass: true, story: "Square at both ends, ID passes freely, OD within the limit, free length inside 3,650 to 3,680. Passed. Finally.",
      add: { h: 1, s: 1, w: 1 },
      prompts: [
        { q: "What would have stopped all of this?", o: ["Checking both ends on the square gauge before it left the spring maker", "Quality checking harder", "Nothing, rework is normal"], c: 0, e: "Exactly. One check at the right time, right first time.", w: "Not really. It was one skipped check at the spring maker. Doing every check before it moves on is what stops rework." }
      ] }
  ],
  waitLabels: ["On track", "Batch waiting", "Other work queuing", "Held up", "Orders delayed"],
  quiz: [
    { q: "What is rework?", o: ["Doing a job again because it wasn't right first time", "A normal step every spring goes through", "Checking a spring twice to be extra sure", "Cleaning a spring before it's packed"], c: 0, e: "Rework is going back to put right something that wasn't right first time." },
    { q: "Before measuring the OD, what do you set the digital vernier calipers to?", o: ["The maximum allowed outer diameter", "Zero", "The free length", "The ID"], c: 0, e: "Set the calipers to the maximum allowed outer diameter, then measure. It must not be oversized." },
    { q: "The ID drop-through gauge won't pass through the spring. What should you do?", o: ["Don't force it. The ID is too small, so adjust further or set it aside", "Push it firmly until it goes through", "Try the gauge from the other end and push harder", "Send it on and let quality decide"], c: 0, e: "Never force the ID gauge. It must drop freely." },
    { q: "What is the free length target in the SOP?", o: ["3,650 to 3,680, as per the current drawing (confirm units and limits on the drawing)", "3,600 to 3,700", "Anything close to 3,650", "3,680 to 3,700"], c: 0, e: "3,650 to 3,680, ideally bang on. Always confirm units and exact limits on the current drawing." },
    { q: "Quality rejects a spring for not being square. What happens?", o: ["It goes back to the spring maker for rework, is rechecked and goes back through quality", "It's sent to the customer with a note", "Quality bend it straight", "It's put back in the tray with the good ones"], c: 0, e: "That's the rework loop: back, rework, recheck, re-inspect." },
    { q: "Which of these is a knock-on effect of rework?", o: ["All of these", "Extra trips and handling, with more risk of damage", "Other work waits while the spring is reworked", "The batch and customer orders are held up"], c: 0, e: "All of them. One reject affects more than one spring and more than one person." },
  ]
};
