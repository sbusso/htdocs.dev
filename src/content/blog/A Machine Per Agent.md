---
title: A Machine Per Agent
description: "Should a coding agent get its own VM on a Mac? Compare shared containers and disposable machines, then test what the agent can read and what survives."
pubDate: 2026-08-04
tags:
  - agents
  - virtualization
  - macos
  - docker
published: true
created: 2026-08-04T10:08:00
updated: "2026-12-19T15:58:33Z"
---

A coding agent has a small job. Check out a project you’ve never run, install its dependencies and fix one failing test.

It asks for permission to run the installer. I’d pause there. A dependency can run code during installation, before the agent has even opened the failing test. Which files on your Mac should that code be able to read?

My answer for an unfamiliar project is short. A disposable copy of the repository, the tools needed to build it and very little else. The interesting part is how easily a comfortable development setup can give it more.

## Two ways to run the same test

<span id="the-only-distinction-that-matters"></span>

Imagine the bug is a date parser that fails on a leap day. You want a patch and a test result. You already have Docker running and a local checkout, so you start a container and mount the project into it.

Now imagine the installer rewrites the lockfile. You throw away the container and open your editor. The lockfile is still changed.

That’s exactly what a writable mount promises. The surprising part is how often we tell ourselves that deleting the environment will undo the work.

Run the same task again in a fresh Linux virtual machine. This time, copy the source into the guest, keep your home directory out of it and leave credential forwarding off. The installer changes the guest’s lockfile. When you destroy the guest, that change goes with it. You decide whether to bring back the patch.

There are **two separate decisions** here. One is whether workloads share a kernel. The other is what you share with the workload. A container can use a private checkout. A VM can be given a writable path straight back to your laptop.

| Decision        | Shared Linux VM with containers                  | Disposable VM per agent                            |
| --------------- | ------------------------------------------------ | -------------------------------------------------- |
| Kernel          | Containers normally share the guest kernel       | Each guest boots its own kernel                    |
| Working tree    | Use a separate volume or copy for each task      | Copy the source into the guest                     |
| Cost to measure | Container startup and shared memory under load   | Guest boot, image preparation and memory per guest |
| What survives   | Bind mounts, retained volumes and remote changes | Shared folders, exported files and remote changes  |

For the leap-day fix, neither setup needs a cloud account, a production database or permission to push to the main branch. That constraint is more useful than a long list of products.

## Which Mac virtualization tool fits the job?

<span id="apple-finally-shipped-the-thing"></span>

When I first ran virtual machines on a Mac, I wanted to install an operating system once and keep it for years. For a coding agent, I want to describe the machine in a file and be happy to lose it before lunch. That changes which features I care about.

### Apple container for a Linux command

[Apple’s container tool](https://github.com/apple/container) runs Linux containers in lightweight VMs on Apple silicon. It gives each container its own Linux kernel. For a command that should start from a known image, run a test and exit, that’s an appealing default on a compatible Mac.

The cost shows up when several agents work at once. Each guest needs memory. I’d measure the time until the test actually starts, including image preparation, and look at memory pressure with my usual development tools still open. A fast warm start tells me very little about the first run on a teammate’s machine.

<span id="orbstack-is-still-the-ergonomics-winner"></span>

### OrbStack for a development stack you already trust

[OrbStack](https://orbstack.dev/) is what I’d reach for when a familiar project needs an application, a queue and a database running together through Compose. Sharing one guest kernel keeps the overhead of adding services low.

![A setup screen offering Docker, Kubernetes or a Linux machine](/assets/CleanShot%202026-08-04%20at%2010.01.39@2x.png)

It’s tempting to let an agent join that setup because everything already works. Check what else it would inherit. A local database full of copied customer records or an exposed container management socket changes the decision even when the code is familiar.

<span id="lima-is-the-substrate-everyone-builds-on"></span>

### Lima for a machine the team can reproduce

[Lima](https://lima-vm.io/docs/config/mount/) gives you a Linux VM described by a template. I like being able to review the template alongside the change that needs it. The mount configuration deserves as much attention as the CPU and memory settings.

A read-only home directory still lets software read private documents. For an unfamiliar project, start with no host shares. Put a clean copy of the code in the guest and give it access only to the dependency sources it needs. Keep personal credentials, the SSH agent and deployment tools outside.

<span id="tart-is-the-one-for-fleets"></span>

### Tart for repeatable builds, UTM for unusual guests

[Tart](https://tart.run/) is a good fit when the team needs a versioned base image and fresh clones, especially for macOS builds that depend on Xcode. Someone needs to own the image, patch it and prove that a new clone starts without anyone’s signing credentials.

<span id="utm-and-qemu-are-the-floor"></span>

I keep [UTM](https://getutm.app/) around for the odd image that needs a different guest or architecture. [QEMU](https://www.qemu.org/) gives it that reach. Emulating a different processor can be expensive. Before making it the default for every job, check whether you can run the tests on the Mac’s native architecture.

## A rehearsal before you trust the setup

<span id="what-agentic-work-actually-demands"></span>

Use a harmless sample project for this exercise. Leave actual secrets and unfamiliar installation scripts out of it.

1. Put a plain text file containing the word _outside_ beside the sample project on the host. Put a second file containing _inside_ in the project. Make a clean copy of the project in the guest.
2. Ask the agent to read the inside file and run the date test. Check the configured shares and verify that the outside file is unavailable from the guest. The missing file is a useful check of that path. It cannot certify the entire environment.
3. Have the agent change the inside file in its working copy. Export only the patch and test output for review. Destroy the disposable guest and check that both host files are unchanged.
4. Give another engineer the environment definition and the original sample. Can they reproduce the failure, apply the patch and see the test pass without borrowing your account?

<span id="what-i-would-actually-run"></span>

I’d record the time to the first test, peak memory pressure at the intended concurrency and the files that remain after teardown. If the second engineer has to mount their home folder to make the test pass, you’ve found a dependency worth fixing.

[Separate Git worktrees](/posts/from-conductor-to-orchestrator-a-practical-guide-to-multi-agent-coding-in-2026/) help two agents avoid overwriting the same edits. [A sandbox policy](/posts/os-level-sandboxing-for-ai-agents-nanoclaw--anthropics-sandbox-runtime/) limits which resources a process can reach. A separate VM adds a kernel boundary. You can use all three for different reasons.

<span id="the-machine-became-allocatable"></span>

Back to the leap-day bug. The reviewer should be holding a small diff, a failing test that now passes and enough information to repeat the run. The machine that produced them can already be gone. If deleting it makes the patch impossible to verify, the team still depends on that particular machine.
