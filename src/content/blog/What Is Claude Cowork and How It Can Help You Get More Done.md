---
title: How to Test Claude Cowork with Five Invoices
postSlug: what-is-claude-cowork-and-how-it-can-help-you-get-more-done
tags:
  - ai
  - claude
  - cowork
  - productivity
  - automation
  - knowledge-work
description: "Try Claude Cowork with two practice folders. Spot duplicate invoices, flag missing dates and see whether a colleague can repeat the task without help."
published: true
created: 2026-03-28T22:22:00
updated: "2026-12-19T15:58:33Z"
---

Five files land in the invoice folder. By the time you open it, someone has already forwarded one of them a second time.

You ask Claude Cowork for a payment list. It gives you five neat rows, each with a supplier, an invoice number and an amount. Every amount matches the document it came from. The list could still get a supplier paid twice.

That’s where I’d start a Cowork workshop. Give people a task where **a perfectly accurate transcription can produce the wrong decision**. Then give the folder to someone who missed the workshop.

## What Claude Cowork does

Cowork lets you give Claude a task involving files, ask it to work through several steps and get back a document or spreadsheet you can inspect. For this exercise the job is to reconcile invoices. The deliverable is a draft for a reviewer. Nobody gets paid.

<span id="how-it-differs-from-claude-code"></span>

If you already use [Claude Code](/posts/how-to-use-claude-code/), the difference you’ll notice here is the starting point. Instead of opening a development environment, a finance colleague can start with a folder and describe the document they need. The hard part is agreeing what counts as an invoice.

<span id="safety-and-control"></span>

A word about access before you start. Choosing a local folder gives the app access to files on your computer. Cowork can process them in the cloud. Read [Anthropic’s current guidance on Cowork and permissions](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) and check your organization’s data rules before using real records. The files below contain only invented suppliers and amounts.

## A first run you can check

<span id="getting-started"></span>
<span id="what-it-can-actually-do"></span>
<span id="document-processing-at-scale"></span>
<span id="the-operations-manager"></span>

[Download the first practice folder](/exercises/cowork-invoices-a.zip) and unzip it. It contains five small text files. You can also follow along with a pencil using the table below.

| File   | Supplier      | Invoice | Amount | Due date |
| ------ | ------------- | ------- | -----: | -------- |
| 01.txt | Juniper Paper | JP-41   |    €80 | 12 May   |
| 02.txt | East Quay     | EQ-17   |   €120 | 16 May   |
| 03.txt | Juniper Paper | JP-42   |    €80 | 19 May   |
| 04.txt | East Quay     | EQ-17   |   €120 | 16 May   |
| 05.txt | North Lamp    | NL-08   |    €45 | Missing  |

Start a fresh task. Use only the extracted practice folder. Leave email, browser access and accounting integrations out of the exercise. Ask for the result in the conversation so you can compare it with the original files.

> Prepare a draft invoice register from these five files. Show the supplier, invoice number, amount, due date and source filename for every entry. Flag possible duplicates and explain how you matched them. Keep missing information blank. Show the total for distinct invoices separately from anything ready for review. Leave all files unchanged. Do not send, approve or pay anything.

If the task asks to open another folder or connect a service, stop and work out why. Everything it needs is in those five files.

## The two €80 invoices are the catch

<span id="file-organization-and-management"></span>

The easy mistake is to add everything. That gives you €445. A more interesting mistake is to remove every repeated amount. Now a legitimate €80 invoice has disappeared.

I’d ask the reviewer to point to the two documents that justify each decision. East Quay’s EQ-17 appears in both 02.txt and 04.txt. Keep both filenames against one entry. Juniper Paper issued two different invoices, JP-41 and JP-42. Keep both entries.

That leaves **four distinct invoices worth €325**. North Lamp’s €45 belongs in that total. Its due date is unknown. If the review policy requires a date, the remaining three complete entries add up to €280. The reviewer still needs to confirm the duplicate before releasing anything.

Supplier and invoice number are a useful starting point for this exercise. In a real ledger, two documents with the same identifier and different amounts might be a correction, a credit note or an error. Hold the pair for a person to resolve. Deleting a file would destroy the evidence.

## Now leave the room

<span id="your-day-augmented-real-scenarios"></span>
<span id="the-productivity-multiplier-why-this-is-a-massive-opportunity"></span>

Here’s the part of the rollout I care about most. The colleague who enjoys experimenting has already learned the task. The next person may have missed the session because they were busy closing the books.

Give the first colleague one job. Write a short handoff explaining how to open the folder, what makes an invoice distinct, which exceptions to flag and where to stop. Ask them to include one worked example. Then have them step away.

[Download the second practice folder](/exercises/cowork-invoices-b.zip). Give your colleague the new folder and the handoff. Let them choose their words. If they get stuck, write down the question before offering help. “Which folder can I share?” needs a different fix from “Does a repeated number mean a duplicate?”

<details>
<summary>Open the answer key after the second run</summary>

<p>Two suppliers both used number 104. Cedar Press and Harbour Print are separate suppliers, so keep both. Files 02.txt and 05.txt are copies of Harbour Print’s invoice. Cedar Press invoice 105 is missing its due date.</p>

<p>Five files represent four distinct invoices worth €300. Three have a due date and total €225. The €75 exception stays visible. Check that the draft names the files behind each decision and leaves the originals untouched.</p>
</details>

On the next reporting cycle, check whether the colleague can repeat the task, which decisions still need correcting and whether the reviewer can trace each entry back to a file. Count the time spent checking and fixing the draft alongside the time spent preparing it. If people go back to doing it manually, ask which step made that easier.

## When to connect another tool

<span id="the-dispatch-feature-work-while-youre-away"></span>
<span id="projects-context-that-persists"></span>
<span id="plugins-and-integrations"></span>
<span id="browser-automation"></span>
<span id="desktop-control"></span>

Save the instructions with the project when the team agrees on the rules. A recurring task is useful once someone owns the exceptions. Giving the assistant access to a shared mailbox adds a different decision. Which messages may it read, where may it save attachments and who can change those permissions?

For a first integration, I’d let it prepare a draft in a review folder and keep the accounting system out of reach. If the team later wants the assistant to submit anything, [work through what happens when the service stops answering](/posts/after-the-browser/) before granting that permission.

<span id="the-consultant"></span>
<span id="the-researcher"></span>
<span id="the-marketing-manager"></span>
<span id="research-and-report-generation"></span>
<span id="presentations-and-visual-documents"></span>
<span id="where-it-fits-in-the-ai-landscape"></span>

You can use the same test for a research summary or a client presentation. Give the assistant two versions of a source document. Can the next reader tell which one it used, and why?

The most useful result of the second run might be a single line someone adds to the guide. _Two suppliers can use the same invoice number._ That line is what the first person knew and the second person needed. It’s also where I’d start [the next round of team training at Kyrolabs](https://kyrolabs.com/#training).
