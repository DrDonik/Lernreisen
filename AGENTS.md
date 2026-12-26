# Purpose
Interactive learning journeys ("Lernreisen") for second graders who still read slowly, used on an iPad as a home screen app. Each journey lives in its own folder and works on its own. GitHub Pages publishes `main` automatically, so everything merged is live for the children.

# Implementation Guidelines
1. Never jump straight to implementation. Always present your plan and the resulting experience from the child's point of view first and deliberate with the person requesting the change. Only implement when the requester explicitly states you should. This includes small corrections, such as a wrong audio clip.
2. All text for children and parents is in Swiss Standard German (ss, never ß).
3. `wald/index.html` is generated. Edit `wald/index.tpl.html` or `wald/content.py`, run `python3 wald/build.py`, and commit the result.
4. The repository is public. Never commit school worksheets, a child's name or private email addresses.
5. Run `python3 check.py` before every push. CI runs the same script as `build`. It cannot check paths that JavaScript assembles at runtime, nor whether a clip says the right thing.

# Pull Requests
Every change reaches `main` through a pull request. Write the body in German, but trigger auto-closing of issues with an English keyword: name every issue the PR finishes on its own `Closes #123` line at the end of the body.

Coderabbit does not review this repository automatically (it has fewer than 10 stars), so you must trigger every review yourself: after opening the PR, add a comment containing exactly `@coderabbitai review`. Retrigger the review after every push, documentation included, since every push dismisses the approval (edits to the PR title or body are not pushes and need none). Coderabbit reviews at most once per hour, so bundle changes into few pushes. A trigger inside that window is not run: Coderabbit edits its acknowledgement of the trigger to "Action not completed: Review rate limited", and its summary comment at the top of the PR into a "Review limit reached" notice naming the wait. The trigger is dropped, not queued.

As an exception to guideline 1, fix no-brainer feedback directly; discuss anything that is a judgement call with the requester instead of deciding it on your own. Answer every Coderabbit thread whose suggestion was declined: Coderabbit approves only once all its threads are resolved, and lists any that are not in an "Automatic approval withheld" notice in its summary comment. Resolve a declined thread only after the requester has agreed to decline it.

Enable auto-merge (squash) on the PR right after opening it. The ruleset on `main` requires an approving review and a green `build`, and dismisses the approval on every push. Coderabbit's approval is that review, so the PR merges by itself once the review round is done; nobody merges by hand.

Do not rely on PR events reaching you. After every trigger, schedule a check-in with `send_later`: 10 minutes after the trigger, or a minute past the wait a rate-limit notice names. On the check-in, read the PR: merged means done; no reaction from Coderabbit to the trigger means it was lost, so trigger once more; a rate-limit notice means trigger again once it has run out; requested changes mean fixing and discussing as above; a failed `build` means finding its cause and fixing it, or reporting the blocker to the requester. Schedule a new check-in after each step until the PR has merged or waits on the requester.

Coderabbit does not review audio, images or the generated `wald/index.html`. Listen to or look at new media yourself before opening the PR.
