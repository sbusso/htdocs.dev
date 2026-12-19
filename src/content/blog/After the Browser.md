---
title: After the Browser
author: Stephane Busso
description: "An AI agent submits an order and the reply disappears. Design an API that can check status, prevent duplicate orders and hand uncertainty to support."
published: true
tags:
  - harness
  - agent
created: 2026-04-24T17:37
cover:
updated: "2026-12-19T15:58:33Z"
---

Your assistant places an order for a replacement laptop. The connection drops before it gets a reply.

“Should I try again?”

It sounds like a reasonable question until you picture two laptops arriving at reception.

In a browser, you’d probably open your order history. You might check your email for a receipt. You have a mental model of what happened, where to look for evidence and when to call support. What did you give the agent besides a button marked _Place order_?

## The missing screen

<span id="the-agent-is-a-user-agent"></span>

I keep coming back to the old HTTP term _user agent_. A browser makes requests on your behalf. An AI assistant can do that too, with one important difference. It often has to decide what to do next from a handful of tool responses.

Here’s a little design exercise. Take away the order history, the confirmation page and the reassuring grey button that disables itself after you click. Give the assistant the same purchasing authority the employee had. Can it still work out whether the order went through?

If the only tool you exposed was the one that spends money, the answer is probably no.

## One order, two different kinds of evidence

<span id="what-to-build-now"></span>

I’d draw this sequence with the product owner, an engineer and the person who deals with duplicate orders. These are illustrative identifiers for a test system.

| Step | What happened                                                   | What the assistant knows                     |
| ---- | --------------------------------------------------------------- | -------------------------------------------- |
| 1    | A buyer approves one laptop for request R17.                    | The approved item, quantity and limit.       |
| 2    | The assistant submits R17. The order service records order O42. | It sent R17.                                 |
| 3    | The reply is lost.                                              | The outcome is unknown.                      |
| 4    | The assistant looks up R17 using a read-only tool.              | O42 exists and matches the approved request. |
| 5    | The assistant returns the order reference to the buyer.         | No second order is needed.                   |

The most important row is the third. **A timeout describes the connection. It tells you nothing conclusive about the order.**

A trace can show that the request reached the service. It might even show how long the service spent handling it. For the answer the buyer needs, go to the system that records orders.

### When a retry is safe

Give the approved purchase a durable request identifier before the first attempt. Carry it through the assistant, the tool and the order service. If the service supports idempotent submission, it can recognize a repeat of the same request and return the earlier result instead of creating another order.

That promise has details. How long does the service remember the identifier? What happens if a caller uses it again with a different quantity? What if the first request is still in progress? The service needs to enforce those rules even when two attempts arrive together. A line in a prompt cannot do that.

If the lookup is empty, the order may still be processing or the read model may be behind. Follow the service’s documented recovery path. Without a reliable way to reconcile the request or safely repeat it, leave it pending and ask an operator to check. A new request identifier would turn the retry into a new purchase.

The [HTTP specification on retries](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) explains why the method matters. [Stripe’s idempotent request documentation](https://docs.stripe.com/api/idempotent_requests) is a useful example of how one service defines the contract. Check the rules of the service you actually use.

## Where MCP helps

<span id="mcp-is-trying-to-be-http"></span>

[Model Context Protocol tools](https://modelcontextprotocol.io/specification/latest/server/tools) give a client a common way to discover operations, describe their inputs and call them. An agent could discover both `submit_order` and `get_order_status` through the same interface.

The purchasing team still has to say who may use each one. The order service still has to reject an unauthorized change. And someone has to decide what an operator sees when an order is pending.

That’s why I’d put the read operation in the first demo. Give support permission to look up an order without giving them permission to place one. Then ask a buyer what they would need to see before approving a replacement. Those answers tell you more about the API you need than a longer list of tool names.

<span id="the-content-layer-already-shifted"></span>

The same distinction shows up in search. An assistant can quote a delivery policy. Only the order system can say when _this_ laptop is due. A well-written policy needs a source and an effective date. An order lookup needs a caller, a scope and a current state.

## What the agent has to remember

<span id="what-moves-around-the-loop"></span>

The loop in an [agent harness](/posts/the-claw-code-story-whats-the-harness/) is easy enough to describe. Ask the model what to do, call a tool, return the result and continue. The hard part is deciding which facts have to survive when that loop stops.

Suppose the buyer closes the chat and comes back tomorrow. The assistant needs the approved request, the last known state and a way to ask for fresh evidence. I’d keep those in the application, with the permissions that govern the purchase. A chat summary is a poor place to store the only copy of an approval.

<span id="the-thin-core-wins"></span>

Here’s the handoff I’d want the operator to get when the status service is unavailable.

> Request R17 is awaiting confirmation. The buyer approved one laptop. The submission timed out and no second attempt has been made. Check R17 in the order system before placing another order.

That paragraph is short because it leaves out the model’s deliberations. It gives the next person an identifier, a known action, an uncertainty and a safe next step.

## Try losing the reply before launch

<span id="the-frame-that-will-age-well"></span>

Use a test account, a simulated order service and a product that can’t ship. Have an engineer simulate a lost response after saving the order. Give a support colleague only the handoff the assistant produces. Can they find the order, verify the quantity and explain the outcome to the buyer?

Run the exercise again with the status service unavailable. The right outcome this time is a pending request, a named person responsible for resolving it and no second purchase. Check the order records after both runs. A confident answer in the chat window is weak evidence.

I still want the browser. When an order is ambiguous, a person needs somewhere to inspect it. What I want to remove is the assumption that everyone who uses the service will see the same screen. The next user agent may only ever see the reply. And sometimes it won’t even get that.
