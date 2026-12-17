---
title: Self-Hosted AI, Explained for Legal and Risk Teams
description: 'What does self-hosted AI mean for your data? A plain-English guide for legal and risk teams: what stays inside, what can leave, and what to ask.'
date: '2026-12-17'
author: Mithun - Team Purple8
tags:
- self-hosted-ai
- data-privacy
- ai-governance
- enterprise-ai
- explainer
cover: /uploads/2026/12/purple8-data-boundary-visual-4f5a90.jpg
---

*Between the AI Model and the Business | Part 3*

> **Key takeaways**
>
> - Self-hosted means the software runs in your environment: your servers, your data centre or your own cloud account. When you self-host Purple8, Purple8 does not hold your data.
> - Self-hosting the backend does not, on its own, keep data away from an AI model provider. If you send a request to a cloud AI model, that request goes to the provider. Where each model runs is the real decision.
> - Purple8 also offers Purple8 Cloud, where Purple8 runs the service for you. That is a different arrangement, and your legal team should review it differently.

In [Part 2](https://www.purple8.ai/blog/why-ai-projects-stall-after-pilot/), one question in the FAQ comes up in almost every conversation we have: does our data leave our environment?

It is usually the first question a General Counsel or risk team asks about any AI project. It is also often asked late, after the business has already fallen for a demo. That is one more reason AI projects stall between pilot and production.

This post answers it in plain English: what "self-hosted" means, what it protects, what it does not, how it compares with a hosted service, and the questions your legal team should ask any AI vendor, including us.

## What does "self-hosted" mean?

Self-hosted software runs on infrastructure your organisation controls. That might be your own servers, your company's data centre, or your own account with a cloud provider such as AWS, Microsoft Azure or Google Cloud.

The alternative is software as a service (SaaS). The vendor runs the software on its own infrastructure, and your data travels to it.

Think back to the translator from [Part 1](https://www.purple8.ai/blog/where-purple8-fits-ai-ecosystem/). With SaaS, you post your documents to a translation agency. They may do excellent work, but your documents sit in their building, under their security, for as long as they keep them. Self-hosting is hiring the translator to work inside your office. The documents never leave the building.

Purple8 comes both ways. **Self-hosted Purple8** runs in your environment. **Purple8 Cloud** is the hosted option, where Purple8 runs the service for you. Most of this post is about self-hosting, which is what regulated organisations usually ask about. Purple8 Cloud has its own section further down.

> **A common confusion:** "in the cloud" does not mean "not self-hosted". If Purple8 runs in your company's own AWS or Azure account, it is still self-hosted. Your cloud account is part of your environment. Purple8 Cloud is different: there, Purple8 operates the infrastructure.

![Diagram of a self-hosted Purple8 deployment. Your environment contains your AI applications, Purple8, your data and an optional local AI model. Only two things can cross the boundary: a request to a cloud AI model, if you choose one, and licence details plus optional anonymised telemetry to Purple8. In air-gapped mode nothing crosses.](/uploads/2026/12/purple8-data-boundary-visual-9bf653.jpg)

*What stays inside your environment when you self-host Purple8, and the only two things that can cross it.*

## Four questions your legal team will ask

The answers below are for self-hosted Purple8.

### 1. Where does our data physically sit?

Wherever you deploy it. Self-hosted Purple8 runs in your own environment: your hardware, your cloud account or your on-premises servers. If your data must stay in the UK or the EU, you deploy Purple8 in a UK or EU location, and that is where Purple8 stores and processes it.

### 2. Can the vendor see our data?

No. When you self-host, Purple8 does not receive or have access to the data you put into the platform. Our [privacy policy](https://www.purple8.ai/legal/privacy) says so explicitly. There is no Purple8-run copy of your data, and no vendor access to it.

### 3. Does anything leave our network?

Two small things can, and your legal team should know about both:

- **Licence information.** A paid licence is validated using details such as your licence key, tier and expiry date. It never includes your data.
- **Optional version telemetry.** Anonymised, with no personal data and no customer data. Your team can switch it off with a single setting.

For environments that cannot allow any outbound connection at all, Purple8 can run fully air-gapped. More on that below.

### 4. What about the AI model?

This is the question most people forget to ask, and the most important one.

Purple8 is the backend, not the AI model. When your application asks a model to write a summary, the backend gathers the relevant information and sends it to the model. Where that information goes next depends on where the model runs:

- If you use a **cloud model** such as GPT, Claude or Gemini through the provider's service, the information in that request goes to the provider, under the provider's terms.
- If you run an **open-source model on your own servers**, the request never leaves your environment.

Purple8 works with either, and you can use both. Take the bank from Part 2: it might use a cloud model to draft marketing emails, where nothing sensitive is involved, and a model on its own servers for anything that touches client files. And because access rules sit in the backend, the bank decides what information an application or AI agent can retrieve before anything is sent to a model.

> **The honest version:** any vendor that says "your data never leaves" without asking which AI model you use is answering a different question. Ask them.

## Can it run with no internet at all?

Yes. Some organisations, such as defence suppliers, critical infrastructure operators and parts of banking and government, need systems with no connection to the public internet. This is called an **air-gapped** deployment.

Purple8 can run fully air-gapped. AI models are downloaded once during setup and kept locally. After that, the whole system, including the AI models, runs inside your perimeter with no outbound connections, no cloud model services, no telemetry and no licence network checks. The [architecture page](https://www.purple8.ai/architecture/) shows how it is set up.

The trade-off is worth stating plainly. You run the AI models yourself, so you need suitable hardware, and some of the most capable models are only available as cloud services.

## What if we use Purple8 Cloud instead?

Purple8 Cloud suits teams that would rather not run infrastructure, and it is the quickest way to evaluate Purple8. It is a hosted service, so the answers change. Under our [privacy policy](https://www.purple8.ai/legal/privacy):

- **Purple8 processes the content you choose to store**, such as documents, graph data, prompts and query results, so that it can provide the service.
- **Each customer's data is kept in an isolated tenant**, with encryption at rest, access controls and audit controls.
- **Your content is not used to train foundation models**, and Purple8 does not sell personal information.
- **Your data stays until you delete it.** On a paid plan, cancelling alone does not delete your content. You delete it or request account deletion. Encrypted daily backups are kept for 14 days. Free sandbox data is deleted 30 days after it is created.

For sensitive or regulated data, most legal teams will prefer self-hosting or an air-gapped deployment. Purple8 Cloud is a sensible choice for evaluation, internal tools and data your policies allow a vendor to host.

## What self-hosting does not do

Self-hosting is a strong foundation. It is not a compliance certificate, and you should be wary of any vendor that implies otherwise.

- **It does not make you compliant on its own.** GDPR, sector rules and the EU AI Act depend on how you use a system, not only on where it runs.
- **It moves responsibility to you.** Your team owns the servers, security updates, backups and decisions about who gets access.
- **It does not cover your model provider.** If you use a cloud model, you still need the right contract with that provider.

What Purple8 does is make those responsibilities easier to carry. Access rules, encryption of stored data and an audit trail are built into the same platform, instead of being added from separate vendors that each need their own review.

## A checklist to take to your legal team

Use these questions with any AI vendor, including Purple8.

**1. Where will our data be stored and processed, and who chooses?**
*Why it matters:* it determines which laws apply and who can be compelled to hand it over.
- Self-hosted Purple8: you choose. It runs in your environment.
- Purple8 Cloud: in an isolated tenant that Purple8 operates. Ask us where it is hosted.

**2. Can anyone at your company access our data?**
*Why it matters:* vendor access is a separate risk to manage.
- Self-hosted Purple8: no. Purple8 has no access to your operational data.
- Purple8 Cloud: Purple8 processes the content you store only to provide the service.

**3. What leaves our environment, including telemetry and licence checks?**
*Why it matters:* small data flows still need to be documented.
- Self-hosted Purple8: licence details and optional anonymised telemetry. Never your data. Nothing in air-gapped mode.
- Purple8 Cloud: the content you choose to store is held by Purple8.

**4. Which AI models process our data, and where do they run?**
*Why it matters:* the model provider may be the real data processor.
- Both: your choice of model provider. Self-hosted Purple8 can also use models on your own servers.

**5. Can it run with no internet connection?**
*Why it matters:* this is needed for some regulated and classified environments.
- Self-hosted Purple8: yes, fully air-gapped.
- Purple8 Cloud: no. It is a hosted service.

**6. Is stored data encrypted, and who holds the keys?**
*Why it matters:* keys held by a vendor mean the vendor could decrypt.
- Self-hosted Purple8: AES-256 encryption at rest, with key management built in and on by default, running in your environment.
- Purple8 Cloud: encrypted at rest, with encrypted daily backups.

**7. Is there a record of who accessed what, and can it be changed?**
*Why it matters:* auditors and regulators will ask for it.
- Self-hosted Purple8: yes, an audit trail that cannot be edited afterwards.
- Purple8 Cloud: audit controls are included.

**8. If we leave, what happens to our data?**
*Why it matters:* exit terms are part of every data-protection review.
- Self-hosted Purple8: it is already on your infrastructure.
- Purple8 Cloud: it stays until you delete it or request account deletion. Backups are kept for 14 days.

## Frequently asked questions

### What does self-hosted AI mean?

Self-hosted AI software runs on infrastructure your organisation controls: your own servers, your data centre or your own cloud account. The vendor does not hold a copy of your data.

### What is the difference between self-hosted and on-premise?

On-premise means your own physical servers. Self-hosted is broader: it covers on-premise servers and your own account with a cloud provider such as AWS, Azure or Google Cloud.

### Is self-hosted AI more secure than SaaS AI?

Not automatically. Self-hosting gives you control over where data lives and who can reach it. How secure it is then depends on how well your team runs it.

### Can Purple8 see our data?

Not if you self-host: Purple8 does not receive or have access to the operational data you put into it. If you use Purple8 Cloud, Purple8 processes the content you store to provide the service, in an isolated tenant, and does not use it to train foundation models.

### Should we choose Purple8 Cloud or self-hosted Purple8?

Choose self-hosted, or air-gapped, for sensitive or regulated data, or when your policies require data to stay in your environment. Choose Purple8 Cloud when you would rather not run infrastructure and your policies allow a vendor to host the data.

### Can Purple8 run in our own AWS or Azure account?

Yes. Self-hosted Purple8 runs on your own servers or in your own cloud account on AWS, Azure or Google Cloud, and it can also run fully air-gapped.

---

**Where to go next**

- **Business leaders:** forward this page to your General Counsel or Data Protection Officer before your next AI vendor meeting.
- **Technical teams:** see how air-gapped deployment works on the [architecture page](https://www.purple8.ai/architecture/), or run Purple8 on your own machine with Docker. The [free Cloud Sandbox](https://www.purple8.ai/try/graph/) is there for a quick look.
- **Ready to talk?** Email [sales@purple8.ai](mailto:sales@purple8.ai) to arrange a briefing for your legal and risk team.

**Next in this series:** Questions to ask any AI vendor before you sign.

### Sources

- [Purple8 privacy policy](https://www.purple8.ai/legal/privacy) (version 1.2, effective 15 December 2026): self-hosted and hosted data handling, licence data, model providers, retention.
- [Purple8 architecture](https://www.purple8.ai/architecture/): deployment options, air-gapped mode, encryption at rest.
- [Purple8 features](https://www.purple8.ai/features/): no content egress when self-hosted, optional anonymised telemetry.
