---
# 🟡 Draft (2026-12-12) — see Korean twin.
draft: true
publishDate: 2027-04-20T00:00:00Z
author: NEXTO
title: 'OT Security and Closed Networks: Network Segmentation and Secure Remote Access'
excerpt: 'How OT security differs from IT security, the basics of network segmentation and air-gapped networks, and the rules to follow for secure remote access to industrial systems.'
category: tech
tags:
  - OT Security
  - Closed Network
  - Network Segmentation
  - Remote Access
  - Industrial Cybersecurity
  - Tech Trends
---

The control systems that run factories and plants are known as OT (Operational Technology).
As PLCs, HMIs and SCADA become more connected and remote maintenance grows, **OT security** and running a **closed network** matter as much as the automation itself.
Here are the basics of network segmentation and the rules to follow when you need remote access.

## How OT Security Differs from IT Security

Office IT puts **confidentiality** first — keeping data from leaking.
OT puts **availability and safety** first — keeping equipment running safely.

- **You can't just stop** — Even a security patch usually waits for planned downtime after testing.
- **Long lifecycles** — Control PCs and HMIs often stay in service for over a decade, so legacy operating systems remain.
- **Physical consequences** — A bad control command can damage equipment, product or people, not just data.

That is why OT security starts by reducing the number of paths in — in other words, segmentation.

## Network Segmentation and Closed Networks

Segmentation separates the control network (OT) from the office network (IT) and the internet.
It can be **physical (air-gapped)** or **logical** using firewalls and VLANs, and most sites use a mix.

| Zone | Typical equipment | Rule |
|---|---|---|
| Field control network | PLCs · control panels · HMIs | No direct external connections |
| Operations network | SCADA servers · historians | Allow only required traffic |
| Industrial DMZ | Data relays · remote access servers | Buffer between IT and OT |
| Office network · internet | MES clients · ERP · email | No direct path into OT |

The principle: **only the traffic you need, in one direction, through a defined path.**
Removable media such as USB drives are a classic way into air-gapped networks, so define a procedure for them too.

## Rules for Secure Remote Access

Even a closed network often needs remote access for maintenance and troubleshooting.
Leaving ports open or sharing a common account for convenience defeats the purpose of segmentation.

1. **No always-open access** — Enable access only when needed, and close it afterwards.
2. **Individual accounts and roles** — Know who connected, and separate view-only from control rights.
3. **Encryption** — Always encrypt the connection.
4. **Audit trails** — Keep connection history and activity logs.
5. **No dependence on the internet** — Prefer an on-premises server so traffic doesn't pass through an external cloud.

## Quick Checks You Can Start Today

- Map the devices on your control network and how they communicate.
- Remove unused remote tools, shared folders and default passwords.
- Keep offline backups of PLC programs, HMI screens and SCADA configurations.

NEXTO [RemoteSupport](/en/business/remote-support) offers end-to-end encryption, user roles, connection history and audit logs, and works on sites without internet through on-premises server deployment and direct same-network connections.
See [Closed Network](/en/glossary#closed-network) and [Remote Access](/en/glossary#remote-access) in our glossary.

> Explore more terms in our [Technology Glossary](/en/glossary), or [contact us](/en/contact) about remote access for closed networks.
